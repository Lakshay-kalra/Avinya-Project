import { Router } from 'express';
import {
  getFriends,
  sendFriendRequest,
  respondFriendRequest,
  removeFriend
} from '../controllers/friendController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', getFriends);
router.post('/request', sendFriendRequest);
router.post('/respond', respondFriendRequest);
router.delete('/:targetUserId', removeFriend);

export default router;
