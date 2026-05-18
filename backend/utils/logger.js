const mongoose = require('mongoose');

// Fallback Inline Schema configuration to prevent circular dependencies
const auditSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, required: true }, // e.g., 'GOAL_DRAFT_SAVED', 'GOAL_SUBMITTED'
  details: { type: String },
  ipAddress: { type: String },
  userAgent: { type: String },
  timestamp: { type: Date, default: Date.now }
});

// Avoid model recompilation errors if it's already attached to the mongoose context
const AuditLog = mongoose.models.AuditLog || mongoose.model('AuditLog', auditSchema);

/**
 * Persists an enterprise audit log footprint securely into MongoDB
 */
const logTransaction = async (userId, action, details, req = null) => {
  try {
    const logEntry = new AuditLog({
      userId,
      action,
      details,
      ipAddress: req ? req.ip || req.headers['x-forwarded-for'] : 'System Internal',
      userAgent: req ? req.headers['user-agent'] : 'Runtime Engine'
    });
    
    await logEntry.save();
    console.log(`📝 [AUDIT LOG] Action: ${action} persisted for User: ${userId}`);
  } catch (error) {
    console.error('CRITICAL: Audit logging engine failed to persist footprint:', error.message);
  }
};

module.exports = {
  logTransaction
};