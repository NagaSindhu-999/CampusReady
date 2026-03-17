const express = require('express');
const router = express.Router();
const {
  getCodingProblems, getCodingProblemById, createCodingProblem, updateCodingProblem, deleteCodingProblem,
} = require('../controllers/codingController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', protect, getCodingProblems);
router.get('/:id', protect, getCodingProblemById);
router.post('/', protect, adminOnly, createCodingProblem);
router.put('/:id', protect, adminOnly, updateCodingProblem);
router.delete('/:id', protect, adminOnly, deleteCodingProblem);

module.exports = router;
