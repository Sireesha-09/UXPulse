const Evaluation = require('../models/Evaluation');
const App = require('../models/App');
const Notification = require('../models/Notification');
const ActivityLog = require('../models/ActivityLog');
const { sendMockEmail } = require('../utils/emailMock');
const { computePredictiveMetrics } = require('../utils/uxMetrics');

/**
 * Submit or Update UX Heuristics Audit
 * POST /api/evaluations
 */
const submitEvaluation = async (req, res) => {
  try {
    const {
      appId,
      usability,
      learnability,
      accessibility,
      navigation,
      consistency,
      responsiveness,
      taskSpeed,
      satisfaction,
      strengths,
      weaknesses,
      recommendations,
      status // 'draft' | 'completed'
    } = req.body;

    if (!appId) {
      return res.status(400).json({ success: false, message: 'App ID is required' });
    }

    // Verify app exists and is assigned to this evaluator
    const app = await App.findById(appId).populate('ownerId', 'name email');
    if (!app) {
      return res.status(404).json({ success: false, message: 'Platform not found' });
    }

    // Ensure user is the assigned evaluator or an admin
    if (req.user.role !== 'admin' && app.assignedEvaluator && app.assignedEvaluator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Forbidden: You are not assigned to evaluate this platform' });
    }

    // Check if a draft evaluation exists for this app
    let evaluation = await Evaluation.findOne({ appId, status: 'draft' });

    const scoreFields = {
      usability: Number(usability) || 5,
      learnability: Number(learnability) || 5,
      accessibility: Number(accessibility) || 5,
      navigation: Number(navigation) || 5,
      consistency: Number(consistency) || 5,
      responsiveness: Number(responsiveness) || 5,
      taskSpeed: Number(taskSpeed) || 5,
      satisfaction: Number(satisfaction) || 5,
      strengths: strengths || [],
      weaknesses: weaknesses || [],
      recommendations: (recommendations || []).map(rec => {
        if (typeof rec === 'object' && rec.text) {
          return { text: rec.text, status: rec.status || 'pending' };
        }
        return { text: rec, status: 'pending' };
      }),
      status: status || 'completed'
    };

    if (evaluation) {
      // Update existing evaluation
      Object.assign(evaluation, scoreFields);
    } else {
      // Create new evaluation
      evaluation = new Evaluation({
        appId,
        evaluatorId: req.user._id,
        ...scoreFields,
        reviewStartedAt: new Date()
      });
    }

    // Update associated App's status
    if (scoreFields.status === 'completed') {
      app.status = 'completed';
      evaluation.reviewCompletedAt = new Date();
    } else {
      app.status = 'in-review';
    }

    const savedEval = await evaluation.save();

    // Refresh predictive UX intelligence when an audit completes
    if (scoreFields.status === 'completed' && app.aiAnalysis && app.aiAnalysis.clutterDensity !== undefined) {
      const visualObj = typeof app.aiAnalysis.toObject === 'function' ? app.aiAnalysis.toObject() : { ...app.aiAnalysis };
      const predictive = computePredictiveMetrics(app, visualObj, savedEval);
      app.aiAnalysis = { ...visualObj, ...predictive };
    }

    await app.save();

    // Log Activity
    await ActivityLog.create({
      userId: req.user._id,
      action: scoreFields.status === 'completed' ? 'Completed UX Evaluation' : 'Saved Heuristics Review Draft',
      metadata: { appName: app.appName, score: savedEval.finalScore },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    // Queue Notifications & Emails if completed
    if (scoreFields.status === 'completed') {
      await Notification.create({
        userId: app.ownerId._id,
        message: `Excellent news! The UX Evaluation report for your platform "${app.appName}" has been completed. Final score: ${savedEval.finalScore}/10.`,
        type: 'review_completed',
        relatedId: savedEval._id
      });

      await sendMockEmail({
        to: app.ownerId.email,
        subject: `UX Evaluation Completed: ${app.appName}`,
        body: `Hi ${app.ownerId.name},\n\nWe are excited to share that our certified UX Evaluator, ${req.user.name}, has finalized their evaluation of your platform, "${app.appName}".\n\nYour Final UX Compliance Score is: ${savedEval.finalScore}/10.\n\nYou can log into your UXPulse Dashboard now to examine the multi-dimensional radar profiles, analyze specific usability scores, review qualitative gap comments, and download your export-ready PDF audit report.`
      });
    }

    res.status(evaluation.isNew ? 201 : 200).json({
      success: true,
      message: scoreFields.status === 'completed' ? 'Heuristics Audit completed!' : 'Draft audit saved successfully!',
      evaluation: savedEval
    });
  } catch (error) {
    console.error('Submit Evaluation Error:', error);
    res.status(500).json({ success: false, message: 'Server error processing evaluation metrics' });
  }
};

/**
 * Fetch Evaluations List (Role-Filtered)
 * GET /api/evaluations
 */
const getEvaluations = async (req, res) => {
  try {
    let query = {};

    if (req.query.appId) {
      if (req.user.role === 'owner') {
        const ownerApps = await App.find({ ownerId: req.user._id }).select('_id');
        const appIds = ownerApps.map(a => a._id.toString());
        if (appIds.includes(req.query.appId.toString())) {
          query.appId = req.query.appId;
        } else {
          return res.status(403).json({ success: false, message: 'Forbidden: You do not own this application' });
        }
      } else {
        query.appId = req.query.appId;
      }
    } else if (req.user.role === 'owner') {
      // Owners see reviews for their own apps
      const ownerApps = await App.find({ ownerId: req.user._id }).select('_id');
      const appIds = ownerApps.map(a => a._id);
      query.appId = { $in: appIds };
    } else if (req.user.role === 'evaluator') {
      // Evaluator sees reviews they wrote
      query.evaluatorId = req.user._id;
    }
    // Admin sees all

    const evaluations = await Evaluation.find(query)
      .populate({
        path: 'appId',
        select: 'appName category screenshots status platformType predictiveType'
      })
      .populate('evaluatorId', 'name email')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: evaluations.length, evaluations });
  } catch (error) {
    console.error('Fetch Evaluations Error:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving reviews' });
  }
};

