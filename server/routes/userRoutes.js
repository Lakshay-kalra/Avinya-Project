import { Router } from 'express';
import { getUsers, getUserById, updateProfile, blockUser, unblockUser, getBlockedUsers, getFavouriteLocations, toggleFavouriteLocation } from '../controllers/userController.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, getUsers);
router.get('/blocked/list', authenticate, getBlockedUsers);
router.get('/favourites/locations', authenticate, getFavouriteLocations);
router.post('/favourites/locations', authenticate, toggleFavouriteLocation);
router.get('/:id', optionalAuth, getUserById);
router.put('/profile', authenticate, updateProfile);
router.post('/:id/block', authenticate, blockUser);
router.delete('/:id/block', authenticate, unblockUser);

export default router;
