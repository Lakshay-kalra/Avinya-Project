import { Router } from 'express';
import { getClubs, getClubById, toggleClubJoin } from '../controllers/clubController.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, getClubs);
router.get('/:id', optionalAuth, getClubById);
router.post('/:id/join', authenticate, toggleClubJoin);

export default router;
