import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Payment() {
  const [payments, setPayments] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ PaymentNumber: '', AmountPaid: '', PaymentDate: '', Appointment: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPayments();
    api.get('/appointments').then(r => setAppointments(r.data)).catch(() => {});
  }, []);

  const fetchPayments = async () => {
    try {
      const { data } = await api.get('/payments');
      setPayments(data);
    } catch { setError('Failed to load payments'); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/payments', { ...form, AmountPaid: Number(form.AmountPaid) });
      setForm({ PaymentNumber: '', AmountPaid: '', PaymentDate: '', Appointment: '' });
      fetchPayments();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record payment');
    } finally { setLoading(false); }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Payments</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Record Payment</h2>
          {error && <p className="text-red-500 mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="text" placeholder="Payment Number" value={form.PaymentNumber}
              onChange={(e) => setForm({ ...form, PaymentNumber: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="number" placeholder="Amount Paid" value={form.AmountPaid}
              onChange={(e) => setForm({ ...form, AmountPaid: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="date" value={form.PaymentDate}
              onChange={(e) => setForm({ ...form, PaymentDate: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <select value={form.Appointment}
              onChange={(e) => setForm({ ...form, Appointment: e.target.value })}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required>
              <option value="">Select Appointment</option>
              {appointments.map(a => (
                <option key={a._id} value={a._id}>
                  {a.AppointmentID} - {a.CustomerName} ({new Date(a.AppointmentDate).toLocaleDateString()})
                </option>
              ))}
            </select>
            <button type="submit" disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50">
              {loading ? 'Recording...' : 'Record Payment'}
            </button>
          </form>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Payment List</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left">Payment #</th>
                  <th className="p-2 text-right">Amount</th>
                  <th className="p-2 text-left">Date</th>
                  <th className="p-2 text-left">Appointment</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p._id} className="border-t hover:bg-gray-50">
                    <td className="p-2">{p.PaymentNumber}</td>
                    <td className="p-2 text-right">${p.AmountPaid.toFixed(2)}</td>
                    <td className="p-2">{new Date(p.PaymentDate).toLocaleDateString()}</td>
                    <td className="p-2">{p.Appointment?.AppointmentID || '-'}</td>
                  </tr>
                ))}
                {payments.length === 0 && (
                  <tr><td colSpan={4} className="p-4 text-center text-gray-400">No payments recorded yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
