const User = require('../models/User');
const App = require('../models/App');
const Evaluation = require('../models/Evaluation');
const ActivityLog = require('../models/ActivityLog');
const Notification = require('../models/Notification');
const { sendMockEmail } = require('../utils/emailMock');

/**
 * Get Global Administrator Dashboard Statistics & KPI Charts
 * GET /api/admin/stats
 */
const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalApps = await App.countDocuments();
    
    // Evaluators breakdown
    const totalEvaluators = await User.countDocuments({ role: 'evaluator' });
    const pendingEvaluatorsCount = await User.countDocuments({ role: 'evaluator', status: 'pending' });
    const activeEvaluatorsCount = await User.countDocuments({ role: 'evaluator', status: 'active' });

    // App statuses
    const pendingApps = await App.countDocuments({ status: 'pending' });
    const assignedApps = await App.countDocuments({ status: 'assigned' });
    const inReviewApps = await App.countDocuments({ status: 'in-review' });
    const completedApps = await App.countDocuments({ status: 'completed' });

    // UX Average calculation
    const evaluations = await Evaluation.find({ status: 'completed' });
    let averageUxScore = 0;
    if (evaluations.length > 0) {
      const sum = evaluations.reduce((acc, ev) => acc + ev.finalScore, 0);
      averageUxScore = parseFloat((sum / evaluations.length).toFixed(2));
    }

    // Get 10 recent activity logs, populated
    const recentActivity = await ActivityLog.find()
      .populate('userId', 'name email role')
      .sort({ createdAt: -1 })
      .limit(10);

    // Categories statistics
    const categoriesStats = await App.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalAppSubmissions: totalApps,
        totalEvaluators,
        pendingEvaluatorsCount,
        activeEvaluatorsCount,
        pendingEvaluations: pendingApps,
        inProgressEvaluations: assignedApps + inReviewApps,
        completedEvaluations: completedApps,
        averageUxScore
      },
      charts: {
        appStatusDistribution: [pendingApps, assignedApps, inReviewApps, completedApps],
        categories: categoriesStats
      },
      recentActivity
    });
  } catch (error) {
    console.error('Get Admin Stats Error:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving statistics' });
  }
};

/**
 * Assign Evaluator to App Submission
 * PUT /api/admin/assign-evaluator
 */
const assignEvaluator = async (req, res) => {
  try {
    const { appId, evaluatorId } = req.body;

    if (!appId || !evaluatorId) {
      return res.status(400).json({ success: false, message: 'App ID and Evaluator ID are required' });
    }

    // Check App
    const app = await App.findById(appId).populate('ownerId', 'name email');
    if (!app) {
      return res.status(404).json({ success: false, message: 'Platform submission not found' });
    }

    // Check Evaluator
    const evaluator = await User.findById(evaluatorId);
    if (!evaluator) {
      return res.status(404).json({ success: false, message: 'Evaluator user not found' });
    }

    if (evaluator.role !== 'evaluator') {
      return res.status(400).json({ success: false, message: 'User is not a designated UX Evaluator' });
    }

    if (evaluator.status !== 'active') {
      return res.status(400).json({ success: false, message: 'Evaluator is not active or approved yet' });
    }

    // Assign
    app.assignedEvaluator = evaluatorId;
    app.status = 'assigned';
    await app.save();

    // Notify Evaluator
    await Notification.create({
      userId: evaluatorId,
      message: `You have been assigned to evaluate the platform "${app.appName}". Please review screenshots and submit a heuristics report.`,
      type: 'evaluator_assigned',
      relatedId: appId
    });

    // Notify Owner
    await Notification.create({
      userId: app.ownerId._id,
      message: `A professional UX Evaluator (${evaluator.name}) has been assigned to audit your platform "${app.appName}".`,
      type: 'evaluator_assigned',
      relatedId: appId
    });

    // Log Activity
    await ActivityLog.create({
      userId: req.user._id,
      action: 'Assigned Evaluator to App',
      metadata: { appName: app.appName, evaluatorName: evaluator.name },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    // Email Mock to Evaluator
    await sendMockEmail({
      to: evaluator.email,
      subject: `New Evaluation Assignment: ${app.appName}`,
      body: `Hi ${evaluator.name},\n\nYou have been assigned to conduct a heuristic UX Audit on the platform, "${app.appName}", uploaded by Client ${app.ownerId.name}.\n\nPlease access your Evaluator Dashboard, download the screenshots, inspect the layout, and fill out our multi-dimensional Heuristic Wizard questionnaire.`
    });

    res.json({ success: true, message: `Evaluator "${evaluator.name}" successfully assigned!`, app });
  } catch (error) {
    console.error('Assign Evaluator Error:', error);
    res.status(500).json({ success: false, message: 'Server error assigning evaluator' });
  }
};

/**
 * Manage / View Users
 * GET /api/admin/users
 */
const getUsers = async (req, res) => {
  try {
    const { role, status, search } = req.query;
    let filter = {};

    if (role) filter.role = role;
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const users = await User.find(filter).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, users });
  } catch (error) {
    console.error('Get Users Error:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving users list' });
  }
};

/**
 * Approve / Reject Evaluators status
 * PUT /api/admin/users/:id/status
 */
const updateUserStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['active', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status. Choose "active" or "rejected"' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.role !== 'evaluator') {
      return res.status(400).json({ success: false, message: 'Only UX Evaluators account status can be modified.' });
    }

    user.status = status;
    await user.save();

    // Log Activity
    await ActivityLog.create({
      userId: req.user._id,
      action: `Evaluator Application ${status === 'active' ? 'Approved' : 'Rejected'}`,
      metadata: { evaluatorEmail: user.email },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    // Notify User
    await Notification.create({
      userId: user._id,
      message: `Your application to be a UX Evaluator has been ${status === 'active' ? 'Approved' : 'Rejected'} by the Administrator.`,
      type: 'user_status_changed',
      relatedId: user._id
    });

    // Mock Email
    await sendMockEmail({
      to: user.email,
      subject: `UXPulse Application Status: ${status === 'active' ? 'Approved' : 'Rejected'}`,
      body: `Hello ${user.name},\n\nYour application to become a certified UX Evaluator on UXPulse has been ${status === 'active' ? 'APPROVED! You can now log into your dashboard and review assigned predictive dashboards.' : 'REJECTED. Feel free to contact our administrative support for details.'}`
    });

    res.json({ success: true, message: `Evaluator status successfully updated to "${status}"!`, user });
  } catch (error) {
    console.error('Update Status Error:', error);
    res.status(500).json({ success: false, message: 'Server error updating status' });
  }
};

/**
 * Delete User Account (Admin only)
 * DELETE /api/admin/users/:id
 */
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Administrator accounts cannot be deleted.' });
    }

    await user.deleteOne();

    // Log Activity
    await ActivityLog.create({
      userId: req.user._id,
      action: 'Deleted User Account',
      metadata: { deletedEmail: user.email, deletedRole: user.role },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    res.json({ success: true, message: 'User account deleted successfully!' });
  } catch (error) {
    console.error('Delete User Error:', error);
    res.status(500).json({ success: false, message: 'Server error deleting user' });
  }
};

module.exports = {
  getStats,
  assignEvaluator,
  getUsers,
  updateUserStatus,
  deleteUser
};
