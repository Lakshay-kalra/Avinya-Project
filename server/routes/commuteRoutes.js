import express from 'express';
import {
  getOverview,
  getRides,
  createRide,
  requestRide,
  getSchedule,
  addScheduleItem,
} from '../controllers/commuteController.js';

const router = express.Router();

router.get('/overview', getOverview);
router.get('/rides', getRides);
router.post('/rides', createRide);
router.post('/rides/:slug/request', requestRide);
router.get('/schedule', getSchedule);
router.post('/schedule', addScheduleItem);

export default router;
