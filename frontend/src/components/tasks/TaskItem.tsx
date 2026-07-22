import type { Task } from '../../types';
import './TaskItem.css';

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

function isOverdue(task: Task): boolean {
  if (task.status === 'Completed') return false;
  return new Date(task.due_date) < new Date(new Date().toDateString());
}

export function TaskItem({ task, onEdit, onDelete }: Props) {
  const overdue = isOverdue(task);

  return (
    <div className={`task-item ${overdue ? 'task-item--overdue' : ''}`}>
      <div className="task-item-header">
        <h3>{task.title}</h3>
        <span className={`badge badge-priority-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      {task.description && <p className="task-item-description">{task.description}</p>}

      <div className="task-item-meta">
        <span className={`badge badge-status-${task.status.replace(' ', '-').toLowerCase()}`}>
          {task.status}
        </span>
        <span className="task-item-date">
          Due: {new Date(task.due_date).toLocaleDateString()}
          {overdue && <span className="overdue-tag"> (Overdue)</span>}
        </span>
      </div>

      <div className="task-item-actions">
        <button className="btn btn-secondary" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn btn-danger" onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}