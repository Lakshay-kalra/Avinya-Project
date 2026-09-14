import { Router } from 'express';
import { getEvents, getPastEvents, getEventById, toggleRsvp } from '../controllers/eventController.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, getEvents);
router.get('/past', optionalAuth, getPastEvents);
router.get('/:id', optionalAuth, getEventById);
router.post('/:id/rsvp', authenticate, toggleRsvp);

export default router;
