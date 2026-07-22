import type { TaskFormData } from '../types';

export interface ValidationErrors {
  title?: string;
  dueDate?: string;
  priority?: string;
  status?: string;
}

export function validateTaskForm(form: TaskFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!form.title.trim()) {
    errors.title = 'Title is required';
  } else if (form.title.length > 255) {
    errors.title = 'Title must be under 255 characters';
  }

  if (!form.priority) {
    errors.priority = 'Priority is required';
  }

  if (!form.status) {
    errors.status = 'Status is required';
  }

  if (!form.dueDate) {
    errors.dueDate = 'Due date is required';
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(form.dueDate);
    if (due < today) {
      errors.dueDate = 'Due date cannot be earlier than today';
    }
  }

  return errors;
}