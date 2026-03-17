const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  authorName: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
  },
  branch: {
    type: String,
    enum: ['CSE/IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'General'],
    default: 'CSE/IT',
  },
  role: {
    type: String,
    default: 'Software Engineer Intern',
    trim: true,
  },
  year: {
    type: Number,
    default: new Date().getFullYear(),
  },
  rounds: [
    {
      roundName: { type: String, required: true },
      description: { type: String, required: true },
    },
  ],
  verdict: {
    type: String,
    enum: ['Selected', 'Rejected', 'Pending'],
    default: 'Pending',
  },
  tips: {
    type: String,
    default: '',
  },
  isApproved: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Experience', ExperienceSchema);
