import { Request, Response } from 'express';
import { TaskModel } from '../models/taskModel';
import { ApiError } from '../utils/ApiError';
import { TaskQueryParams } from '../types';

export async function getTasks(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const { search, status, priority, sortBy } = req.query as Record<string, string>;

  const params: TaskQueryParams = {
    search,
    status: status as TaskQueryParams['status'],
    priority: priority as TaskQueryParams['priority'],
    sortBy: sortBy as TaskQueryParams['sortBy'],
  };

  const tasks = await TaskModel.findAllForUser(userId, params);
  res.json({ success: true, data: tasks });
}

export async function getDashboardStats(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const stats = await TaskModel.getStats(userId);
  res.json({ success: true, data: stats });
}

export async function getTaskById(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const id = Number(req.params.id);

  const task = await TaskModel.findById(id, userId);
  if (!task) throw ApiError.notFound('Task not found');

  res.json({ success: true, data: task });
}

export async function createTask(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const { title, description, priority, status, dueDate } = req.body;

  const task = await TaskModel.create({ userId, title, description, priority, status, dueDate });
  res.status(201).json({ success: true, data: task });
}

export async function updateTask(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const id = Number(req.params.id);
  const { title, description, priority, status, dueDate } = req.body;

  const existing = await TaskModel.findById(id, userId);
  if (!existing) throw ApiError.notFound('Task not found');

  const updated = await TaskModel.update(id, userId, {
    userId,
    title,
    description,
    priority,
    status,
    dueDate,
  });

  res.json({ success: true, data: updated });
}

export async function deleteTask(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const id = Number(req.params.id);

  const existing = await TaskModel.findById(id, userId);
  if (!existing) throw ApiError.notFound('Task not found');

  await TaskModel.delete(id, userId);
  res.json({ success: true, message: 'Task deleted successfully' });
}