import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Appointment() {
  const [appointments, setAppointments] = useState([]);
  const [services, setServices] = useState([]);
  const [mechanics, setMechanics] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    AppointmentID: '', CustomerName: '', AppointmentDate: '', Status: 'Scheduled',
    Service: '', Mechanic: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAppointments();
    api.get('/services').then(r => setServices(r.data)).catch(() => {});
    api.get('/mechanics').then(r => setMechanics(r.data)).catch(() => {});
  }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await api.get('/appointments');
      setAppointments(data);
    } catch { setError('Failed to load appointments'); }
  };

  const resetForm = () => {
    setForm({ AppointmentID: '', CustomerName: '', AppointmentDate: '', Status: 'Scheduled', Service: '', Mechanic: '' });
    setEditing(null);
    setShowForm(false);
    setError('');
  };

  const handleEdit = (a) => {
    setForm({
      AppointmentID: a.AppointmentID,
      CustomerName: a.CustomerName,
      AppointmentDate: new Date(a.AppointmentDate).toISOString().slice(0, 16),
      Status: a.Status,
      Service: a.Service?._id || '',
      Mechanic: a.Mechanic?._id || ''
    });
    setEditing(a._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (editing) {
        await api.put(`/appointments/${editing}`, form);
      } else {
        await api.post('/appointments', form);
      }
      resetForm();
      fetchAppointments();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save appointment');
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this appointment?')) return;
    try {
      await api.delete(`/appointments/${id}`);
      fetchAppointments();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete');
    }
  };

  const statusColors = {
    'Scheduled': 'bg-blue-100 text-blue-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    'Completed': 'bg-green-100 text-green-800',
    'Cancelled': 'bg-red-100 text-red-800'
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Appointments</h1>
        {!showForm && (
          <button onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
            + New Appointment
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">{editing ? 'Edit Appointment' : 'New Appointment'}</h2>
          {error && <p className="text-red-500 mb-3">{error}</p>}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input type="text" placeholder="Appointment ID" value={form.AppointmentID}
              onChange={(e) => setForm({ ...form, AppointmentID: e.target.value })}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="text" placeholder="Customer Name" value={form.CustomerName}
              onChange={(e) => setForm({ ...form, CustomerName: e.target.value })}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <input type="datetime-local" value={form.AppointmentDate}
              onChange={(e) => setForm({ ...form, AppointmentDate: e.target.value })}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required />
            <select value={form.Status}
              onChange={(e) => setForm({ ...form, Status: e.target.value })}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="Scheduled">Scheduled</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <select value={form.Service}
              onChange={(e) => setForm({ ...form, Service: e.target.value })}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required>
              <option value="">Select Service</option>
              {services.map(s => <option key={s._id} value={s._id}>{s.ServiceName}</option>)}
            </select>
            <select value={form.Mechanic}
              onChange={(e) => setForm({ ...form, Mechanic: e.target.value })}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" required>
              <option value="">Select Mechanic</option>
              {mechanics.map(m => <option key={m._id} value={m._id}>{m.Names}</option>)}
            </select>
            <div className="md:col-span-2 flex gap-2">
              <button type="submit" disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50">
                {loading ? 'Saving...' : editing ? 'Update' : 'Create'}
              </button>
              <button type="button" onClick={resetForm}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">Appt ID</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Service</th>
              <th className="p-3 text-left">Mechanic</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a._id} className="border-t hover:bg-gray-50">
                <td className="p-3">{a.AppointmentID}</td>
                <td className="p-3">{a.CustomerName}</td>
                <td className="p-3">{new Date(a.AppointmentDate).toLocaleString()}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[a.Status] || ''}`}>
                    {a.Status}
                  </span>
                </td>
                <td className="p-3">{a.Service?.ServiceName || '-'}</td>
                <td className="p-3">{a.Mechanic?.Names || '-'}</td>
                <td className="p-3 text-center">
                  <button onClick={() => handleEdit(a)}
                    className="text-blue-600 hover:text-blue-800 mr-2">Edit</button>
                  <button onClick={() => handleDelete(a._id)}
                    className="text-red-600 hover:text-red-800">Delete</button>
                </td>
              </tr>
            ))}
            {appointments.length === 0 && (
              <tr><td colSpan={7} className="p-4 text-center text-gray-400">No appointments yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
