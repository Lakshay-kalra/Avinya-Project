import { Router } from 'express';
import { getUsers, getUserById, updateProfile } from '../controllers/userController.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, getUsers);
router.get('/:id', optionalAuth, getUserById);
router.put('/profile', authenticate, updateProfile);

export default router;
