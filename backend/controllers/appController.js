const App = require('../models/App');
const User = require('../models/User');
const Notification = require('../models/Notification');
const ActivityLog = require('../models/ActivityLog');
const { analyzeScreenshot } = require('../utils/aiAnalyzer');
const { computePredictiveMetrics } = require('../utils/uxMetrics');
const { sendMockEmail } = require('../utils/emailMock');

/**
 * Submit / Create a New Platform
 * POST /api/apps
 */
const createApp = async (req, res) => {
  try {
    const {
      appName,
      appUrl,
      category,
      description,
      version,
      platformType,
      priority
    } = req.body;

    const predictiveType = req.body.predictiveType || platformType;
    

    if (!appName || !category || !description) {
      return res.status(400).json({
        success: false,
        message: "Validation failed"
      });
    }

    // Capture uploaded screenshot files
    const screenshots = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    // Trigger AI analysis on the first screenshot if uploaded
    let aiAnalysis = null;
    if (req.files && req.files.length > 0) {
      const primaryScreenshotPath = req.files[0].path;
      console.log(`Running AI Visual Auditing on: ${primaryScreenshotPath}...`);
      const visualResult = await analyzeScreenshot(primaryScreenshotPath);
      const predictive = computePredictiveMetrics({ appName }, visualResult, null);
      aiAnalysis = { ...visualResult, ...predictive };
    }

    // Create App document
    const newApp = await App.create({
      ownerId: req.user._id,
      appName,
      appUrl,
      category,
      screenshots,
      description,
      predictiveType,
      version: version || '1.0.0',
      platformType: platformType || 'dashboard',
      priority: priority || 'medium',
      aiAnalysis,
      status: 'pending'
    });

    // Queue Notification for Admin
    // For simplicity, we can notify the user that their submission was queued.
    await Notification.create({
      userId: req.user._id,
      message: `Your app "${appName}" has been successfully submitted and is awaiting administrator assignment.`,
      type: 'app_submitted',
      relatedId: newApp._id
    });

    // Log Activity
    await ActivityLog.create({
      userId: req.user._id,
      action: 'Submitted Analytics Platform',
      metadata: { appName, category, aiAnalyzed: !!aiAnalysis },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    // Mock Email notification
    await sendMockEmail({
      to: req.user.email,
      subject: `UXPulse Platform Submission: ${appName}`,
      body: `Hi ${req.user.name},\n\nWe have successfully received your predictive analytics platform, "${appName}" (Version: ${newApp.version}), for UX evaluation.\n\nOur system has run a preliminary AI Visual Audit of your dashboard which is now available to view on your Dashboard. A certified expert will be assigned shortly.`
    });

    res.status(201).json({
      success: true,
      message: 'Platform submitted successfully!',
      app: newApp
    });
  } catch (error) {
      console.error("Create App Error:", error);

      res.status(500).json({
        success: false,
        message: "Server error creating app submission"
      });
    }
};

/**
 * Fetch Platforms (Role-Filtered)
 * GET /api/apps
 */
const getApps = async (req, res) => {
  try {
    let query = {};

    // Filters based on User Role
    if (req.user.role === 'owner') {
      // Owner only sees their own apps
      query.ownerId = req.user._id;
    } else if (req.user.role === 'evaluator') {
      // Evaluator sees only apps assigned to them
      query.assignedEvaluator = req.user._id;
    }
    // Admin sees all apps (query remains empty)

    const apps = await App.find(query)
      .populate('ownerId', 'name email')
      .populate('assignedEvaluator', 'name email')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: apps.length, apps });
  } catch (error) {
    console.error('Fetch Apps Error:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving applications' });
  }
};

/**
 * Fetch Single Platform Details
 * GET /api/apps/:id
 */
