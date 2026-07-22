import type { Task } from '../../types';
import { TaskItem } from './TaskItem';
import './TaskList.css';

interface Props {
  tasks: Task[];
  isLoading: boolean;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

export function TaskList({ tasks, isLoading, onEdit, onDelete }: Props) {
  if (isLoading) return <p>Loading tasks...</p>;
  if (tasks.length === 0) return <p className="empty-state">No tasks found. Create one to get started.</p>;

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}