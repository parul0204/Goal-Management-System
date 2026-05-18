const CheckIn = require('../models/CheckIn');
const Goal = require('../models/Goal');

// 1. Core function declaration assigned to a variable
const processCheckIn = async (req, res, next) => {
  try {
    const { goalId, actualAchievement, status, quarter } = req.body;
    const goal = await Goal.findById(goalId);
    if (!goal) {
      res.status(404);
      throw new Error('Target metrics configuration profile missing.');
    }

    const targetVal = parseFloat(goal.target) || 0;
    const achieveVal = parseFloat(actualAchievement) || 0;
    let computedProgress = 0;

    if (goal.uomType === 'Percentage' || goal.uomType === 'Numeric') {
      computedProgress = targetVal > 0 ? (achieveVal / targetVal) * 100 : 0;
    } else if (goal.uomType === 'Timeline') {
      computedProgress = achieveVal > 0 ? (targetVal / achieveVal) * 100 : 0;
    } else if (goal.uomType === 'Zero-Based') {
      computedProgress = achieveVal === 0 ? 100 : 0;
    }

    computedProgress = Math.max(0, Math.min(Math.round(computedProgress), 100));

    const checkInRecord = await CheckIn.findOneAndUpdate(
      { goalId, employeeId: req.user._id, quarter },
      { plannedTarget: goal.target, actualAchievement, progress: computedProgress, status },
      { upsert: true, new: true }
    );

    goal.progress = computedProgress;
    await goal.save();

    res.status(200).json({ success: true, data: checkInRecord });
  } catch (err) {
    next(err);
  }
};

// 2. Clear, unified export block
module.exports = {
  processCheckIn
};