const getAppById = async (req, res) => {
  try {
    const app = await App.findById(req.params.id)
      .populate('ownerId', 'name email')
      .populate('assignedEvaluator', 'name email');

    if (!app) {
      return res.status(404).json({ success: false, message: 'Platform not found' });
    }

    // Role verification
    if (req.user.role === 'owner' && app.ownerId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Forbidden: You do not own this submission' });
    }

    if (req.user.role === 'evaluator' && app.assignedEvaluator && app.assignedEvaluator._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Forbidden: This review is not assigned to you' });
    }

    res.json({ success: true, app });
  } catch (error) {
    console.error('Fetch App Details Error:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving details' });
  }
};

/**
 * Update Platform details (By Owner or Admin)
 * PUT /api/apps/:id
 */
const updateApp = async (req, res) => {
  try {
    let app = await App.findById(req.params.id);

    if (!app) {
      return res.status(404).json({ success: false, message: 'Platform not found' });
    }

    // Authorization: Owner of the app or Admin
    if (req.user.role !== 'admin' && app.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Forbidden: You do not have permissions to edit this app' });
    }

    const { appName, appUrl, category, description, predictiveType, version, platformType, priority } = req.body;

    app.appName = appName || app.appName;
    app.appUrl = appUrl || app.appUrl;
    app.category = category || app.category;
    app.description = description || app.description;
    app.predictiveType = predictiveType || app.predictiveType;
    app.version = version || app.version;
    app.platformType = platformType || app.platformType;
    app.priority = priority || app.priority;

    const updatedApp = await app.save();

    // Log Activity
    await ActivityLog.create({
      userId: req.user._id,
      action: 'Updated Platform Details',
      metadata: { appName: updatedApp.appName },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    res.json({ success: true, message: 'Platform details updated!', app: updatedApp });
  } catch (error) {
    console.error('Update App Error:', error);
    res.status(500).json({ success: false, message: 'Server error updating platform' });
  }
};

/**
 * Delete Submission (Admin only)
 * DELETE /api/apps/:id
 */
const deleteApp = async (req, res) => {
  try {
    const app = await App.findById(req.params.id);
    if (!app) {
      return res.status(404).json({ success: false, message: 'Platform not found' });
    }

    await app.deleteOne();

    // Log Activity
    await ActivityLog.create({
      userId: req.user._id,
      action: 'Deleted Platform Submission',
      metadata: { appName: app.appName },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    res.json({ success: true, message: 'Submission deleted successfully!' });
  } catch (error) {
    console.error('Delete App Error:', error);
    res.status(500).json({ success: false, message: 'Server error deleting platform' });
  }
};

const requestReevaluation = async (req, res) => {
  try {
    const app = await App.findById(req.params.id);
    if (!app) {
      return res.status(404).json({ success: false, message: 'Platform not found' });
    }

    // Authorization: Owner of the app
    if (app.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Forbidden: You do not own this platform' });
    }

    // Verify current status is completed
    if (app.status !== 'completed') {
      return res.status(400).json({ success: false, message: 'Cannot request re-evaluation: App must be completed' });
    }

    // Update status to pending and remove active evaluator assignment
    app.status = 'pending';
    app.assignedEvaluator = undefined; // reset so admin can reassign
    await app.save();

    // Create notification for admin
    await Notification.create({
      userId: req.user._id, // Owner requesting it
      message: `Re-evaluation requested for platform "${app.appName}".`,
      type: 'app_submitted', // Admin sees app_submitted notifications
      relatedId: app._id
    });

    // Record Activity Log
    await ActivityLog.create({
      userId: req.user._id,
      action: 'Requested Re-evaluation',
      metadata: { appName: app.appName },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    res.json({ success: true, message: 'Re-evaluation requested successfully', app });
  } catch (error) {
    console.error('Request Re-evaluation Error:', error);
    res.status(500).json({ success: false, message: 'Server error requesting re-evaluation' });
  }
};

module.exports = {
  createApp,
  getApps,
  getAppById,
  updateApp,
  deleteApp,
  requestReevaluation
};
