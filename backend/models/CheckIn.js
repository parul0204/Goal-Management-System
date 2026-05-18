const mongoose = require('mongoose');

const CheckInSchema = new mongoose.Schema({
  goalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Goal', required: true },
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plannedTarget: { type: String, required: true },
  actualAchievement: { type: String, required: true },
  progress: { type: Number, default: 0, min: 0, max: 100 },
  status: { type: String, enum: ['Not Started', 'On Track', 'Completed'], default: 'Not Started' },
  managerComment: { type: String, default: '' },
  quarter: { type: String, required: true, default: 'Q1' }
}, { timestamps: true });

module.exports = mongoose.model('CheckIn', CheckInSchema);