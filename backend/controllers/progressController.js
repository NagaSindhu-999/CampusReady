const UserProgress = require('../models/UserProgress');
const MCQ = require('../models/MCQ');
const CodingProblem = require('../models/CodingProblem');
const Category = require('../models/Category');

const DEFAULT_BRANCHES = ['CSE/IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

const normalizeList = (values = []) => {
  const seen = new Set();
  const normalized = [];

  values.forEach((value) => {
    if (typeof value !== 'string') return;
    const trimmed = value.trim();
    if (!trimmed) return;

    const key = trimmed.toLowerCase();
    if (key === 'general' || seen.has(key)) return;

    seen.add(key);
    normalized.push(trimmed);
  });

  return normalized.sort((a, b) => a.localeCompare(b));
};

const getAvailableCatalog = async () => {
  const [branchCategories, companyCategories] = await Promise.all([
    Category.find({ type: 'branch' }).select('name -_id').sort({ name: 1 }),
    Category.find({ type: 'company' }).select('name -_id').sort({ name: 1 }),
  ]);

  let availableBranches = normalizeList(branchCategories.map((cat) => cat.name));
  let availableCompanies = normalizeList(companyCategories.map((cat) => cat.name));

  if (!availableBranches.length) {
    const mcqBranches = await MCQ.distinct('branch', {
      isApproved: true,
      branch: { $nin: ['General', '', null] },
    });
    availableBranches = normalizeList(mcqBranches);
  }

  if (!availableCompanies.length) {
    const [mcqCompanies, codingCompanies] = await Promise.all([
      MCQ.distinct('company', { isApproved: true, company: { $nin: ['General', '', null] } }),
      CodingProblem.distinct('company', { isApproved: true, company: { $nin: ['General', '', null] } }),
    ]);
    availableCompanies = normalizeList([...mcqCompanies, ...codingCompanies]);
  }

  if (!availableBranches.length) {
    availableBranches = [...DEFAULT_BRANCHES];
  }

  return { availableBranches, availableCompanies };
};

// @desc    Get user dashboard data
// @route   GET /api/progress/dashboard
// @access  Private
exports.getDashboard = async (req, res, next) => {
  try {
    let progress = await UserProgress.findOne({ user: req.user._id })
      .populate({
        path: 'mcqSessions',
        options: { sort: { createdAt: -1 }, perDocumentLimit: 5 },
      });

    if (!progress) {
      progress = await UserProgress.create({ user: req.user._id });
    }

    const [totalMCQs, totalCoding, catalog] = await Promise.all([
      MCQ.countDocuments({ isApproved: true }),
      CodingProblem.countDocuments({ isApproved: true }),
      getAvailableCatalog(),
    ]);

    const { availableBranches, availableCompanies } = catalog;
    const totalCompaniesAvailable = availableCompanies.length;

    // Get recent sessions (last 5)
    const recentSessions = progress.mcqSessions.slice(-5).reverse();
    const recentCoding = progress.codingAttempts.slice(-5).reverse();

    // Branch-wise MCQ stats
    const branchStats = await Promise.all(
      availableBranches.map(async (branch) => {
        const total = await MCQ.countDocuments({ branch, isApproved: true });
        const attempted = progress.mcqSessions.filter(
          (s) => s.filter.branch === branch && s.isCompleted
        ).length;
        return { branch, total, attempted };
      })
    );

    res.status(200).json({
      success: true,
      data: {
        totalMCQAttempted: progress.totalMCQAttempted,
        totalMCQCorrect: progress.totalMCQCorrect,
        totalCodingSolved: progress.totalCodingSolved,
        totalMCQsAvailable: totalMCQs,
        totalCodingAvailable: totalCoding,
        totalCompaniesAvailable,
        totalBranchesAvailable: availableBranches.length,
        availableBranches,
        availableCompanies,
        recentSessions,
        recentCoding,
        branchStats,
        accuracy:
          progress.totalMCQAttempted > 0
            ? Math.round((progress.totalMCQCorrect / progress.totalMCQAttempted) * 100)
            : 0,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get available branch/company catalog for filters
// @route   GET /api/progress/catalog
// @access  Private
exports.getCatalog = async (req, res, next) => {
  try {
    const { availableBranches, availableCompanies } = await getAvailableCatalog();
    res.status(200).json({
      success: true,
      data: {
        branches: availableBranches,
        companies: availableCompanies,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Save MCQ session result to progress
// @route   POST /api/progress/mcq-session
// @access  Private
exports.saveMCQSession = async (req, res, next) => {
  try {
    const { filter, questions, attempts, score, timeTaken } = req.body;
    let progress = await UserProgress.findOne({ user: req.user._id });
    if (!progress) {
      progress = await UserProgress.create({ user: req.user._id });
    }

    const correctCount = attempts.filter((a) => a.isCorrect).length;
    progress.mcqSessions.push({
      user: req.user._id,
      filter,
      questions,
      attempts,
      score,
      totalQuestions: questions.length,
      isCompleted: true,
      timeTaken,
      completedAt: new Date(),
    });

    progress.totalMCQAttempted += questions.length;
    progress.totalMCQCorrect += correctCount;
    progress.updatedAt = new Date();
    await progress.save();

    res.status(200).json({ success: true, message: 'Session saved' });
  } catch (error) {
    next(error);
  }
};

// @desc    Save coding attempt to progress
// @route   POST /api/progress/coding-attempt
// @access  Private
exports.saveCodingAttempt = async (req, res, next) => {
  try {
    const { problemId, language, code, passed } = req.body;
    let progress = await UserProgress.findOne({ user: req.user._id });
    if (!progress) {
      progress = await UserProgress.create({ user: req.user._id });
    }

    const existingIdx = progress.codingAttempts.findIndex(
      (a) => a.problem.toString() === problemId
    );

    if (existingIdx >= 0) {
      const old = progress.codingAttempts[existingIdx];
      const wasPassed = old.passed;
      progress.codingAttempts[existingIdx] = {
        user: req.user._id,
        problem: problemId,
        language,
        code,
        passed,
        lastAttemptAt: new Date(),
      };
      if (!wasPassed && passed) {
        progress.totalCodingSolved += 1;
      }
    } else {
      progress.codingAttempts.push({
        user: req.user._id,
        problem: problemId,
        language,
        code,
        passed,
        lastAttemptAt: new Date(),
      });
      if (passed) progress.totalCodingSolved += 1;
    }

    progress.updatedAt = new Date();
    await progress.save();
    res.status(200).json({ success: true, message: 'Attempt saved' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's saved code for a problem
// @route   GET /api/progress/coding-attempt/:problemId
// @access  Private
exports.getSavedCode = async (req, res, next) => {
  try {
    const progress = await UserProgress.findOne({ user: req.user._id });
    if (!progress) return res.status(200).json({ success: true, data: null });

    const attempt = progress.codingAttempts.find(
      (a) => a.problem.toString() === req.params.problemId
    );
    res.status(200).json({ success: true, data: attempt || null });
  } catch (error) {
    next(error);
  }
};
