import { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { TaskList } from '../components/tasks/TaskList';
import { TaskForm } from '../components/tasks/TaskForm';
import { Modal } from '../components/common/Modal';
import type { Task, TaskFormData } from '../types';
import './TasksPage.css';

export function TasksPage() {
  const { tasks, filters, setFilters, isLoading, error, createTask, updateTask, deleteTask } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const openCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: TaskFormData) => {
    if (editingTask) {
      await updateTask(editingTask.id, data);
    } else {
      await createTask(data);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(id);
    }
  };

  return (
    <div className="tasks-page">
      <div className="tasks-page-header">
        <h1  className="classPageTitle">Tasks</h1>
        <button className="btn btn-primary" onClick={openCreateModal}>+ New Task</button>
      </div>

      <TaskFilters filters={filters} onChange={setFilters} />

      {error && <p className="error-text">{error}</p>}

      <TaskList tasks={tasks} isLoading={isLoading} onEdit={openEditModal} onDelete={handleDelete} />

      <Modal
        isOpen={isModalOpen}
        title={editingTask ? 'Edit Task' : 'New Task'}
        onClose={() => setIsModalOpen(false)}
      >
        <TaskForm
          initialTask={editingTask}
          onSubmit={handleSubmit}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}