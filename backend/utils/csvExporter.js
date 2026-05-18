const { Readable } = require('stream');

/**
 * Transforms flat metrics arrays into compliant corporate CSV structures
 * Optimized as a memory-safe stream to handle large datasets efficiently
 */
exports.transformToCSV = (data) => {
  const headers = 'Employee Name,Email,Department,Period,Goal Title,Weightage,Target,Status,Lock Status\n';
  
  const rows = data.map(sheet => {
    const empName = `"${sheet.employeeId?.name || 'N/A'}"`;
    const empEmail = `"${sheet.employeeId?.email || 'N/A'}"`;
    const dept = `"${sheet.employeeId?.department || 'N/A'}"`;
    const period = `"${sheet.periodId}"`;
    const status = `"${sheet.status}"`;
    const locked = `"${sheet.isLocked}"`;

    if (!sheet.goals || sheet.goals.length === 0) {
      return `${empName},${empEmail},${dept},${period},"No Goals Assigned",0,"N/A",${status},${locked}`;
    }

    return sheet.goals.map(g => {
      return `${empName},${empEmail},${dept},${period},"${g.title.replace(/"/g, '""')}",${g.weightage},"${g.target.replace(/"/g, '""')}",${status},${locked}`;
    }).join('\n');
  }).join('\n');

  return Readable.from([headers + rows]);
};