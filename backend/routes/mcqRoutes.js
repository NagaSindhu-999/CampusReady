const express = require('express');
const router = express.Router();
const {
  getMCQs, getMCQById, getMCQsForTest, submitMCQTest, createMCQ, updateMCQ, deleteMCQ,
} = require('../controllers/mcqController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/test', protect, getMCQsForTest);
router.post('/submit', protect, submitMCQTest);
router.get('/', protect, getMCQs);
router.get('/:id', protect, getMCQById);
router.post('/', protect, adminOnly, createMCQ);
router.put('/:id', protect, adminOnly, updateMCQ);
router.delete('/:id', protect, adminOnly, deleteMCQ);

module.exports = router;
