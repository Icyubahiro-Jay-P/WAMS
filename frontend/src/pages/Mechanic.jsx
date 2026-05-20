import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Mechanic() {
  const [mechanics, setMechanics] = useState([]);
  const [form, setForm] = useState({ MechanicID: '', Names: '', Specialty: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { fetchMechanics(); }, []);

  const fetchMechanics = async () => {
    try {
      const { data } = await api.get('/mechanics');
      setMechanics(data);
    } catch { setError('Failed to load mechanics'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/mechanics', form);
      setForm({ MechanicID: '', Names: '', Specialty: '' });
      fetchMechanics();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add mechanic');
    } finally { setLoading(false); }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Mechanics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Add Mechanic</h2>
          {error && <p className="text-red-500 mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="text" placeholder="Mechanic ID" value={form.MechanicID}
              onChange={(e) => setForm({ ...form, MechanicID: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="text" placeholder="Names" value={form.Names}
              onChange={(e) => setForm({ ...form, Names: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="text" placeholder="Specialty" value={form.Specialty}
              onChange={(e) => setForm({ ...form, Specialty: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <button type="submit" disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50">
              {loading ? 'Adding...' : 'Add Mechanic'}
            </button>
          </form>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Mechanic List</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">ID</th>
                  <th className="p-2 text-left">Name</th>
                  <th className="p-2 text-left">Specialty</th>
                </tr>
              </thead>
              <tbody>
                {mechanics.map((m) => (
                  <tr key={m._id} className="border-t hover:bg-gray-50">
                    <td className="p-2">{m.MechanicID}</td>
                    <td className="p-2">{m.Names}</td>
                    <td className="p-2">{m.Specialty}</td>
                  </tr>
                ))}
                {mechanics.length === 0 && (
                  <tr><td colSpan={3} className="p-4 text-center text-gray-400">No mechanics added yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
