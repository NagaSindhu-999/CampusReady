const Experience = require('../models/Experience');

// @desc    Get all approved experiences with filters
// @route   GET /api/experiences
// @access  Public
exports.getExperiences = async (req, res, next) => {
  try {
    const { company, branch, verdict, page = 1, limit = 10 } = req.query;
    const filter = { isApproved: true };
    if (company) filter.company = { $regex: company, $options: 'i' };
    if (branch && branch !== 'All') filter.branch = branch;
    if (verdict) filter.verdict = verdict;

    const total = await Experience.countDocuments(filter);
    const experiences = await Experience.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: experiences,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single experience
// @route   GET /api/experiences/:id
// @access  Public
exports.getExperienceById = async (req, res, next) => {
  try {
    const exp = await Experience.findOne({ _id: req.params.id, isApproved: true });
    if (!exp) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.status(200).json({ success: true, data: exp });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit new experience
// @route   POST /api/experiences
// @access  Private
exports.submitExperience = async (req, res, next) => {
  try {
    const exp = await Experience.create({
      ...req.body,
      author: req.user._id,
      authorName: req.user.name,
      isApproved: false,
    });
    res.status(201).json({
      success: true,
      message: 'Experience submitted successfully. It will be visible after admin approval.',
      data: exp,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all experiences (Admin - including unapproved)
// @route   GET /api/experiences/admin/all
// @access  Admin
exports.getAllExperiencesAdmin = async (req, res, next) => {
  try {
    const { approved, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (approved !== undefined) filter.isApproved = approved === 'true';

    const total = await Experience.countDocuments(filter);
    const experiences = await Experience.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({ success: true, total, data: experiences });
  } catch (error) {
    next(error);
  }
};

// @desc    Approve or reject experience (Admin)
// @route   PATCH /api/experiences/:id/approve
// @access  Admin
exports.approveExperience = async (req, res, next) => {
  try {
    const { isApproved } = req.body;
    const exp = await Experience.findByIdAndUpdate(
      req.params.id,
      { isApproved },
      { new: true }
    );
    if (!exp) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.status(200).json({ success: true, data: exp });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete experience (Admin)
// @route   DELETE /api/experiences/:id
// @access  Admin
exports.deleteExperience = async (req, res, next) => {
  try {
    const exp = await Experience.findByIdAndDelete(req.params.id);
    if (!exp) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.status(200).json({ success: true, message: 'Experience deleted' });
  } catch (error) {
    next(error);
  }
};