/**
 * Fetch Single Evaluation by App ID or Evaluation ID
 * GET /api/evaluations/:id
 */
const getEvaluationById = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if ID is matching evaluation ID or App ID
    let evaluation = await Evaluation.findById(id)
      .populate({
        path: 'appId',
        populate: { path: 'ownerId', select: 'name email' }
      })
      .populate('evaluatorId', 'name email');

    if (!evaluation) {
      // Try searching by appId
      evaluation = await Evaluation.findOne({ appId: id })
        .populate({
          path: 'appId',
          populate: { path: 'ownerId', select: 'name email' }
        })
        .populate('evaluatorId', 'name email');
    }

    if (!evaluation) {
      return res.status(404).json({ success: false, message: 'Evaluation details not found' });
    }

    // Role security check
    if (req.user.role === 'owner' && evaluation.appId.ownerId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Forbidden: You do not own this application report' });
    }

    if (req.user.role === 'evaluator' && evaluation.evaluatorId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Forbidden: You did not author this review' });
    }

    res.json({ success: true, evaluation });
  } catch (error) {
    console.error('Fetch Single Evaluation Error:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving audit details' });
  }
};

const updateRecommendationStatus = async (req, res) => {
  try {
    const { id, recIndex } = req.params;
    const { status } = req.body;

    if (!['pending', 'in-progress', 'resolved'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status. Choose "pending", "in-progress" or "resolved"' });
    }

    const evaluation = await Evaluation.findById(id).populate('appId');
    if (!evaluation) {
      return res.status(404).json({ success: false, message: 'Evaluation not found' });
    }

    // Authorization: Owner of the app or Admin
    if (req.user.role !== 'admin' && evaluation.appId.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Forbidden: You do not own this application report' });
    }

    if (!evaluation.recommendations || !evaluation.recommendations[recIndex]) {
      return res.status(400).json({ success: false, message: 'Recommendation index out of bounds' });
    }

    evaluation.recommendations[recIndex].status = status;
    await evaluation.save();

    res.json({ success: true, message: 'Recommendation status updated successfully!', evaluation });
  } catch (error) {
    console.error('Update Rec Status Error:', error);
    res.status(500).json({ success: false, message: 'Server error updating recommendation status' });
  }
};

module.exports = {
  submitEvaluation,
  getEvaluations,
  getEvaluationById,
  updateRecommendationStatus
};
