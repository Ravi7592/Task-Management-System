import { useState, useEffect, useCallback } from 'react';
import { taskApi } from '../api/taskApi';
import type { Task, TaskFilters, TaskFormData } from '../types';

const DEFAULT_FILTERS: TaskFilters = {
  search: '',
  status: '',
  priority: '',
  sortBy: 'newest',
};

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await taskApi.getAll(filters);
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (payload: TaskFormData) => {
    await taskApi.create(payload);
    await fetchTasks();
  };

  const updateTask = async (id: number, payload: TaskFormData) => {
    await taskApi.update(id, payload);
    await fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await taskApi.delete(id);
    await fetchTasks();
  };

  return {
    tasks,
    filters,
    setFilters,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
    refetch: fetchTasks,
  };
}