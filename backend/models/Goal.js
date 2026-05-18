const mongoose = require('mongoose');

const checkInSchema = new mongoose.Schema({
  quarter: { type: String, enum: ['Q1', 'Q2', 'Q3', 'Q4'], required: true },
  currentProgress: { type: String, required: true },
  achievementScore: { type: Number, default: 0, min: 0, max: 100 },
  employeeComments: { type: String, trim: true },
  managerComments: { type: String, default: '', trim: true },
  status: { type: String, enum: ['saved', 'submitted', 'reviewed'], default: 'saved' }
}, { timestamps: true });

const singleGoalSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  thrustArea: { type: String, required: true },
  uomType: { type: String, required: true },
  target: { type: String, required: true },
  weightage: { type: Number, required: true, min: 10, max: 100 },
  achievementScore: { type: Number, default: 0, min: 0, max: 100 },
  checkIns: [checkInSchema]
});

const goalSheetSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  periodId: { type: String, required: true, index: true }, // e.g., "FY2026"
  goals: [singleGoalSchema],
  totalWeightage: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['Draft', 'Pending Approval', 'Approved', 'Rejected'], 
    default: 'Draft' 
  },
  isLocked: { type: Boolean, default: false },
  managerComments: { type: String, default: '' }
}, { timestamps: true });

// Ensures an employee cannot accidentally create duplicate goal sheets for the same period
goalSheetSchema.index({ employeeId: 1, periodId: 1 }, { unique: true });

module.exports = mongoose.model('Goal', goalSheetSchema);