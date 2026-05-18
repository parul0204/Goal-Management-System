import React from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle, Clock, Percent, Calendar, PieChart } from 'lucide-react';

const KPIDashboard = ({ metrics }) => {
  const cardData = [
    {
      title: 'Total Objectives',
      value: metrics?.totalGoals || 0,
      trend: '+2 from last cycle',
      trendType: 'neutral',
      icon: Target,
      gradient: 'from-indigo-500 to-blue-600',
      bgGlow: 'bg-indigo-50/40 text-indigo-600 border-indigo-100'
    },
    {
      title: 'Approved Goals',
      value: metrics?.approvedGoals || 0,
      trend: `${metrics?.approvalRate || 0}% authorized`,
      trendType: 'success',
      icon: CheckCircle,
      gradient: 'from-emerald-500 to-teal-600',
      bgGlow: 'bg-emerald-50/40 text-emerald-600 border-emerald-100'
    },
    {
      title: 'Pending Reviews',
      value: metrics?.pendingGoals || 0,
      trend: 'Awaiting management sign-off',
      trendType: 'warning',
      icon: Clock,
      gradient: 'from-amber-500 to-orange-600',
      bgGlow: 'bg-amber-50/40 text-amber-600 border-amber-100'
    },
    {
      title: 'Goal Completion Rate',
      value: `${metrics?.completionPercentage || 0}%`,
      trend: 'Weighted progress velocity',
      trendType: 'success',
      icon: Percent,
      gradient: 'from-violet-500 to-purple-600',
      bgGlow: 'bg-violet-50/40 text-violet-600 border-violet-100'
    },
    {
      title: 'Active Period Context',
      value: metrics?.activeQuarter || 'Q1-2026',
      trend: 'Ends in 42 days',
      trendType: 'neutral',
      icon: Calendar,
      gradient: 'from-slate-700 to-slate-900',
      bgGlow: 'bg-slate-100 text-slate-700 border-slate-200'
    },
    {
      title: 'Weightage Distribution',
      value: `${metrics?.totalWeightageAllocated || 0}/100`,
      trend: metrics?.totalWeightageAllocated === 100 ? 'Fully allocated' : 'Incomplete allocation',
      trendType: metrics?.totalWeightageAllocated === 100 ? 'success' : 'warning',
      icon: PieChart,
      gradient: 'from-cyan-500 to-blue-500',
      bgGlow: 'bg-cyan-50/40 text-cyan-600 border-cyan-100'
    }
  ];

  return (
    // OPTIMIZATION: Refined responsive breakpoint ladder grid matching premium enterprise viewports
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8 w-full">
      {cardData.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            whileHover={{ y: -4, transition: { duration: 0.15 } }}
            className="bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/70 p-4 shadow-sm hover:shadow-md transition-all relative overflow-hidden group flex flex-col justify-between min-w-0 w-full"
          >
            <div className={`absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r ${card.gradient}`} />
            
            <div className="flex items-center justify-between mb-2 gap-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block truncate flex-1">
                {card.title}
              </span>
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center border flex-shrink-0 ${card.bgGlow}`}>
                <Icon size={14} />
              </div>
            </div>

            <div className="mt-2">
              <h3 className="text-xl font-black text-slate-800 tracking-tight leading-none truncate">
                {card.value}
              </h3>
              <p className={`text-[9px] font-semibold mt-1.5 truncate ${
                card.trendType === 'success' ? 'text-emerald-600' :
                card.trendType === 'warning' ? 'text-amber-600' : 'text-slate-400'
              }`}>
                {card.trend}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default KPIDashboard;