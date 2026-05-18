import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Outlet, useNavigate, useLocation } from 'react-router-dom'; // Added Router hooks
import { 
  LayoutDashboard, Target, BarChart3, ShieldAlert, 
  LogOut, Search, Bell, Menu, X, ChevronRight, Briefcase 
} from 'lucide-react';

const Layout = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const currentRole = user?.role || 'employee';
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/employee-dashboard', roles: ['employee', 'manager', 'admin'] },
    { name: 'Manager Approvals', icon: ShieldAlert, path: '/manager-dashboard', roles: ['manager', 'admin'] },
    { name: 'Quarterly Check-ins', icon: Target, path: '/quarterly-checkins', roles: ['employee', 'manager', 'admin'] },
    { name: 'System Reports', icon: BarChart3, path: '/reports', roles: ['manager', 'admin'] },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased flex w-full">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 border-r border-slate-800 text-slate-400 fixed h-full z-30">
        <div className="h-16 flex items-center px-6 border-b border-slate-800 gap-2.5">
          <div className="p-1.5 bg-indigo-600 rounded-lg text-white shadow-lg shadow-indigo-600/30">
            <Target size={20} className="animate-pulse" />
          </div>
          <div>
            <span className="text-white font-black text-sm uppercase tracking-wider block">GoalSphere</span>
            <span className="text-[10px] text-indigo-400 font-bold tracking-widest uppercase block -mt-0.5">AtomQuest 1.0</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.filter(item => item.roles.includes(currentRole)).map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.name}
                onClick={() => {
                  navigate(item.path);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all group ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={16} className={isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400 transition-colors'} />
                  <span>{item.name}</span>
                </div>
                <ChevronRight size={12} className={`transition-all ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 text-slate-500'}`} />
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-3 px-2 py-1.5 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-xs uppercase shadow-md shadow-indigo-500/20">
              {user?.name?.substring(0, 2) || 'US'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.name || 'Corporate Profile'}</p>
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider truncate">{user?.department || 'Operations'}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut size={14} />
            <span>Terminate Session</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40"
            />
            <motion.aside 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-slate-900 border-r border-slate-800 text-slate-400 flex flex-col z-50"
            >
              <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-indigo-600 rounded-lg text-white">
                    <Target size={18} />
                  </div>
                  <span className="text-white font-black text-sm uppercase tracking-wider">GoalSphere</span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-white">
                  <X size={18} />
                </button>
              </div>
              <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
                {menuItems.filter(item => item.roles.includes(currentRole)).map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <button 
                      key={item.name} 
                      onClick={() => {
                        navigate(item.path);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <item.icon size={16} />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Primary Display Wrapper Container */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0 w-full">
        {/* Sticky Header Top Navbar */}
        <header className="h-16 bg-white/70 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-20 px-4 lg:px-8 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
              <Menu size={20} />
            </button>
            <div className="relative w-full hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
              <input 
                type="text" placeholder="Search objectives, audit parameters, data indexes..."
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50/80 border border-slate-200 rounded-xl text-xs placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-800 rounded-xl border border-transparent hover:border-slate-200 relative transition-all">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-600 rounded-full" />
            </button>
            <div className="h-4 w-[1px] bg-slate-200 mx-1" />
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100/60">
                <Briefcase size={14} />
              </div>
              <div className="hidden sm:block text-left">
                <span className="text-[11px] font-extrabold text-slate-800 block uppercase tracking-wide leading-none">{user?.role || 'Operational User'}</span>
                <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest block mt-0.5">{user?.department || 'Global Division'}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Inner Main Workspace Panel View */}
        <main className="flex-1 p-4 lg:p-8 overflow-x-hidden w-full">
          <Outlet /> {/* FIXED: Renders the active layout child route safely inside the view panel */}
        </main>
      </div>
    </div>
  );
};

export default Layout;