import React from 'react';
import { Download, FileSpreadsheet, Lock, Unlock } from 'lucide-react';

export const ReportTable = ({ data, onExportCSV, onExportJSON }) => {
  return (
    <div className="bg-white border border-slate-200/60 rounded-2xl shadow-sm overflow-hidden flex flex-col w-full">
      <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/40">
        <div>
          <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Aggregated Goal Matrix Audit Repository</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Cross-referenced downstream database reporting records</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button 
            onClick={onExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-xs"
          >
            <Download size={12} />
            <span>Export Raw CSV</span>
          </button>
          <button 
            onClick={onExportJSON}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-sm shadow-indigo-600/10"
          >
            <FileSpreadsheet size={12} />
            <span>Flattened Excel JSON</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto w-full">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-3.5 sticky top-0 bg-slate-50 z-10">Identity Node</th>
              <th className="px-6 py-3.5 sticky top-0 bg-slate-50 z-10">Objective Framework Block</th>
              <th className="px-6 py-3.5 sticky top-0 bg-slate-50 z-10 text-center">Weight</th>
              <th className="px-6 py-3.5 sticky top-0 bg-slate-50 z-10">Target Metric Benchmark</th>
              <th className="px-6 py-3.5 sticky top-0 bg-slate-50 z-10 text-center">State Indicator</th>
              <th className="px-6 py-3.5 sticky top-0 bg-slate-50 z-10 text-right">Lock Vector</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
            {data && data.length > 0 ? (
              data.map((row, idx) => (
                // OPTIMIZATION: Used a safer composite fallback key sequence for robust array mapping transitions
                <tr key={row.Email ? `${row.Email}-${idx}` : idx} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{row.EmployeeName}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{row.Email}</div>
                  </td>
                  <td className="px-6 py-4 max-w-xs truncate font-medium text-slate-800">
                    <span className="px-1.5 py-0.5 bg-slate-100 text-slate-600 font-mono text-[9px] font-bold rounded-md mr-1.5 uppercase">{row.Period}</span>
                    {row.GoalTitle}
                  </td>
                  <td className="px-6 py-4 text-center font-mono font-bold text-indigo-600 bg-indigo-50/10 group-hover:bg-transparent transition-all">
                    {row.Weightage}%
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-500">{row.Target}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wider border ${
                      row.Status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {row.Status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex justify-end text-slate-400 w-full">
                      {row.Locked ? <Lock size={14} className="text-amber-500" /> : <Unlock size={14} className="text-slate-300" />}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-slate-400 font-medium">
                  No reporting records currently compiled in system buffer.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};