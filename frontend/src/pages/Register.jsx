import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Toast from '../components/Toast';

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'employee', department: '' });
  const [toast, setToast] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Passes the clean form payload straight down through our updated AuthContext structure
      await register(formData);
      setToast({ message: 'Profile enrolled successfully. Welcome aboard.', type: 'success' });
      
      // OPTIMIZATION: Route users through the central traffic checkpoint node in App.jsx. 
      // This dynamically inspects their profile role to send them to the correct dashboard context.
      setTimeout(() => navigate('/'), 1000);
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Enrollment rejected.', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#0B1329] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1E294B] via-[#0F172A] to-[#020617]">
      <div className="max-w-md w-full bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-slate-800/20 animate-fade-in">
        <div className="bg-slate-900 p-6 text-center border-b border-slate-800">
          <h2 className="text-lg font-black text-white uppercase tracking-wider">Identity Enrollment Core</h2>
          <p className="text-[10px] text-indigo-400 mt-1 uppercase font-bold tracking-widest">Provision New System Instance</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Full Legal Name</label>
            <input 
              type="text" required className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
              placeholder="Alex Vance" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Corporate Signature Email</label>
            <input 
              type="email" required className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
              placeholder="alex@organization.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Password Configuration</label>
            <input 
              type="password" required className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
              placeholder="••••••••" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">System Operational Role</label>
              <select 
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-bold"
                value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}
              >
                <option value="employee">Employee</option>
                <option value="manager">Manager</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Business Department</label>
              <input 
                type="text" required className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                placeholder="Engineering" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}
              />
            </div>
          </div>
          
          <button 
            type="submit" disabled={submitting}
            className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-slate-900/10 hover:shadow-indigo-600/20 transition-all duration-200 disabled:bg-slate-400"
          >
            {submitting ? 'Provisioning Pipeline Instance...' : 'Complete Profile Registry'}
          </button>
          
          <div className="text-center pt-1">
            <Link to="/login" className="text-xs font-bold text-indigo-600 hover:underline">Return to Authorization Dashboard</Link>
          </div>
        </form>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Register;