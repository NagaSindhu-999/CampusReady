const express = require('express');
const router = express.Router();
const { getAdminStats, getCategories, createCategory, deleteCategory, getUsers } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly);
router.get('/stats', getAdminStats);
router.get('/categories', getCategories);
router.post('/categories', createCategory);
router.delete('/categories/:id', deleteCategory);
router.get('/users', getUsers);

module.exports = router;
