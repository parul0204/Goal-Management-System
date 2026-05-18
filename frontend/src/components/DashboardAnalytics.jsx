import React from 'react';
import { 
  ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell 
} from 'recharts';

const DashboardAnalytics = ({ analyticsData }) => {
  // Production Fallback Mock Data Array
  const progressMockDataset = [
    { name: 'Engineering', completed: 84, target: 100, deviation: 92 },
    { name: 'Product Ops', completed: 91, target: 100, deviation: 95 },
    { name: 'Infrastructure', completed: 68, target: 100, deviation: 74 },
    { name: 'Security Compliance', completed: 100, target: 100, deviation: 100 },
    { name: 'Data Systems', completed: 72, target: 100, deviation: 81 }
  ];

  const pieMockDataset = [
    { name: 'On Track', value: 55, color: '#4F46E5' },
    { name: 'Completed', value: 30, color: '#10B981' },
    { name: 'Needs Attention', value: 15, color: '#F59E0B' }
  ];

  const performanceDataset = analyticsData?.chartData || progressMockDataset;
  const statusDataset = analyticsData?.pieData || pieMockDataset;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 w-full">
      {/* Metric Completion Aggregated Vector Graph */}
      <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm lg:col-span-2 min-w-0">
        <div className="mb-4">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Functional Division Progress Trends</h4>
          <p className="text-[10px] text-slate-400 mt-0.5">Aggregated planning benchmarks versus real-time actual output</p>
        </div>
        {/* Style optimization: min-h prevents container collapse in grid shells */}
        <div className="w-full h-64 text-[10px] font-mono min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={performanceDataset} margin={{ top: 10, right: 10, bottom: 5, left: -25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="name" stroke="#94A3B8" tickLine={false} />
              <YAxis stroke="#94A3B8" tickLine={false} domain={[0, 100]} />
              <Tooltip />
              <Legend wrapperStyle={{ paddingTop: '10px' }} />
              <Bar dataKey="completed" name="Actual Performance" fill="#4F46E5" radius={[6, 6, 0, 0]} barSize={28} />
              <Line type="monotone" dataKey="deviation" name="Weighted Performance Baseline" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cycle Target Distribution Status Pie Chart */}
      <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm min-w-0">
        <div className="mb-4">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Objective Distribution Status Matrix</h4>
          <p className="text-[10px] text-slate-400 mt-0.5">Current state breakdowns of active objectives</p>
        </div>
        <div className="w-full h-48 relative flex items-center justify-center min-h-[192px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={statusDataset} cx="50%" cy="50%" innerRadius={55} outerRadius={70} paddingAngle={4} dataKey="value">
                {statusDataset.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute text-center pointer-events-none">
            <span className="text-xl font-black text-slate-800 block">Q1</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Active Cycle</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-4 text-center border-t border-slate-50 pt-4">
          {statusDataset.map((entry, idx) => (
            <div key={idx} className="min-w-0">
              <span className="text-[10px] font-bold text-slate-700 block truncate">{entry.name}</span>
              <span className="text-xs font-extrabold block mt-0.5" style={{ color: entry.color }}>{entry.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardAnalytics;