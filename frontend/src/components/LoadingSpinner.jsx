import React from 'react';

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
    <div className="animate-spin rounded-full h-10 w-10 border-4 border-slate-200 border-t-indigo-600 mb-3"></div>
    <p className="text-sm font-medium text-slate-500 tracking-wide">Syncing secure connection parameters...</p>
  </div>
);

export default LoadingSpinner;