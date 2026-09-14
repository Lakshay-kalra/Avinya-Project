import { Router } from 'express';
import {
  register,
  login,
  sendOTP,
  verifyOTP,
  forgotPassword,
  resetPassword,
  logout,
  getMe
} from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// Registration & OTP verification
router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);
router.post('/register', register);

// Login & Session
router.post('/login', login);
router.post('/logout', logout);

// Password recovery
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

// Profile
router.get('/me', authenticate, getMe);

export default router;
