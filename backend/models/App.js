const mongoose = require('mongoose');

const appSchema = new mongoose.Schema({
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  appName: {
    type: String,
    required: true,
    trim: true
  },
  appUrl: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  screenshots: [String], // File paths
  description: {
    type: String,
    required: true
  },
  predictiveType: {
    type: String,
    required: true,
    trim: true
  },
  version: {
    type: String,
    default: '1.0.0'
  },
  platformType: {
    type: String,
    default: 'dashboard'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  assignedEvaluator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['pending', 'assigned', 'in-review', 'completed'],
    default: 'pending'
  },
  aiAnalysis: {
    clutterDensity: Number, // 0-100%
    contrastScore: Number, // 0-100%
    layoutBalance: Number, // 0-100%
    fontReadability: Number, // 0-100%
    navigationComplexity: Number, // 0-100%
    suggestions: [String],
    executiveSummary: String,
    predictedCsat: Number, // 0-100
    predictedNps: Number, // -100 to +100
    cognitiveLoadIndex: String, // 'LOW', 'OPTIMAL', 'HIGH'
    analyzedAt: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Configure serialization to include virtual properties in JSON outputs
appSchema.set('toJSON', { virtuals: true });
appSchema.set('toObject', { virtuals: true });

// Virtual to map nested clutterDensity to flat property
appSchema.virtual('aiClutterDensity').get(function () {
  return this.aiAnalysis ? this.aiAnalysis.clutterDensity : undefined;
});

// Virtual to map nested suggestions array to flat property
appSchema.virtual('aiSuggestions').get(function () {
  return this.aiAnalysis ? this.aiAnalysis.suggestions : [];
});

module.exports = mongoose.model('App', appSchema);
