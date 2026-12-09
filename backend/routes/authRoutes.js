const express = require('express');
const { body, validationResult } = require('express-validator');
const {
  register,
  login,
  refresh,
  logout,
  forgotPassword,
  resetPassword,
  getMe
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Middleware to check validation results
const validateInputs = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

// @route   POST /api/auth/register
router.post(
  '/register',
  [
    body('name', 'Name is required and should be at least 2 characters').trim().isLength({ min: 2 }),
    body('email', 'Please provide a valid email address').isEmail().normalizeEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
    body('role', 'Invalid role selection').optional().isIn(['owner', 'evaluator'])
  ],
  validateInputs,
  register
);

// @route   POST /api/auth/login
router.post(
  '/login',
  [
    body('email', 'Please enter a valid email').isEmail().normalizeEmail(),
    body('password', 'Password is required').notEmpty()
  ],
  validateInputs,
  login
);

// @route   POST /api/auth/refresh
router.post('/refresh', refresh);

// @route   POST /api/auth/logout
router.post('/logout', logout);

// @route   POST /api/auth/forgot-password
router.post(
  '/forgot-password',
  [
    body('email', 'Please enter a valid email').isEmail().normalizeEmail()
  ],
  validateInputs,
  forgotPassword
);

// @route   POST /api/auth/reset-password
router.post(
  '/reset-password',
  [
    body('token', 'Token is required').notEmpty(),
    body('newPassword', 'New Password must be at least 6 characters').isLength({ min: 6 })
  ],
  validateInputs,
  resetPassword
);

// @route   GET /api/auth/me
router.get('/me', protect, getMe);

module.exports = router;
