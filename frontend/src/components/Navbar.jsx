import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, ShieldAlert, UserCheck } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-brand-secondary text-white h-16 px-6 flex items-center justify-between shadow-md fixed top-0 left-0 right-0 z-40 border-b border-slate-800">
      <div className="flex items-center gap-3">
        <div className="bg-brand-primary p-2 rounded-xl">
          <ShieldAlert className="h-4 w-4 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="font-black text-xs tracking-wider uppercase leading-none">GOALPORTAL</span>
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Enterprise Core</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 border-r border-slate-800 pr-6 hidden sm:flex">
          <div className="bg-slate-800 p-2 rounded-xl text-blue-400">
            <UserCheck className="h-3.5 w-3.5" />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold tracking-wide text-white leading-none">{user?.name}</p>
            <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider mt-1">{user?.role} // {user?.department}</p>
          </div>
        </div>

        <button 
          onClick={logout}
          className="flex items-center gap-2 bg-slate-900 hover:bg-brand-danger hover:text-white px-3.5 py-2 rounded-xl text-slate-300 transition-all border border-slate-800 hover:border-brand-danger text-[10px] font-bold uppercase tracking-widest"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;