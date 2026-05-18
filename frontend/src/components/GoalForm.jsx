import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutGrid,
  AlertCircle,
  Save,
  Send
} from 'lucide-react';

const GoalForm = ({
  existingGoals = [],
  onSaveDraft,
  onSubmit,
  submitting
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    thrustArea: '',
    uomType: 'Numeric',
    target: '',
    weightage: '',
    deadline: ''
  });

  const [error, setError] = useState('');

  // Current Total Weightage
  const currentWeightSum = existingGoals.reduce(
    (sum, goal) =>
      sum + (Number(goal.weightage) || 0),
    0
  );

  // Validation + Submit Handler
  const validateAndHandle = (e, type) => {
    e.preventDefault();

    setError('');

    // Empty Field Validation
    if (
      !formData.title ||
      !formData.description ||
      !formData.thrustArea ||
      !formData.target ||
      !formData.weightage ||
      !formData.deadline
    ) {
      setError(
        'Please complete all mandatory objective fields.'
      );
      return;
    }

    // Max Goal Limit
    if (existingGoals.length >= 8) {
      setError(
        'Maximum limit reached: Only 8 goals are allowed per employee.'
      );
      return;
    }

    // Duplicate Goal Validation
    const isDuplicate = existingGoals.some(
      (goal) =>
        goal.title.toLowerCase().trim() ===
        formData.title.toLowerCase().trim()
    );

    if (isDuplicate) {
      setError(
        'Duplicate objective detected. Goal title already exists.'
      );
      return;
    }

    const inputWeight = Number(formData.weightage);

    // Invalid Weight
    if (inputWeight <= 0) {
      setError(
        'Weightage must be greater than 0.'
      );
      return;
    }

    // Weight > 100
    if (inputWeight > 100) {
      setError(
        'Single goal weightage cannot exceed 100%.'
      );
      return;
    }

    // Minimum Weight Rule
    if (inputWeight < 10) {
      setError(
        'Minimum weightage required per goal is 10%.'
      );
      return;
    }

    const finalWeight =
      currentWeightSum + inputWeight;

    // Total Weight Exceeded
    if (finalWeight > 100) {
      setError(
        `Total weightage exceeded. Current allocation becomes ${finalWeight}%. Maximum allowed is 100%.`
      );
      return;
    }

    // Final Submit Rule
    if (
      type === 'submit' &&
      finalWeight !== 100
    ) {
      setError(
        `Submission blocked. Total goal weightage must equal exactly 100%. Current total is ${finalWeight}%.`
      );
      return;
    }

    // Draft Save
    if (type === 'draft') {
      onSaveDraft({
        ...formData,
        weightage: inputWeight,
        status: 'Draft'
      });
    }

    // Final Submit
    if (type === 'submit') {
      onSubmit({
        ...formData,
        weightage: inputWeight,
        status: 'Pending Approval'
      });
    }

    // Reset Form
    setFormData({
      title: '',
      description: '',
      thrustArea: '',
      uomType: 'Numeric',
      target: '',
      weightage: '',
      deadline: ''
    });

    setError('');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      
      {/* Header */}
      <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <LayoutGrid size={16} />
          </div>

          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-wider">
              Configure Target Objective
            </h3>

            <p className="text-[10px] text-slate-400">
              Allocated Weightage:
              {' '}
              {currentWeightSum}% / 100%
            </p>
          </div>
        </div>
      </div>

      <form className="p-5 space-y-5">

        {/* Validation Rules */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 text-[11px] text-slate-700">
          <p className="font-bold text-indigo-700 mb-1 uppercase tracking-wider">
            Goal Validation Rules
          </p>

          <ul className="list-disc pl-4 space-y-1">
            <li>Maximum 8 goals allowed</li>
            <li>Minimum weightage per goal: 10%</li>
            <li>Total weightage must equal 100%</li>
            <li>Duplicate goals are restricted</li>
          </ul>
        </div>

        {/* Title + Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Goal Objective Title
            </label>

            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  title: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Increase sales performance"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Thrust Area
            </label>

            <input
              type="text"
              value={formData.thrustArea}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  thrustArea: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Sales"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Description
          </label>

          <textarea
            rows="3"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value
              })
            }
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Describe the objective..."
          />
        </div>

        {/* Goal Fields */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {/* UOM */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              UOM Type
            </label>

            <select
              value={formData.uomType}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  uomType: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>Numeric</option>
              <option>Percentage</option>
              <option>Timeline</option>
              <option>Zero-Based</option>
            </select>
          </div>

          {/* Target */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Target
            </label>

            <input
              type="text"
              value={formData.target}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  target: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="90%"
            />
          </div>

          {/* Weight */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Weightage %
            </label>

            <input
              type="number"
              value={formData.weightage}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  weightage: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="20"
            />
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Deadline
            </label>

            <input
              type="date"
              value={formData.deadline}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  deadline: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0
              }}
              animate={{
                opacity: 1,
                height: 'auto'
              }}
              exit={{
                opacity: 0,
                height: 0
              }}
              className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center gap-2 text-red-700 text-xs"
            >
              <AlertCircle size={14} />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">

          <button
            type="button"
            disabled={submitting}
            onClick={(e) =>
              validateAndHandle(e, 'draft')
            }
            className="flex items-center gap-2 px-5 py-3 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-all"
          >
            <Save size={14} />
            Save Draft
          </button>

          <button
            type="button"
            disabled={submitting}
            onClick={(e) =>
              validateAndHandle(e, 'submit')
            }
            className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
          >
            <Send size={14} />
            Submit Goal
          </button>
        </div>
      </form>
    </div>
  );
};

export default GoalForm;