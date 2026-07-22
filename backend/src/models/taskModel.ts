import { pool } from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { Task, TaskQueryParams } from '../types';

interface CreateTaskInput {
  userId: number;
  title: string;
  description?: string | null;
  priority: string;
  status: string;
  dueDate: string;
}

interface UpdateTaskInput extends CreateTaskInput {}

function buildSortClause(sortBy?: string): string {
  switch (sortBy) {
    case 'oldest':
      return 'ORDER BY created_at ASC';
    case 'dueDate':
      return 'ORDER BY due_date ASC';
    case 'newest':
    default:
      return 'ORDER BY created_at DESC';
  }
}

export const TaskModel = {
  async findAllForUser(userId: number, params: TaskQueryParams): Promise<Task[]> {
    const conditions: string[] = ['user_id = ?'];
    const values: unknown[] = [userId];

    if (params.search) {
      conditions.push('title LIKE ?');
      values.push(`%${params.search}%`);
    }
    if (params.status) {
      conditions.push('status = ?');
      values.push(params.status);
    }
    if (params.priority) {
      conditions.push('priority = ?');
      values.push(params.priority);
    }

    const whereClause = conditions.join(' AND ');
    const sortClause = buildSortClause(params.sortBy);

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM tasks WHERE ${whereClause} ${sortClause}`,
      values
    );
    return rows as Task[];
  },

  async findById(id: number, userId: number): Promise<Task | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ? LIMIT 1',
      [id, userId]
    );
    const tasks = rows as Task[];
    return tasks[0] ?? null;
  },

  async create(input: CreateTaskInput): Promise<Task> {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO tasks (user_id, title, description, priority, status, due_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        input.userId,
        input.title,
        input.description ?? null,
        input.priority,
        input.status,
        input.dueDate,
      ]
    );
    const created = await this.findById(result.insertId, input.userId);
    if (!created) throw new Error('Failed to fetch created task');
    return created;
  },

  async update(id: number, userId: number, input: UpdateTaskInput): Promise<Task | null> {
    await pool.query(
      `UPDATE tasks
       SET title = ?, description = ?, priority = ?, status = ?, due_date = ?
       WHERE id = ? AND user_id = ?`,
      [
        input.title,
        input.description ?? null,
        input.priority,
        input.status,
        input.dueDate,
        id,
        userId,
      ]
    );
    return this.findById(id, userId);
  },

  async delete(id: number, userId: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM tasks WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return result.affectedRows > 0;
  },

  async getStats(userId: number) {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT
         COUNT(*) AS total,
         SUM(status = 'Pending') AS pending,
         SUM(status = 'In Progress') AS inProgress,
         SUM(status = 'Completed') AS completed,
         SUM(status != 'Completed' AND due_date < CURDATE()) AS overdue
       FROM tasks WHERE user_id = ?`,
      [userId]
    );
    const stats = rows[0] as RowDataPacket;
    return {
      total: Number(stats.total) || 0,
      pending: Number(stats.pending) || 0,
      inProgress: Number(stats.inProgress) || 0,
      completed: Number(stats.completed) || 0,
      overdue: Number(stats.overdue) || 0,
    };
  },
};