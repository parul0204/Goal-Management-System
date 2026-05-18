const express = require('express');
const { getCorporateReport, exportReportData } = require('../controllers/reportController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware'); 

const router = express.Router();

// Shield all reporting routes behind authorization checks
router.use(protect);

// Analytical data route handles
router.get('/summary', authorizeRoles('manager', 'admin'), getCorporateReport);
router.get('/export', authorizeRoles('manager', 'admin'), exportReportData);

// CRITICAL LINE: If this export statement is missing, server.js crashes!
module.exports = router;