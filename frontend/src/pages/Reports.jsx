import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Reports() {
  const [activeTab, setActiveTab] = useState('daily');
  const [dailyData, setDailyData] = useState([]);
  const [revenueData, setRevenueData] = useState({ payments: [], totalRevenue: 0, count: 0 });
  const [completedData, setCompletedData] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [startDate, setStartDate] = useState(() => {
    const d = new Date(); d.setDate(1); return d.toISOString().slice(0, 10);
  });
  const [endDate, setEndDate] = useState(new Date().toISOString().slice(0, 10));

  const statusColors = {
    'Scheduled': 'bg-blue-100 text-blue-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    'Completed': 'bg-green-100 text-green-800',
    'Cancelled': 'bg-red-100 text-red-800'
  };

  useEffect(() => {
    if (activeTab === 'daily') fetchDaily();
    else if (activeTab === 'revenue') fetchRevenue();
    else fetchCompleted();
  }, [activeTab]);

  const fetchDaily = async () => {
    try {
      const { data } = await api.get('/reports/daily-schedule', { params: { date } });
      setDailyData(data);
    } catch { setDailyData([]); }
  };

  const fetchRevenue = async () => {
    try {
      const { data } = await api.get('/reports/revenue', { params: { startDate, endDate } });
      setRevenueData(data);
    } catch { setRevenueData({ payments: [], totalRevenue: 0, count: 0 }); }
  };

  const fetchCompleted = async () => {
    try {
      const { data } = await api.get('/reports/completed-jobs');
      setCompletedData(data);
    } catch { setCompletedData([]); }
  };

  const tabs = [
    { key: 'daily', label: 'Daily Schedule' },
    { key: 'revenue', label: 'Revenue Report' },
    { key: 'completed', label: 'Completed Jobs' }
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Reports</h1>
      <div className="flex space-x-1 mb-6">
        {tabs.map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-t-md text-sm font-medium transition ${
              activeTab === tab.key ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'daily' && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <label className="font-medium">Date:</label>
            <input type="date" value={date} onChange={(e) => { setDate(e.target.value); }}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button onClick={fetchDaily}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">Load</button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 text-left">Time</th>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Service</th>
                <th className="p-3 text-left">Mechanic</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {dailyData.map(a => (
                <tr key={a._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{new Date(a.AppointmentDate).toLocaleTimeString()}</td>
                  <td className="p-3">{a.CustomerName}</td>
                  <td className="p-3">{a.Service?.ServiceName || '-'}</td>
                  <td className="p-3">{a.Mechanic?.Names || '-'}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[a.Status]}`}>{a.Status}</span>
                  </td>
                </tr>
              ))}
              {dailyData.length === 0 && (
                <tr><td colSpan={5} className="p-4 text-center text-gray-400">No appointments for this date</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'revenue' && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <label className="font-medium">From:</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <label className="font-medium">To:</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)}
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button onClick={fetchRevenue}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">Load</button>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <p className="text-lg font-semibold text-green-800">
              Total Revenue: <span className="text-2xl">${revenueData.totalRevenue.toFixed(2)}</span>
            </p>
            <p className="text-green-600">Total Payments: {revenueData.count}</p>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 text-left">Payment #</th>
                <th className="p-3 text-right">Amount</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Appointment</th>
                <th className="p-3 text-left">Service</th>
              </tr>
            </thead>
            <tbody>
              {revenueData.payments.map(p => (
                <tr key={p._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{p.PaymentNumber}</td>
                  <td className="p-3 text-right">${p.AmountPaid.toFixed(2)}</td>
                  <td className="p-3">{new Date(p.PaymentDate).toLocaleDateString()}</td>
                  <td className="p-3">{p.Appointment?.AppointmentID || '-'}</td>
                  <td className="p-3">{p.Appointment?.Service?.ServiceName || '-'}</td>
                </tr>
              ))}
              {revenueData.payments.length === 0 && (
                <tr><td colSpan={5} className="p-4 text-center text-gray-400">No payments found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'completed' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Completed Jobs</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 text-left">Appt ID</th>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Service</th>
                <th className="p-3 text-left">Mechanic</th>
              </tr>
            </thead>
            <tbody>
              {completedData.map(a => (
                <tr key={a._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{a.AppointmentID}</td>
                  <td className="p-3">{a.CustomerName}</td>
                  <td className="p-3">{new Date(a.AppointmentDate).toLocaleString()}</td>
                  <td className="p-3">{a.Service?.ServiceName || '-'}</td>
                  <td className="p-3">{a.Mechanic?.Names || '-'}</td>
                </tr>
              ))}
              {completedData.length === 0 && (
                <tr><td colSpan={5} className="p-4 text-center text-gray-400">No completed jobs</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
