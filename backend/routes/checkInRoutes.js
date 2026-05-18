const express = require('express');
// Destructure the clean variable exported from the controller file
const { processCheckIn } = require('../controllers/checkInController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Line 10: Make sure processCheckIn is passed precisely as the third parameter
router.post('/create', authorizeRoles('employee', 'admin'), processCheckIn);

module.exports = router;