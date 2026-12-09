const express = require('express');
const { body, validationResult } = require('express-validator');
const {
  submitEvaluation,
  getEvaluations,
  getEvaluationById,
  updateRecommendationStatus
} = require('../controllers/evaluationController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

const validateInputs = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

const scoreValidator = (field) => {
  return body(field, `${field} must be a number between 1 and 10`)
    .isInt({ min: 1, max: 10 });
};

// Apply protection to all evaluation routes
router.use(protect);

// @route   POST /api/evaluations (Submit UX metrics and qual logs, Evaluator/Admin only)
router.post(
  '/',
  authorizeRoles('evaluator', 'admin'),
  [
    body('appId', 'App ID is required').notEmpty(),
    scoreValidator('usability'),
    scoreValidator('learnability'),
    scoreValidator('accessibility'),
    scoreValidator('navigation'),
    scoreValidator('consistency'),
    scoreValidator('responsiveness'),
    scoreValidator('taskSpeed'),
    scoreValidator('satisfaction'),
    body('strengths', 'Strengths must be an array').optional().isArray(),
    body('weaknesses', 'Weaknesses must be an array').optional().isArray(),
    body('recommendations', 'Recommendations must be an array').optional().isArray(),
    body('status', 'Invalid review status').optional().isIn(['draft', 'completed'])
  ],
  validateInputs,
  submitEvaluation
);

// @route   GET /api/evaluations (Fetches evaluations list based on user role)
router.get('/', getEvaluations);

// @route   GET /api/evaluations/:id (Fetches a single evaluation by ID or App ID)
router.get('/:id', getEvaluationById);

// @route   PUT /api/evaluations/:id/recommendations/:recIndex/status (Updates recommendation status)
router.put('/:id/recommendations/:recIndex/status', authorizeRoles('owner', 'admin'), updateRecommendationStatus);

module.exports = router;
