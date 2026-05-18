import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Edit2, Trash2 } from 'lucide-react';

const GoalsTable = ({ goals = [], onEdit, onDelete }) => {
  const getBadgeStyle = (status) => {
    switch(status) {
      case 'Approved': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Pending Approval': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Draft': return 'bg-slate-50 text-slate-600 border-slate-200';
      default: return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md border border-slate-200/70 rounded-2xl shadow-sm overflow-hidden flex flex-col w-full">
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-5 py-3 sticky top-0 bg-slate-50 z-10">Objective Metric Target</th>
              <th className="px-5 py-3 sticky top-0 bg-slate-50 z-10 text-center">UOM</th>
              <th className="px-5 py-3 sticky top-0 bg-slate-50 z-10 text-center">Weight</th>
              <th className="px-5 py-3 sticky top-0 bg-slate-50 z-10">Target Benchmark</th>
              <th className="px-5 py-3 sticky top-0 bg-slate-50 z-10">Progress Execution</th>
              <th className="px-5 py-3 sticky top-0 bg-slate-50 z-10 text-center">Status</th>
              <th className="px-5 py-3 sticky top-0 bg-slate-50 z-10 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
            {goals.length > 0 ? (
              goals.map((goal, idx) => (
                // OPTIMIZATION: Converted <tr> to motion.tr for cascaded animation entrance frames
                <motion.tr 
                  key={goal._id || idx}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.3) }}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-5 py-3.5 max-w-xs">
                    <span className="text-[9px] bg-slate-100 font-mono font-bold text-slate-500 rounded px-1.5 py-0.5 mr-2 uppercase tracking-wide">
                      {goal.periodId || 'Q1-2026'}
                    </span>
                    <span className="font-bold text-slate-900">{goal.title}</span>
                    <p className="text-[10px] text-slate-400 mt-1 truncate">{goal.description}</p>
                  </td>
                  <td className="px-5 py-3.5 text-center font-medium text-slate-500">{goal.uomType}</td>
                  <td className="px-5 py-3.5 text-center font-mono font-bold text-indigo-600 bg-indigo-50/10">{goal.weightage}%</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">
                    <div>{goal.target}</div>
                    <span className="text-[9px] text-slate-400 font-medium">{goal.deadline}</span>
                  </td>
                  <td className="px-5 py-3.5 min-w-[140px]">
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-500 mb-1">
                      <span>Velocity</span>
                      <span>{goal.progress || 0}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(goal.progress || 0, 100)}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className={`h-full bg-gradient-to-r ${(goal.progress || 0) >= 100 ? 'from-emerald-400 to-teal-500' : 'from-indigo-500 to-blue-500'}`}
                      />
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider border ${getBadgeStyle(goal.status)}`}>
                      {goal.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex gap-1">
                      {goal.status === 'Approved' ? (
                        <div className="p-1.5 text-slate-300" title="Locked by Management">
                          <Lock size={13} className="text-slate-400" />
                        </div>
                      ) : (
                        <>
                          <button onClick={() => onEdit(goal)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                            <Edit2 size={13} />
                          </button>
                          <button onClick={() => onDelete(goal._id || idx)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                            <Trash2 size={13} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-5 py-10 text-center text-slate-400 font-medium">
                  No structural objective metrics found in local database pipeline logs.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GoalsTable;