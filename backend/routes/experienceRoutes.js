const express = require('express');
const router = express.Router();
const {
  getExperiences, getExperienceById, submitExperience,
  getAllExperiencesAdmin, approveExperience, deleteExperience,
} = require('../controllers/experienceController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/admin/all', protect, adminOnly, getAllExperiencesAdmin);
router.patch('/:id/approve', protect, adminOnly, approveExperience);
router.delete('/:id', protect, adminOnly, deleteExperience);
router.get('/', getExperiences);
router.get('/:id', getExperienceById);
router.post('/', protect, submitExperience);

module.exports = router;
