const MCQ = require('../models/MCQ');

// @desc    Get all MCQs with optional filters
// @route   GET /api/mcq
// @access  Private
exports.getMCQs = async (req, res, next) => {
  try {
    const { branch, company, difficulty, topic, page = 1, limit = 20 } = req.query;
    const filter = { isApproved: true };
    if (branch && branch !== 'All') filter.branch = branch;
    if (company && company !== 'All') filter.company = company;
    if (difficulty && difficulty !== 'All') filter.difficulty = difficulty;
    if (topic) filter.topic = { $regex: topic, $options: 'i' };

    const total = await MCQ.countDocuments(filter);
    const mcqs = await MCQ.find(filter)
      .select('-options.isCorrect') // hide correct answer
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: mcqs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single MCQ with answer
// @route   GET /api/mcq/:id
// @access  Private
exports.getMCQById = async (req, res, next) => {
  try {
    const mcq = await MCQ.findById(req.params.id);
    if (!mcq) return res.status(404).json({ success: false, message: 'MCQ not found' });
    res.status(200).json({ success: true, data: mcq });
  } catch (error) {
    next(error);
  }
};

// @desc    Get MCQs for a test session (no answers)
// @route   GET /api/mcq/test
// @access  Private
exports.getMCQsForTest = async (req, res, next) => {
  try {
    const { branch, company, difficulty, count = 20 } = req.query;
    const filter = { isApproved: true };
    if (branch && branch !== 'All') filter.branch = branch;
    if (company && company !== 'All') filter.company = company;
    if (difficulty && difficulty !== 'All') filter.difficulty = difficulty;

    const mcqs = await MCQ.aggregate([
      { $match: filter },
      { $sample: { size: Number(count) } },
      {
        $project: {
          question: 1,
          options: { text: 1 },
          difficulty: 1,
          branch: 1,
          company: 1,
          topic: 1,
        },
      },
    ]);

    res.status(200).json({ success: true, data: mcqs });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit MCQ answers and get score
// @route   POST /api/mcq/submit
// @access  Private
exports.submitMCQTest = async (req, res, next) => {
  try {
    const { answers } = req.body;
    // answers: [{ questionId, selectedOption }]
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ success: false, message: 'Answers array is required' });
    }

    const questionIds = answers.map((a) => a.questionId);
    const questions = await MCQ.find({ _id: { $in: questionIds } });

    const results = answers.map((answer) => {
      const question = questions.find((q) => q._id.toString() === answer.questionId);
      if (!question) return { questionId: answer.questionId, isCorrect: false, correctOption: -1 };
      const correctIndex = question.options.findIndex((o) => o.isCorrect);
      const isCorrect = answer.selectedOption === correctIndex;
      return {
        questionId: answer.questionId,
        selectedOption: answer.selectedOption,
        isCorrect,
        correctOption: correctIndex,
        explanation: question.explanation,
        question: question.question,
        options: question.options.map((o) => o.text),
      };
    });

    const score = results.filter((r) => r.isCorrect).length;
    res.status(200).json({
      success: true,
      score,
      total: results.length,
      percentage: Math.round((score / results.length) * 100),
      results,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create MCQ (Admin)
// @route   POST /api/mcq
// @access  Admin
exports.createMCQ = async (req, res, next) => {
  try {
    const mcq = await MCQ.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: mcq });
  } catch (error) {
    next(error);
  }
};

// @desc    Update MCQ (Admin)
// @route   PUT /api/mcq/:id
// @access  Admin
exports.updateMCQ = async (req, res, next) => {
  try {
    const mcq = await MCQ.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!mcq) return res.status(404).json({ success: false, message: 'MCQ not found' });
    res.status(200).json({ success: true, data: mcq });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete MCQ (Admin)
// @route   DELETE /api/mcq/:id
// @access  Admin
exports.deleteMCQ = async (req, res, next) => {
  try {
    const mcq = await MCQ.findByIdAndDelete(req.params.id);
    if (!mcq) return res.status(404).json({ success: false, message: 'MCQ not found' });
    res.status(200).json({ success: true, message: 'MCQ deleted successfully' });
  } catch (error) {
    next(error);
  }
};
