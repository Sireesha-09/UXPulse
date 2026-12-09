const express = require('express');
const {
  chatWithAi,
  generateEvaluationDraft,
  generateExecutiveSummary,
  reanalyzeAppScreenshot
} = require('../controllers/aiController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Require authentication for all AI features
router.use(protect);

// @route   POST /api/ai/chat
// @desc    Interactive context-aware UX Assistant
router.post('/chat', chatWithAi);

// @route   POST /api/ai/generate-evaluation-draft
// @desc    Auto-generate scorecard draft for evaluators
router.post('/generate-evaluation-draft', authorizeRoles('evaluator', 'admin'), generateEvaluationDraft);

// @route   POST /api/ai/executive-summary
// @desc    Generate executive summary & predictive CSAT/NPS
router.post('/executive-summary', generateExecutiveSummary);

// @route   POST /api/ai/re-analyze/:appId
// @desc    Re-run visual screenshot audit on demand
router.post('/re-analyze/:appId', reanalyzeAppScreenshot);

module.exports = router;
