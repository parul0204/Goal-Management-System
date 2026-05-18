const express = require('express');
const { 
  getMySheet,
  createGoal,
  deleteGoal,
  saveGoals,
  submitGoals,
  reviewGoals // FIXED: Ensure this is explicitly destructured here!
} = require('../controllers/goalController');

const { protect, authorizeRoles } = require('../middleware/authMiddleware'); 

const router = express.Router();

// Apply global authentication shield across all goal transactions
router.use(protect);

// 1. Core Goal Lifecycle Routes
router.get('/my-sheet/:periodId', getMySheet);
router.post('/save', authorizeRoles('employee', 'admin'), saveGoals);
router.post('/submit', authorizeRoles('employee', 'admin'), submitGoals);
router.post('/', authorizeRoles('employee', 'admin'), createGoal);
router.delete('/:sheetId/goal/:goalId', authorizeRoles('employee', 'admin'), deleteGoal);

// 2. Manager Review Routing Interface
router.put('/review/:id', authorizeRoles('manager', 'admin'), reviewGoals);

module.exports = router;