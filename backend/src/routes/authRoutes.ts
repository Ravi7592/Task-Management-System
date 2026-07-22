import { Router } from 'express';
import { login, logout } from '../controllers/authController';
import { loginValidator } from '../validators/authValidators';
import { validateRequest } from '../middleware/validateRequest';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.post('/login', loginValidator, validateRequest, asyncHandler(login));
router.post('/logout', asyncHandler(logout));

export default router;