const mongoose = require('mongoose');

const evaluationSchema = new mongoose.Schema({
  appId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'App',
    required: true
  },
  evaluatorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Scores 1-10
  usability: { type: Number, required: true, min: 1, max: 10 },
  learnability: { type: Number, required: true, min: 1, max: 10 },
  accessibility: { type: Number, required: true, min: 1, max: 10 },
  navigation: { type: Number, required: true, min: 1, max: 10 },
  consistency: { type: Number, required: true, min: 1, max: 10 },
  responsiveness: { type: Number, required: true, min: 1, max: 10 },
  taskSpeed: { type: Number, required: true, min: 1, max: 10 },
  satisfaction: { type: Number, required: true, min: 1, max: 10 },
  
  strengths: [{ type: String }],
  weaknesses: [{ type: String }],
  
  // Recommendations as objects to track statuses
  recommendations: {
    type: [{
      text: { type: String, required: true },
      status: {
        type: String,
        enum: ['pending', 'in-progress', 'resolved'],
        default: 'pending'
      }
    }],
    set: function(val) {
      if (Array.isArray(val)) {
        return val.map(item => {
          if (typeof item === 'string') {
            return { text: item, status: 'pending' };
          }
          return item;
        });
      }
      return val;
    }
  },
  
  finalScore: {
    type: Number
  },
  status: {
    type: String,
    enum: ['draft', 'completed'],
    default: 'completed'
  },
  reviewStartedAt: {
    type: Date,
    default: Date.now
  },
  reviewCompletedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate the final score automatically before saving
evaluationSchema.pre('save', function(next) {
  const scores = [
    this.usability,
    this.learnability,
    this.accessibility,
    this.navigation,
    this.consistency,
    this.responsiveness,
    this.taskSpeed,
    this.satisfaction
  ];
  
  const sum = scores.reduce((a, b) => a + b, 0);
  this.finalScore = parseFloat((sum / scores.length).toFixed(2));
  
  if (this.status === 'completed' && !this.reviewCompletedAt) {
    this.reviewCompletedAt = new Date();
  }
  
  next();
});

// Configure serialization to include virtual properties
evaluationSchema.set('toJSON', { virtuals: true });
evaluationSchema.set('toObject', { virtuals: true });

// Normalizes plain string recommendations for legacy databases entries
evaluationSchema.post('init', function(doc) {
  if (doc.recommendations && doc.recommendations.length > 0) {
    doc.recommendations = doc.recommendations.map(rec => {
      if (typeof rec === 'string') {
        return { text: rec, status: 'pending' };
      }
      return rec;
    });
  }
});

// Calculates Adoption Readiness level dynamically
evaluationSchema.virtual('adoptionReadiness').get(function() {
  const scores = [this.usability, this.accessibility, this.navigation, this.satisfaction];
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  
  if (avg >= 8) {
    return 'HIGH';
  } else if (avg >= 6) {
    return 'MEDIUM';
  } else {
    return 'NEEDS IMPROVEMENT';
  }
});

module.exports = mongoose.model('Evaluation', evaluationSchema);
