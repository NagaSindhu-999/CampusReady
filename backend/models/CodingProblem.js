const mongoose = require('mongoose');

const TestCaseSchema = new mongoose.Schema({
  input: { type: String, default: '' },
  expectedOutput: { type: String, required: true },
  isHidden: { type: Boolean, default: false },
});

const CodingProblemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Problem description is required'],
  },
  inputFormat: {
    type: String,
    default: '',
  },
  outputFormat: {
    type: String,
    default: '',
  },
  constraints: {
    type: String,
    default: '',
  },
  sampleInput: {
    type: String,
    default: '',
  },
  sampleOutput: {
    type: String,
    default: '',
  },
  testCases: {
    type: [TestCaseSchema],
    default: [],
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
  },
  starterCodeJs: {
    type: String,
    default: '// Write your JavaScript solution here\n',
  },
  starterCodePy: {
    type: String,
    default: '# Write your Python solution here\n',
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

module.exports = mongoose.model('CodingProblem', CodingProblemSchema);
