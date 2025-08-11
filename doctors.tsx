import { useEffect, useState } from 'react';
import axios from 'axios';
import DoctorCard from '../components/DoctorCard';

type Doc = {
  id: number;
  name: string;
  specialty?: string;
  photo?: string;
};

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doc[]>([]);
  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState('');

  // Load doctors list
  const load = async () => {
    try {
      const res = await axios.get('http://localhost:3001/doctors');
      setDoctors(res.data);
    } catch (err) {
      console.error('Error fetching doctors:', err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Submit form
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      await axios.post('http://localhost:3001/doctors', {
        name,
        specialty,
        photo: '/doctor1.jpeg', // default image
      });
      setName('');
      setSpecialty('');
      load();
    } catch (err) {
      console.error('Error adding doctor:', err);
    }
  };

  return (
    <div className="space-y-6 p-4">
      <h1 className="text-2xl font-bold">Doctors</h1>

      {/* Add Doctor Form */}
      <form
        onSubmit={submit}
        className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-3 gap-2"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Doctor name"
          className="p-2 border rounded"
        />
        <input
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          placeholder="Specialty"
          className="p-2 border rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-accent text-white rounded hover:bg-accent-dark"
        >
          Add Doctor
        </button>
      </form>

      {/* Doctors List */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doc) => (
          <DoctorCard
            key={doc.id}
            name={doc.name}
            specialty={doc.specialty || 'General'}
            photo={doc.photo || '/doctor-placeholder.jpeg'}
          />
        ))}
      </div>
    </div>
  );
}
