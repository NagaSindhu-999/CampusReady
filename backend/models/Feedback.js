const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  authorName: {
    type: String,
    default: 'Anonymous',
  },
  type: {
    type: String,
    enum: ['platform', 'question_report'],
    default: 'platform',
  },
  // For platform feedback
  rating: {
    type: Number,
    min: 1,
    max: 5,
  },
  message: {
    type: String,
    required: [true, 'Feedback message is required'],
    trim: true,
  },
  // For question reports
  reportedQuestionId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  reportedQuestionType: {
    type: String,
    enum: ['mcq', 'coding'],
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'resolved'],
    default: 'pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Feedback', FeedbackSchema);
