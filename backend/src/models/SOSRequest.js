const mongoose = require('mongoose');

const sosRequestSchema = new mongoose.Schema({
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
  status: {
    type: String,
    enum: ['Active', 'Responded', 'Resolved', 'Cancelled'],
    default: 'Active'
  },
  type: {
    type: String,
    enum: ['Medical', 'Security', 'Natural Disaster', 'Other'],
    required: true
  },
  description: {
    type: String
  },
  medicalInfo: {
    bloodType: String,
    allergies: [String],
    medications: [String],
    conditions: [String]
  },
  responders: [{
    responderType: {
      type: String,
      enum: ['Emergency Services', 'Embassy', 'Medical', 'Police']
    },
    responderId: String,
    responseTime: Date,
    status: {
      type: String,
      enum: ['Notified', 'Responding', 'OnScene', 'Completed']
    }
  }],
  notifiedContacts: [{
    contact: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'EmergencyContact'
    },
    notifiedAt: Date,
    notificationMethod: {
      type: String,
      enum: ['SMS', 'Email', 'Push']
    },
    status: {
      type: String,
      enum: ['Sent', 'Delivered', 'Failed']
    }
  }],
  resolution: {
    resolvedAt: Date,
    resolvedBy: String,
    resolutionNotes: String
  }
}, {
  timestamps: true
});

// Index for geospatial queries
sosRequestSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('SOSRequest', sosRequestSchema);