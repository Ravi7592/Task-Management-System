import { Router } from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getDashboardStats,
} from '../controllers/taskController';
import {
  createTaskValidator,
  updateTaskValidator,
  taskIdParamValidator,
  taskQueryValidator,
} from '../validators/taskValidators';
import { validateRequest } from '../middleware/validateRequest';
import { requireAuth } from '../middleware/authMiddleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.use(requireAuth);

router.get('/stats', asyncHandler(getDashboardStats));
router.get('/', taskQueryValidator, validateRequest, asyncHandler(getTasks));
router.get('/:id', taskIdParamValidator, validateRequest, asyncHandler(getTaskById));
router.post('/', createTaskValidator, validateRequest, asyncHandler(createTask));
router.put('/:id', updateTaskValidator, validateRequest, asyncHandler(updateTask));
router.delete('/:id', taskIdParamValidator, validateRequest, asyncHandler(deleteTask));

export default router;