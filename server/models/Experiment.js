const mongoose = require('mongoose');

const experimentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Experiment title is required'],
    trim: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  conditions: {
    temperature: String,
    pressure: String,
    time: String,
    other: String
  },
  observations: {
    type: String,
    required: [true, 'Observations are required']
  },
  images: [{
    filename: String,
    originalName: String,
    path: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  chemicalStructures: [{
    name: String,
    structure: String, // SMILES or other chemical notation
    description: String
  }],
  status: {
    type: String,
    enum: ['submitted', 'reviewed', 'graded'],
    default: 'submitted'
  },
  feedback: {
    comments: String,
    marks: {
      type: Number,
      min: 0,
      max: 100
    },
    gradedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    gradedAt: Date
  },
  submissionDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
experimentSchema.index({ student: 1, submissionDate: -1 });
experimentSchema.index({ status: 1 });

module.exports = mongoose.model('Experiment', experimentSchema);
