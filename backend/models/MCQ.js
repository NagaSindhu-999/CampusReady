const mongoose = require('mongoose');

const OptionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  isCorrect: { type: Boolean, default: false },
});

const MCQSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true,
  },
  options: {
    type: [OptionSchema],
    validate: {
      validator: (v) => v.length >= 2 && v.length <= 6,
      message: 'MCQ must have between 2 and 6 options',
    },
  },
  explanation: {
    type: String,
    default: '',
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium',
  },
  branch: {
    type: String,
    enum: ['CSE/IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'General'],
    default: 'General',
  },
  company: {
    type: String,
    default: 'General',
    trim: true,
  },
  topic: {
    type: String,
    default: '',
    trim: true,
  },
  isApproved: {
    type: Boolean,
    default: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('MCQ', MCQSchema);
