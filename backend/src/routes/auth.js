import express from 'express';
import { register, login, getProfile, topUpBalance } from '../controllers/userController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/profile', authenticateToken, getProfile);
router.post('/topup', authenticateToken, topUpBalance);

export default router;