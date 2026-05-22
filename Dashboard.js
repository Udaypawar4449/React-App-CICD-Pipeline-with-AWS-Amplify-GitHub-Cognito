import React, { useEffect, useState } from 'react';
import { record } from 'aws-amplify/analytics';
import { useAuth } from '../../context/AuthContext';

const STATS = [
  { label: 'Total Users', key: 'users', format: (v) => v.toLocaleString() },
  { label: 'Events Tracked', key: 'events', format: (v) => v.toLocaleString() },
  { label: 'Uptime', key: 'uptime', format: (v) => v },
  { label: 'Avg Session', key: 'avgSession', format: (v) => v },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ users: 0, events: 0, uptime: '—', avgSession: '—' });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    record({ name: 'PageView', attributes: { page: 'Dashboard' } });
    // Simulated fetch — replace with real AppSync query
    setTimeout(() => {
      setStats({ users: 1247, events: 8432, uptime: '99.97%', avgSession: '4m 32s' });
      setLoaded(true);
    }, 600);
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.username} 👋</h1>
        <p className="subtitle">Here's what's happening with your app today.</p>
      </div>

      <div className="stats-grid">
        {STATS.map(({ label, key, format }) => (
          <div className={`stat-card ${loaded ? 'loaded' : ''}`} key={key}>
            <span className="stat-label">{label}</span>
            <span className="stat-value">{loaded ? format(stats[key]) : '...'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
