import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AppointmentsPage() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [patientName, setPatientName] = useState('');
  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [date, setDate] = useState('');

  const load = async () => {
    const d = await axios.get('http://localhost:3001/doctors').then(r=>r.data).catch(()=>[]);
    setDoctors(d);
    const a = await axios.get('http://localhost:3001/appointments').then(r=>r.data).catch(()=>[]);
    setAppointments(a);
  };

  useEffect(()=>{ load(); }, []);

  const submit = async (e:any) => {
    e.preventDefault();
    if (!patientName || !doctorId || !date) return;
    const doctor = doctors.find((x:any)=>x.id===Number(doctorId));
    await axios.post('http://localhost:3001/appointments', { patientName, doctorId: Number(doctorId), doctorName: doctor?.name, date, time: '10:00 AM' });
    setPatientName(''); setDoctorId(null); setDate('');
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Appointments</h1>

      <form onSubmit={submit} className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-4 gap-2">
        <input value={patientName} onChange={e=>setPatientName(e.target.value)} placeholder="Patient name" className="p-2 border rounded col-span-1 md:col-span-1" />
        <select value={doctorId ?? ''} onChange={e=>setDoctorId(Number(e.target.value))} className="p-2 border rounded">
          <option value="">Select doctor</option>
          {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>)}
        </select>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="p-2 border rounded" />
        <button className="px-4 py-2 bg-accent text-white rounded">Book</button>
      </form>

      <div className="space-y-3">
        {appointments.map(a => (
          <div key={a.id} className="bg-white p-3 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{a.patientName} • <span className="text-gray-500">{a.doctorName}</span></div>
              <div className="text-sm text-gray-500">{a.date} {a.time}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={async ()=>{ await axios.put(`http://localhost:3001/appointments/${a.id}`, { status: 'Completed' }); load(); }} className="px-3 py-1 bg-green-600 text-white rounded">Complete</button>
              <button onClick={async ()=>{ await axios.delete(`http://localhost:3001/appointments/${a.id}`); load(); }} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
