import { Router } from 'express';
import { getReels, toggleReelLike } from '../controllers/reelController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, getReels);
router.post('/:id/like', toggleReelLike);

export default router;
