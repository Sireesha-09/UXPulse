const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'owner', 'evaluator'],
    default: 'owner'
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'rejected'],
    default: function() {
      // Evaluators start as pending and must be approved by admin; owners and admins are active immediately.
      return this.role === 'evaluator' ? 'pending' : 'active';
    }
  },
  avatar: {
    type: String,
    default: ''
  },
  lastLogin: {
    type: Date
  },
  refreshTokens: [String], // Array to support multi-device session logins safely
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
