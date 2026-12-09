const express = require('express');
const {
  createApp,
  getApps,
  getAppById,
  updateApp,
  deleteApp,
  requestReevaluation
} = require('../controllers/appController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

// Apply protection to all apps routes
router.use(protect);

// @route   POST /api/apps (App Owner submits new platform, with screenshots upload)
router.post('/', upload.array('screenshots', 5), createApp);

// @route   GET /api/apps (Fetches platforms filtered by user role)
router.get('/', getApps);

// @route   GET /api/apps/:id (Fetches details of specific platform)
router.get('/:id', getAppById);

// @route   PUT /api/apps/:id (Updates details by owner or admin)
router.put('/:id', updateApp);

// @route   DELETE /api/apps/:id (Admin deletes a platform)
router.delete('/:id', authorizeRoles('admin'), deleteApp);

// @route   POST /api/apps/:id/re-evaluate (Owner requests re-evaluation)
router.post('/:id/re-evaluate', requestReevaluation);

module.exports = router;
