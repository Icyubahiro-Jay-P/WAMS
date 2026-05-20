import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Service() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ ServiceCode: '', ServiceName: '', ServicePrice: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { fetchServices(); }, []);

  const fetchServices = async () => {
    try {
      const { data } = await api.get('/services');
      setServices(data);
    } catch { setError('Failed to load services'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/services', { ...form, ServicePrice: Number(form.ServicePrice) });
      setForm({ ServiceCode: '', ServiceName: '', ServicePrice: '' });
      fetchServices();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add service');
    } finally { setLoading(false); }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Services</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Add Service</h2>
          {error && <p className="text-red-500 mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="text" placeholder="Service Code" value={form.ServiceCode}
              onChange={(e) => setForm({ ...form, ServiceCode: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="text" placeholder="Service Name" value={form.ServiceName}
              onChange={(e) => setForm({ ...form, ServiceName: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="number" placeholder="Service Price" value={form.ServicePrice}
              onChange={(e) => setForm({ ...form, ServicePrice: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <button type="submit" disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50">
              {loading ? 'Adding...' : 'Add Service'}
            </button>
          </form>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Service List</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">Code</th>
                  <th className="p-2 text-left">Name</th>
                  <th className="p-2 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s._id} className="border-t hover:bg-gray-50">
                    <td className="p-2">{s.ServiceCode}</td>
                    <td className="p-2">{s.ServiceName}</td>
                    <td className="p-2 text-right">${s.ServicePrice.toFixed(2)}</td>
                  </tr>
                ))}
                {services.length === 0 && (
                  <tr><td colSpan={3} className="p-4 text-center text-gray-400">No services added yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
