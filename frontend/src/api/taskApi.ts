import { axiosClient } from './axiosClient';
import type { Task, TaskFormData, DashboardStats, TaskFilters } from '../types';

function buildQueryString(filters: Partial<TaskFilters>): string {
  const params = new URLSearchParams();
  if (filters.search) params.append('search', filters.search);
  if (filters.status) params.append('status', filters.status);
  if (filters.priority) params.append('priority', filters.priority);
  if (filters.sortBy) params.append('sortBy', filters.sortBy);
  return params.toString();
}

export const taskApi = {
  async getAll(filters: Partial<TaskFilters>): Promise<Task[]> {
    const query = buildQueryString(filters);
    const { data } = await axiosClient.get(`/tasks?${query}`);
    return data.data;
  },
  async getById(id: number): Promise<Task> {
    const { data } = await axiosClient.get(`/tasks/${id}`);
    return data.data;
  },
  async create(payload: TaskFormData): Promise<Task> {
    const { data } = await axiosClient.post('/tasks', payload);
    return data.data;
  },
  async update(id: number, payload: TaskFormData): Promise<Task> {
    const { data } = await axiosClient.put(`/tasks/${id}`, payload);
    return data.data;
  },
  async delete(id: number): Promise<void> {
    await axiosClient.delete(`/tasks/${id}`);
  },
  async getStats(): Promise<DashboardStats> {
    const { data } = await axiosClient.get('/tasks/stats');
    return data.data;
  },
};