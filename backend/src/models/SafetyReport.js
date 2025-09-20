const mongoose = require('mongoose');

const safetyReportSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  safetyLevel: {
    type: String,
    enum: ['Safe', 'Caution', 'Unsafe', 'Dangerous'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Crime', 'Infrastructure', 'Natural', 'Social', 'Health', 'Other'],
    required: true
  },
  images: [{
    url: String,
    caption: String,
    timestamp: Date
  }],
  isVerified: {
    type: Boolean,
    default: false
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  upvotes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  downvotes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  expiresAt: {
    type: Date,
    default: () => new Date(+new Date() + 24*60*60*1000) // 24 hours from creation
  }
}, {
  timestamps: true
});

// Index for geospatial queries
safetyReportSchema.index({ location: '2dsphere' });
// Index for expiration
safetyReportSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('SafetyReport', safetyReportSchema);