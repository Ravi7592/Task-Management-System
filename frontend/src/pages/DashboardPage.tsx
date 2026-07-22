import { useEffect, useState } from 'react';
import { taskApi } from '../api/taskApi';
import type { DashboardStats } from '../types';
import { StatCard } from '../components/dashboard/StatCard';
import './DashboardPage.css';

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    taskApi
      .getStats()
      .then(setStats)
      .catch(() => setError('Unable to load dashboard stats.'));
  }, []);

  if (error) return <p className="error-text">{error}</p>;
  if (!stats) return <p>Loading dashboard...</p>;

  return (
    <div className="dashboard-page">
      <h1 className="dashBoard">Dashboard</h1>
      <div className="dashboard-grid">
        <StatCard label="Total Tasks" value={stats.total} variant="total" />
        <StatCard label="Pending" value={stats.pending} variant="pending" />
        <StatCard label="In Progress" value={stats.inProgress} variant="inProgress" />
        <StatCard label="Completed" value={stats.completed} variant="completed" />
        <StatCard label="Overdue" value={stats.overdue} variant="overdue" />
      </div>
    </div>
  );
}