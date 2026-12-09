const express = require('express');
const {
  getStats,
  assignEvaluator,
  getUsers,
  updateUserStatus,
  deleteUser
} = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Apply protection and restrict all admin routes to Admin role
router.use(protect);
router.use(authorizeRoles('admin'));

// @route   GET /api/admin/stats (Retrieves system-wide KPI stats & reports logs)
router.get('/stats', getStats);

// @route   PUT /api/admin/assign-evaluator (Assigns an evaluator to a submitted platform)
router.put('/assign-evaluator', assignEvaluator);

// @route   GET /api/admin/users (Lists, filters, and searches users)
router.get('/users', getUsers);

// @route   PUT /api/admin/users/:id/status (Approves or Rejects a pending UX Evaluator)
router.put('/users/:id/status', updateUserStatus);

// @route   DELETE /api/admin/users/:id (Deletes user account)
router.delete('/users/:id', deleteUser);

module.exports = router;
