import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-slate-400 font-mono text-xs gap-3">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-slate-700 border-t-indigo-500"></div>
        <span className="tracking-widest text-[10px] uppercase">Verifying Authorization Token Key...</span>
      </div>
    );
  }

  // Redirect unauthenticated traffic straight to login portal bounds
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role Access Enforcement Guard Check
  if (allowedRoles && !allowedRoles.includes(user.role?.toLowerCase())) {
    console.warn(`[Security Alert]: Role context '${user.role}' unauthorized for target node tree.`);
    
    // Graceful routing fallback depending on profile context signature
    if (user.role?.toLowerCase() === 'manager') {
      return <Navigate to="/manager-dashboard" replace />;
    }
    return <Navigate to="/employee-dashboard" replace />;
  }

  // Wrap valid authorized views inside a smooth framer opacity container
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
};

export default ProtectedRoute;