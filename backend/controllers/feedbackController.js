const Feedback = require('../models/Feedback');

// @desc    Submit feedback
// @route   POST /api/feedback
// @access  Private
exports.submitFeedback = async (req, res, next) => {
  try {
    const body = { ...req.body };
    // Prevent Mongoose BSONError when reportedQuestionId is an empty string
    if (body.reportedQuestionId === '' || body.reportedQuestionId === undefined) {
      delete body.reportedQuestionId;
    }
    const feedback = await Feedback.create({
      ...body,
      author: req.user._id,
      authorName: req.user.name,
    });
    res.status(201).json({ success: true, message: 'Feedback submitted successfully', data: feedback });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all feedback (Admin)
// @route   GET /api/feedback
// @access  Admin
exports.getAllFeedback = async (req, res, next) => {
  try {
    const { type, status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (status) filter.status = status;

    const total = await Feedback.countDocuments(filter);
    const feedbacks = await Feedback.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({ success: true, total, data: feedbacks });
  } catch (error) {
    next(error);
  }
};

// @desc    Update feedback status (Admin)
// @route   PATCH /api/feedback/:id/status
// @access  Admin
exports.updateFeedbackStatus = async (req, res, next) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!feedback) return res.status(404).json({ success: false, message: 'Feedback not found' });
    res.status(200).json({ success: true, data: feedback });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete feedback (Admin)
// @route   DELETE /api/feedback/:id
// @access  Admin
exports.deleteFeedback = async (req, res, next) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Feedback deleted' });
  } catch (error) {
    next(error);
  }
};
