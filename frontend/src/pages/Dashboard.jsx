import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState({ appointments: 0, services: 0, mechanics: 0, payments: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/appointments'),
      api.get('/services'),
      api.get('/mechanics'),
      api.get('/payments')
    ]).then(([appts, svcs, mechs, pays]) => {
      setStats({
        appointments: appts.data.length,
        services: svcs.data.length,
        mechanics: mechs.data.length,
        payments: pays.data.length
      });
    }).catch(() => {});
  }, []);

  const cards = [
    { label: 'Appointments', value: stats.appointments, to: '/appointments', color: 'bg-blue-500' },
    { label: 'Services', value: stats.services, to: '/services', color: 'bg-green-500' },
    { label: 'Mechanics', value: stats.mechanics, to: '/mechanics', color: 'bg-purple-500' },
    { label: 'Payments', value: stats.payments, to: '/payments', color: 'bg-yellow-500' }
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <Link key={card.label} to={card.to} className={`${card.color} text-white rounded-lg p-6 hover:opacity-90 transition`}>
            <p className="text-4xl font-bold">{card.value}</p>
            <p className="text-lg mt-1">{card.label}</p>
          </Link>
        ))}
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Link to="/appointments/new" className="bg-blue-100 text-blue-700 p-4 rounded-lg text-center hover:bg-blue-200 transition">
            New Appointment
          </Link>
          <Link to="/reports" className="bg-green-100 text-green-700 p-4 rounded-lg text-center hover:bg-green-200 transition">
            View Reports
          </Link>
          <Link to="/payments" className="bg-yellow-100 text-yellow-700 p-4 rounded-lg text-center hover:bg-yellow-200 transition">
            Record Payment
          </Link>
        </div>
      </div>
    </div>
  );
}
