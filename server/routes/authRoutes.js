import express from 'express';
import AuthController from '../controllers/authController.js';

const router = express.Router();
const authController = new AuthController();

// Public routes
router.post('/login', (req, res) => authController.login(req, res));
router.post('/logout', (req, res) => authController.logout(req, res));

// Protected routes
router.get('/me', authController.authenticateToken, (req, res) =>
    authController.getCurrentUser(req, res)
);

// Admin only routes
router.post('/users',
    authController.authenticateToken,
    authController.requireAdmin,
    (req, res) => authController.createUser(req, res)
);

export default router;
