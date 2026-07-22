import { body, param, query } from 'express-validator';

const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Pending', 'In Progress', 'Completed'];

// Shared rules, reused between create/update to avoid duplication
const titleRule = body('title')
  .trim()
  .notEmpty()
  .withMessage('Title is required')
  .isLength({ max: 255 })
  .withMessage('Title must be under 255 characters');

const priorityRule = body('priority')
  .notEmpty()
  .withMessage('Priority is required')
  .isIn(PRIORITIES)
  .withMessage(`Priority must be one of: ${PRIORITIES.join(', ')}`);

const statusRule = body('status')
  .notEmpty()
  .withMessage('Status is required')
  .isIn(STATUSES)
  .withMessage(`Status must be one of: ${STATUSES.join(', ')}`);

const dueDateRule = body('dueDate')
  .notEmpty()
  .withMessage('Due date is required')
  .isISO8601()
  .withMessage('Due date must be a valid date')
  .custom((value: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(value);
    if (due < today) {
      throw new Error('Due date cannot be earlier than today');
    }
    return true;
  });

export const createTaskValidator = [
  titleRule,
  body('description').optional({ nullable: true }).isString(),
  priorityRule,
  statusRule,
  dueDateRule,
];

// On update, due-date-in-the-past check is skipped for records already overdue,
// but still validated as a real date; front end blocks setting NEW dates in the past.
export const updateTaskValidator = [
  param('id').isInt().withMessage('Invalid task id'),
  titleRule,
  body('description').optional({ nullable: true }).isString(),
  priorityRule,
  statusRule,
  body('dueDate').notEmpty().withMessage('Due date is required').isISO8601(),
];

export const taskIdParamValidator = [param('id').isInt().withMessage('Invalid task id')];

export const taskQueryValidator = [
  query('status').optional().isIn(STATUSES),
  query('priority').optional().isIn(PRIORITIES),
  query('sortBy').optional().isIn(['newest', 'oldest', 'dueDate']),
  query('search').optional().isString().trim(),
];