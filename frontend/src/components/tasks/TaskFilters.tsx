import type { TaskFilters as TaskFiltersType } from '../../types';
import './TaskFilters.css';

interface Props {
  filters: TaskFiltersType;
  onChange: (filters: TaskFiltersType) => void;
}

export function TaskFilters({ filters, onChange }: Props) {
  return (
    <div className="task-filters">
      <input
        type="text"
        placeholder="Search by title..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        className="task-filters-search"
      />

      <select
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value as TaskFiltersType['status'] })}
      >
        <option value="">All Statuses</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => onChange({ ...filters, priority: e.target.value as TaskFiltersType['priority'] })}
      >
        <option value="">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select
        value={filters.sortBy}
        onChange={(e) => onChange({ ...filters, sortBy: e.target.value as TaskFiltersType['sortBy'] })}
      >
        <option value="newest">Newest Created</option>
        <option value="oldest">Oldest Created</option>
        <option value="dueDate">Due Date</option>
      </select>
    </div>
  );
}