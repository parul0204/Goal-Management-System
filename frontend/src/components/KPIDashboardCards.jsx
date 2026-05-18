import React from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, Clock, BarChart3 } from 'lucide-react';

const KPIDashboardCards = ({ metrics }) => {
  const cardConfigs = [
    {
      title: 'Total Objectives',
      value: metrics?.totalGoals || 0,
      subtext: 'Assigned this cycle',
      icon: Target,
      gradient: 'from-indigo-500 to-blue-600',
      shadow: 'shadow-indigo-500/10',
    },
    {
      title: 'Completed Goals',
      value: metrics?.completedGoals || 0,
      subtext: `${metrics?.completionRate || 0}% Total Success`,
      icon: CheckCircle2,
      gradient: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/10',
    },
    {
      title: 'Pending Review',
      value: metrics?.pendingReviews || 0,
      subtext: 'Awaiting management sign-off',
      icon: Clock,
      gradient: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-500/10',
    },
    {
      title: 'Goal Progress',
      value: `${metrics?.globalProgress || 0}%`,
      subtext: 'Weighted average completion',
      icon: BarChart3,
      gradient: 'from-violet-500 to-purple-600',
      shadow: 'shadow-violet-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8 w-full">
      {cardConfigs.map((card, index) => {
        const IconComponent = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={`bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/60 p-5 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-slate-300/80 transition-all ${card.shadow} relative overflow-hidden group min-w-0 w-full`}
          >
            {/* OPTIMIZATION: Fixed string literal interpolation to allow smooth opacity transition on hover */}
            <div className={`absolute -right-6 -bottom-6 w-24 h-24 bg-gradient-to-br ${card.gradient} opacity-[0.03] group-hover:opacity-[0.07] rounded-full transition-all duration-300 pointer-events-none`} />
            
            <div className="flex items-center justify-between mb-3 gap-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block truncate flex-1">{card.title}</span>
              <div className={`p-2 rounded-xl bg-gradient-to-br ${card.gradient} text-white shadow-md shadow-indigo-500/10 flex-shrink-0`}>
                <IconComponent size={16} />
              </div>
            </div>

            <div className="mt-2">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight leading-none mb-1.5 truncate">{card.value}</h3>
              <p className="text-[11px] font-medium text-slate-400 truncate">{card.subtext}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default KPIDashboardCards;