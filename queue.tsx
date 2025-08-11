import { useEffect, useState } from 'react';
import axios from 'axios';

export default function QueuePage() {
  const [list, setList] = useState<any[]>([]);
  const [name, setName] = useState('');

  const load = () => axios.get('http://localhost:3001/queue').then(r=>setList(r.data)).catch(()=>setList([]));

  useEffect(()=> {
    load();
    const id = setInterval(load, 3000); // poll every 3s
    return ()=> clearInterval(id);
  }, []);

  const add = async (e:any) => {
    e.preventDefault();
    if (!name.trim()) return;
    await axios.post('http://localhost:3001/queue', { patientName: name });
    setName('');
    load();
  };

  const updateStatus = async (id:number, status:string) => {
    await axios.put(`http://localhost:3001/queue/${id}/status`, { status });
    load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Queue</h1>

      <form onSubmit={add} className="flex gap-2">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Patient name" className="p-2 border rounded flex-1" />
        <button className="px-4 py-2 bg-accent text-white rounded">Add to Queue</button>
      </form>

      <div className="space-y-2">
        {list.map(item => (
          <div key={item.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">#{item.queueNumber} — {item.patientName}</div>
              <div className="text-sm text-gray-500">Status: {item.status}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>updateStatus(item.id, 'With Doctor')} className="px-3 py-1 bg-yellow-400 rounded">With Doctor</button>
              <button onClick={()=>updateStatus(item.id, 'Completed')} className="px-3 py-1 bg-green-600 text-white rounded">Complete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
