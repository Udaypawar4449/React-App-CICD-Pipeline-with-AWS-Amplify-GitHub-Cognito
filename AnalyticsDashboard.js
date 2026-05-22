import React, { useEffect, useState } from 'react';
import { record } from 'aws-amplify/analytics';

const MOCK_EVENTS = [
  { event: 'PageView', count: 4821, change: '+12%' },
  { event: 'UserLogin', count: 1247, change: '+8%' },
  { event: 'FeatureUsed', count: 3102, change: '+20%' },
  { event: 'UserLogout', count: 1089, change: '-3%' },
];

export default function AnalyticsDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    record({ name: 'PageView', attributes: { page: 'Analytics' } });
    setTimeout(() => {
      setEvents(MOCK_EVENTS);
      setLoading(false);
    }, 500);
  }, []);

  return (
    <div className="analytics-page">
      <div className="page-header">
        <h1>Analytics</h1>
        <p className="subtitle">Powered by AWS Pinpoint</p>
      </div>

      {loading ? (
        <div className="loading-state">Loading analytics data...</div>
      ) : (
        <div className="analytics-grid">
          {events.map(({ event, count, change }) => (
            <div className="analytics-card" key={event}>
              <div className="analytics-event">{event}</div>
              <div className="analytics-count">{count.toLocaleString()}</div>
              <div className={`analytics-change ${change.startsWith('+') ? 'positive' : 'negative'}`}>
                {change} vs last week
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
