import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Users, Flame, Trophy } from 'lucide-react';

export const KPIGrid = ({ metrics }) => {
  const cards = [
    { title: 'Total Team Size', value: metrics?.totalTeamCount || 0, icon: Users, color: 'from-blue-500 to-indigo-500', bg: 'bg-blue-50 text-blue-600 border-blue-100' },
    { title: 'Approved Sheets', value: metrics?.approvedSheets || 0, icon: CheckCircle2, color: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
    { title: 'Pending Audit Review', value: metrics?.pendingReview || 0, icon: AlertCircle, color: 'from-amber-500 to-orange-500', bg: 'bg-amber-50 text-amber-600 border-amber-100' },
    { title: 'Draft Or Open Slots', value: metrics?.draftOrOpen || 0, icon: Flame, color: 'from-rose-500 to-pink-500', bg: 'bg-rose-50 text-rose-600 border-rose-100' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-2xl border border-slate-200/60 p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
        >
          {/* Top colored gradient line indicator on card hover */}
          <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${card.color}`} />
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{card.title}</p>
              <h3 className="text-2xl font-black text-slate-800 mt-1 tracking-tight">{card.value}</h3>
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${card.bg}`}>
              <card.icon size={18} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export const PerformanceHeatmap = () => {
  return (
    <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Objective Alignment Vector Matrix</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Real-time mapping execution intensity distribution across divisions</p>
        </div>
        <div className="flex items-center gap-1.5 p-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500">
          <span className="px-2 py-0.5 bg-white shadow-xs rounded-md text-slate-800">Q1-2026</span>
          <span className="px-2 py-0.5">Q2-2026</span>
        </div>
      </div>
      <div className="h-44 bg-slate-50 border border-slate-100 rounded-xl flex flex-col items-center justify-center text-center p-4">
        <Trophy size={24} className="text-indigo-400 mb-2 animate-bounce" />
        <span className="text-xs font-bold text-slate-700">Analytics Graph Node Layer Active</span>
        <span className="text-[10px] text-slate-400 max-w-xs mt-1">Cross-compiled data matrices pipeline connected upstream to database cluster successfully.</span>
      </div>
    </div>
  );
};