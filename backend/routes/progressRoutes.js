const express = require('express');
const router = express.Router();
const { getDashboard, getCatalog, saveMCQSession, saveCodingAttempt, getSavedCode } = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

router.get('/dashboard', protect, getDashboard);
router.get('/catalog', protect, getCatalog);
router.post('/mcq-session', protect, saveMCQSession);
router.post('/coding-attempt', protect, saveCodingAttempt);
router.get('/coding-attempt/:problemId', protect, getSavedCode);

module.exports = router;
