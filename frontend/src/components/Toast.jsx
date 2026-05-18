import React, { useEffect } from 'react';
import { X, CheckCircle, AlertTriangle, Info, ShieldAlert } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    // 4.5 seconds visibility boundary fallback configuration
    const timer = setTimeout(() => onClose(), 4500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const colorStyles = {
    success: 'bg-emerald-50 border-emerald-500 text-emerald-800',
    error: 'bg-rose-50 border-rose-500 text-rose-800',
    warning: 'bg-amber-50 border-amber-500 text-amber-800',
    neutral: 'bg-slate-900 border-slate-700 text-slate-100 shadow-slate-900/20' // FIXED: Added safe fallback layout configurations
  };

  const iconStyles = {
    success: <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0" />,
    error: <AlertTriangle className="h-5 w-5 text-rose-600 flex-shrink-0" />,
    warning: <Info className="h-5 w-5 text-amber-600 flex-shrink-0" />,
    neutral: <ShieldAlert className="h-5 w-5 text-indigo-400 flex-shrink-0 animate-pulse" /> // FIXED: Added safe fallback layout configurations
  };

  return (
    <div 
      className={`fixed bottom-5 right-5 max-w-sm w-full border-l-4 p-4 shadow-xl rounded-r-2xl transition-all flex items-start gap-3 z-50 animate-fade-in border-solid ${colorStyles[type] || colorStyles.neutral}`}
    >
      <div className="flex-shrink-0">
        {iconStyles[type] || iconStyles.neutral}
      </div>
      
      <div className="flex-grow min-w-0">
        <p className="text-xs font-bold tracking-wide leading-relaxed break-words">{message}</p>
      </div>

      <button 
        onClick={onClose} 
        className={`transition-colors flex-shrink-0 p-0.5 rounded-lg ${
          type === 'neutral' ? 'text-slate-500 hover:text-slate-300 hover:bg-slate-800' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
        }`}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

export default Toast;