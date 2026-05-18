import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';
import Layout from '../components/Layout';
import Toast from '../components/Toast';
import { Download, FileSpreadsheet, RefreshCw, Layers } from 'lucide-react';

const ReportsWorkspace = () => {
  const { user, logout } = useContext(AuthContext);
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState(null);

  const handleExportAchievementReport = async () => {
    setExporting(true);
    try {
      // 1. Fetch data stream from backend metrics API endpoint
      const res = await axiosClient.get('/reports/achievement');
      
      // 2. OPTIMIZATION: res.data is already the flattened inner array from our global interceptor
      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        const reportData = res.data;
        
        // Build CSV Document Header Strings Column Matrix
        const csvHeaders = ['Employee Name', 'Email', 'Department', 'Goal Title', 'Thrust Area', 'UoM Formulation Type', 'Target Specification', 'Calculated Progress %', 'Status State'];
        
        // Map response records cleanly into properly aligned rows strings
        const csvRows = reportData.map(item => [
          `"${(item.employeeName || '').replace(/"/g, '""')}"`,
          `"${item.email || ''}"`,
          `"${item.department || ''}"`,
          `"${(item.goalTitle || '').replace(/"/g, '""')}"`,
          `"${item.thrustArea || ''}"`,
          `"${item.uomType || ''}"`,
          `"${(item.target || '').replace(/"/g, '""')}"`,
          `"${item.progress || 0}%"`,
          `"${item.status || ''}"`
        ].join(','));

        // Assemble and join structures together with correct UTF-8 byte order mark
        const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [csvHeaders.join(','), ...csvRows].join('\n');
        
        // Force browser event runtime link download trigger
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `GoalSphere_Performance_Metrics_Report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setToast({ message: 'Performance matrix datasets exported successfully.', type: 'success' });
      } else {
        setToast({ message: 'No operational tracking target rows discovered to construct export datasets.', type: 'neutral' });
      }
    } catch (err) {
      setToast({ message: 'Failed to build compilation pipeline export reports data matrices.', type: 'error' });
    } finally {
      setExporting(false);
    }
  };

  return (
    <Layout user={user} onLogout={logout}>
      <div className="mb-6">
        <h1 className="text-lg font-black text-slate-900 uppercase tracking-tight">Corporate Governance & Audit Reporting Workspace</h1>
        <p className="text-xs text-slate-400 mt-0.5">Construct clean corporate summaries and extract metrics frameworks into local workspace instances.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {/* Card Block 1: CSV Export Interface Node Container */}
        <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-6 min-w-0 w-full">
          <div className="space-y-1.5">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl w-fit border border-indigo-100/60">
              <FileSpreadsheet size={18} />
            </div>
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mt-2">Aggregate Metrics Achievement Sheet</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Downloads an exhaustive matrix tracking structural targets, alignment parameters, department flags, progress ratios, and current approvals workflows status layers for external reporting auditing.
            </p>
          </div>

          <button
            onClick={handleExportAchievementReport} disabled={exporting}
            className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-xl transition-all shadow-sm flex-shrink-0"
          >
            {exporting ? <RefreshCw size={12} className="animate-spin" /> : <Download size={12} />}
            Generate & Download CSV File
          </button>
        </div>

        {/* Card Block 2: Audit Logs Framework Container Card */}
        <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-5 shadow-xs opacity-75 flex flex-col justify-between space-y-6 min-w-0 w-full">
          <div className="space-y-1.5">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl w-fit border border-emerald-100/60">
              <Layers size={18} />
            </div>
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider mt-2">System Modification Logs Pipeline</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Traces governance actions, timeline adaptations, parameter changes, and management cycle authorization state updates to create a secure records log history.
            </p>
          </div>

          <button disabled className="py-2.5 bg-slate-100 text-slate-400 font-extrabold text-[10px] uppercase tracking-wider rounded-xl cursor-not-allowed text-center border border-slate-200/40 w-full flex-shrink-0">
            Audit Workspace Locked
          </button>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </Layout>
  );
};

export default ReportsWorkspace;