import { Router } from 'express';
import { getClubs, getFeaturedClubs, getClubById, getClubEvents, toggleClubJoin } from '../controllers/clubController.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, getClubs);
router.get('/featured', optionalAuth, getFeaturedClubs);
router.get('/:id', optionalAuth, getClubById);
router.get('/:id/events', optionalAuth, getClubEvents);
router.post('/:id/join', authenticate, toggleClubJoin);

export default router;
