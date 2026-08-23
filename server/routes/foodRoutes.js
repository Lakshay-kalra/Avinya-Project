import { Router } from 'express';
import { getFoodVenues } from '../controllers/foodController.js';

const router = Router();

router.get('/', getFoodVenues);

export default router;
