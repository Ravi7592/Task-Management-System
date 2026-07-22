import './StatCard.css';

interface StatCardProps {
  label: string;
  value: number;
  variant: 'total' | 'pending' | 'inProgress' | 'completed' | 'overdue';
}

export function StatCard({ label, value, variant }: StatCardProps) {
  return (
    <div className={`stat-card stat-card--${variant}`}>
      <span className="stat-card-value">{value}</span>
      <span className="stat-card-label">{label}</span>
    </div>
  );
}