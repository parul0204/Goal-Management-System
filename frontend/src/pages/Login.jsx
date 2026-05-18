import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Toast from '../components/Toast';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [toast, setToast] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setToast({ message: 'Provide secure authentication parameters.', type: 'error' });
      return;
    }
    setSubmitting(true);
    try {
      await login(email, password);
      setToast({ message: 'Access authorized. Fetching environment layouts...', type: 'success' });
      
      // OPTIMIZATION: Send authorized profiles to the unified traffic controller route in App.jsx
      setTimeout(() => {
        navigate('/');
      }, 800);
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Invalid operational handshake parameters.', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#0B1329] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1E294B] via-[#0F172A] to-[#020617]">
      <div className="max-w-md w-full bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-800/20 overflow-hidden animate-fade-in">
        {/* FIXED THEME COLORS: Swapped custom brand tokens for clean, standard slate utility palettes */}
        <div className="bg-slate-900 p-8 text-center border-b border-slate-800">
          <div className="inline-flex p-3 bg-indigo-500/10 text-indigo-500 rounded-xl mb-3 border border-indigo-500/20">
            <ShieldCheck className="h-6 w-6 text-indigo-500" />
          </div>
          <h2 className="text-xl font-black tracking-wider text-white uppercase">GOALSPHERE // SECURE</h2>
          <p className="text-[10px] text-indigo-400 mt-1 uppercase font-bold tracking-widest">Internal Framework Core</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Corporate Identity Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <input 
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                placeholder="name@organization.com" required 
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Access Signature Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <input 
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                placeholder="••••••••" required 
              />
            </div>
          </div>

          <button 
            type="submit" disabled={submitting}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-widest shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all duration-200 disabled:bg-slate-300"
          >
            {submitting ? 'Verifying Identity...' : 'Authorize Terminal Workspace'}
            {!submitting && <ArrowRight className="h-4 w-4" />}
          </button>

          <div className="text-center pt-2">
            <span className="text-xs text-slate-400 font-medium">Unregistered endpoint config? </span>
            <Link to="/register" className="text-xs font-bold text-indigo-600 hover:underline">Create Account</Link>
          </div>
        </form>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Login;