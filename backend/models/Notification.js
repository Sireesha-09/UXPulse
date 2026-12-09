const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true // Recipient of the notification
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['app_submitted', 'evaluator_assigned', 'review_completed', 'user_status_changed'],
    required: true
  },
  relatedId: {
    type: mongoose.Schema.Types.ObjectId // Can refer to App ID or Evaluation ID depending on Type
  },
  read: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Notification', notificationSchema);
