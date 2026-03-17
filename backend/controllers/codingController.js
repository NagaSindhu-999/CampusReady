const CodingProblem = require('../models/CodingProblem');

// @desc    Get all coding problems with filters
// @route   GET /api/coding
// @access  Private
exports.getCodingProblems = async (req, res, next) => {
  try {
    const { branch, company, difficulty, topic, page = 1, limit = 20 } = req.query;
    const filter = { isApproved: true };
    if (branch && branch !== 'All') filter.branch = branch;
    if (company && company !== 'All') filter.company = company;
    if (difficulty && difficulty !== 'All') filter.difficulty = difficulty;
    if (topic) filter.topic = { $regex: topic, $options: 'i' };

    const total = await CodingProblem.countDocuments(filter);
    const problems = await CodingProblem.find(filter)
      .select(req.user.role === 'admin' ? '' : '-testCases') // hide test cases from listing for non-admins
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: problems,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single coding problem with visible test cases
// @route   GET /api/coding/:id
// @access  Private
exports.getCodingProblemById = async (req, res, next) => {
  try {
    const problem = await CodingProblem.findById(req.params.id);
    if (!problem) return res.status(404).json({ success: false, message: 'Problem not found' });

    // Return visible test cases only to students
    const problemData = problem.toObject();
    if (req.user.role !== 'admin') {
      problemData.testCases = problem.testCases.filter((tc) => !tc.isHidden);
    }

    res.status(200).json({ success: true, data: problemData });
  } catch (error) {
    next(error);
  }
};

// @desc    Create coding problem (Admin)
// @route   POST /api/coding
// @access  Admin
exports.createCodingProblem = async (req, res, next) => {
  try {
    const problem = await CodingProblem.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: problem });
  } catch (error) {
    next(error);
  }
};

// @desc    Update coding problem (Admin)
// @route   PUT /api/coding/:id
// @access  Admin
exports.updateCodingProblem = async (req, res, next) => {
  try {
    const problem = await CodingProblem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!problem) return res.status(404).json({ success: false, message: 'Problem not found' });
    res.status(200).json({ success: true, data: problem });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete coding problem (Admin)
// @route   DELETE /api/coding/:id
// @access  Admin
exports.deleteCodingProblem = async (req, res, next) => {
  try {
    const problem = await CodingProblem.findByIdAndDelete(req.params.id);
    if (!problem) return res.status(404).json({ success: false, message: 'Problem not found' });
    res.status(200).json({ success: true, message: 'Problem deleted successfully' });
  } catch (error) {
    next(error);
  }
};
