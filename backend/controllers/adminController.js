const Category = require('../models/Category');
const User = require('../models/User');
const MCQ = require('../models/MCQ');
const CodingProblem = require('../models/CodingProblem');
const Experience = require('../models/Experience');
const Feedback = require('../models/Feedback');

// @desc    Get admin statistics
// @route   GET /api/admin/stats
// @access  Admin
exports.getAdminStats = async (req, res, next) => {
  try {
    const [users, mcqs, coding, experiences, pendingExp, feedback] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      MCQ.countDocuments(),
      CodingProblem.countDocuments(),
      Experience.countDocuments({ isApproved: true }),
      Experience.countDocuments({ isApproved: false }),
      Feedback.countDocuments({ status: 'pending' }),
    ]);

    res.status(200).json({
      success: true,
      data: { users, mcqs, coding, experiences, pendingExp, pendingFeedback: feedback },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all categories
// @route   GET /api/admin/categories
// @access  Admin
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ type: 1, name: 1 });
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};

// @desc    Create category
// @route   POST /api/admin/categories
// @access  Admin
exports.createCategory = async (req, res, next) => {
  try {
    const cat = await Category.create(req.body);
    res.status(201).json({ success: true, data: cat });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete category
// @route   DELETE /api/admin/categories/:id
// @access  Admin
exports.deleteCategory = async (req, res, next) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Category deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users (Admin)
// @route   GET /api/admin/users
// @access  Admin
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'student' }).select('-password').sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};
