const mongoose = require('mongoose');

const MCQAttemptSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'MCQ' },
  selectedOption: { type: Number, default: -1 },
  isCorrect: { type: Boolean, default: false },
});

const MCQSessionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filter: {
    branch: { type: String, default: 'General' },
    company: { type: String, default: 'General' },
    difficulty: { type: String, default: 'All' },
  },
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'MCQ' }],
  attempts: [MCQAttemptSchema],
  score: { type: Number, default: 0 },
  totalQuestions: { type: Number, default: 0 },
  isCompleted: { type: Boolean, default: false },
  timeTaken: { type: Number, default: 0 }, // seconds
  createdAt: { type: Date, default: Date.now },
  completedAt: { type: Date },
});

const CodingAttemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  problem: { type: mongoose.Schema.Types.ObjectId, ref: 'CodingProblem', required: true },
  language: { type: String, enum: ['javascript', 'python'], default: 'javascript' },
  code: { type: String, default: '' },
  passed: { type: Boolean, default: false },
  lastAttemptAt: { type: Date, default: Date.now },
});

const UserProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  mcqSessions: [MCQSessionSchema],
  codingAttempts: [CodingAttemptSchema],
  totalMCQAttempted: { type: Number, default: 0 },
  totalMCQCorrect: { type: Number, default: 0 },
  totalCodingSolved: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('UserProgress', UserProgressSchema);
