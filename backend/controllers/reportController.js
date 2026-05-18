const Goal = require('../models/Goal');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog'); // Ensure this model exists or use your inline logger logic
const { exportToCSV } = require('../utils/csvExporter'); // Fixed name matching our utility file

/**
 * @desc    Fetch aggregated statistics for manager overview graphs
 * @route   GET /api/reports/summary
 */
const getCorporateReport = async (req, res, next) => {
  try {
    const managerId = req.user._id;
    // We can default to a standard period context if query parameters are used instead of dynamic route params
    const periodId = req.query.periodId || 'Q1-2026'; 

    const teamMembers = await User.find({ managerId }).select('_id name department email');
    const teamIds = teamMembers.map(m => m._id);

    const goalSheets = await Goal.find({ 
      employeeId: { $in: teamIds }, 
      periodId 
    }).populate('employeeId', 'name department email');

    const diagnostics = {
      totalTeamCount: teamMembers.length,
      approvedSheets: goalSheets.filter(s => s.status === 'Approved').length,
      pendingReview: goalSheets.filter(s => s.status === 'Pending Approval').length,
      draftOrOpen: teamMembers.length - goalSheets.filter(s => ['Approved', 'Pending Approval'].includes(s.status)).length,
      sheetsData: goalSheets
    };

    res.status(200).json({ success: true, data: diagnostics });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Export performance statistics into a clean CSV spreadsheet data dump
 * @route   GET /api/reports/export
 */
const exportReportData = async (req, res, next) => {
  try {
    const { periodId } = req.query;
    let query = {};
    if (periodId) query.periodId = periodId;

    // Managers can only extract data for their own direct reporting chain
    if (req.user.role === 'manager') {
      const subordinates = await User.find({ managerId: req.user._id }).select('_id');
      query.employeeId = { $in: subordinates.map(s => s._id) };
    }

    const sheets = await Goal.find(query).populate('employeeId', 'name email department');
    
    // Flatten data array to match our custom clean csvExporter utility architecture
    const normalizedData = [];
    sheets.forEach(sheet => {
      sheet.goals.forEach(g => {
        normalizedData.push({
          EmployeeName: sheet.employeeId?.name || 'N/A',
          Email: sheet.employeeId?.email || 'N/A',
          Department: sheet.employeeId?.department || 'N/A',
          Period: sheet.periodId,
          GoalTitle: g.title,
          Weightage: `${g.weightage}%`,
          Target: g.target || 'N/A',
          Status: sheet.status,
          Locked: sheet.isLocked ? 'TRUE' : 'FALSE'
        });
      });
    });

    const targetedHeaders = ['EmployeeName', 'Email', 'Department', 'Period', 'GoalTitle', 'Weightage', 'Target', 'Status', 'Locked'];
    const generatedCsvString = exportToCSV(normalizedData, targetedHeaders);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=Goal_Performance_Report_${periodId || 'All'}.csv`);

    // Safely logging analytics history data parameters
    try {
      await AuditLog.create({
        userId: req.user._id,
        action: 'DATA_EXPORT_CSV',
        details: `CSV Report generated for period parameter: ${periodId || 'All Records'}`
      });
    } catch (logErr) {
      console.warn('Audit tracker logging bypassed:', logErr.message);
    }

    return res.status(200).send(generatedCsvString);
  } catch (error) {
    next(error);
  }
};

// Exporting using the exact names requested by your reportRoutes.js file
module.exports = {
  getCorporateReport,
  exportReportData
};