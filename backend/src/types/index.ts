export type Priority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  priority: Priority;
  status: TaskStatus;
  due_date: string;
  created_at: string;
  updated_at: string;
}

export interface TaskQueryParams {
  search?: string;
  status?: TaskStatus;
  priority?: Priority;
  sortBy?: 'newest' | 'oldest' | 'dueDate';
  page?: number;
  limit?: number;
}

export interface AuthTokenPayload {
  userId: number;
  email: string;
}

// Express Request augmentation for authenticated routes
declare global {
  namespace Express {
    interface Request {
      user?: AuthTokenPayload;
    }
  }
}