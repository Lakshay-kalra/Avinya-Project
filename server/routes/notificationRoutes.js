import { Router } from 'express';
import { getNotifications, markAllAsRead } from '../controllers/notificationController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', getNotifications);
router.post('/mark-read', markAllAsRead);

export default router;
