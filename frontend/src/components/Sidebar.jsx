import React, {
  useContext,
} from "react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  AuthContext,
} from "../context/AuthContext";

import {
  Target,
  Users,
  BarChart3,
  ClipboardCheck,
  FileText,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

const Sidebar = ({
  onCloseMobile,
}) => {
  const { user } =
    useContext(AuthContext);

  const location =
    useLocation();

  const currentRole =
    user?.role ||
    "employee";

  // Sidebar Navigation Matrix
  const menuMatrix = [
    {
      label:
        "Employee Dashboard",

      path:
        "/employee-dashboard",

      icon: (
        <Target className="h-4 w-4" />
      ),

      clearance: [
        "employee",
        "manager",
        "admin",
      ],
    },

    {
      label:
        "Manager Dashboard",

      path:
        "/manager-dashboard",

      icon: (
        <Users className="h-4 w-4" />
      ),

      clearance: [
        "manager",
        "admin",
      ],
    },

    {
      label:
        "Quarterly Check-ins",

      path:
        "/quarterly-checkins",

      icon: (
        <ClipboardCheck className="h-4 w-4" />
      ),

      clearance: [
        "employee",
        "manager",
        "admin",
      ],
    },

    {
      label: "Reports",

      path: "/reports",

      icon: (
        <FileText className="h-4 w-4" />
      ),

      clearance: [
        "manager",
        "admin",
      ],
    },

    {
      label:
        "Analytics",

      path: "/analytics",

      icon: (
        <BarChart3 className="h-4 w-4" />
      ),

      clearance: [
        "manager",
        "admin",
      ],
    },

    {
      label:
        "Audit Logs",

      path: "/audit",

      icon: (
        <ShieldCheck className="h-4 w-4" />
      ),

      clearance: [
        "admin",
      ],
    },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-400 w-full border-r border-slate-800">
      {/* Logo Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800 gap-3 flex-shrink-0">
        <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-600/30">
          <Target
            size={18}
            className="animate-pulse"
          />
        </div>

        <div>
          <span className="text-white font-black text-sm uppercase tracking-wider block">
            GoalSphere
          </span>

          <span className="text-[10px] text-indigo-400 font-bold tracking-[0.2em] uppercase block -mt-0.5">
            Enterprise Suite
          </span>
        </div>
      </div>

      {/* Navigation Label */}
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/40">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500">
          Navigation Console
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
        {menuMatrix
          .filter((item) =>
            item.clearance.includes(
              currentRole
            )
          )
          .map((item) => {
            const isActive =
              location.pathname ===
              item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={
                  onCloseMobile
                }
                className={`group flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all border ${
                  isActive
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20"
                    : "border-transparent hover:bg-slate-800 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-slate-500 group-hover:text-indigo-400"
                    }`}
                  >
                    {item.icon}
                  </span>

                  <span>
                    {item.label}
                  </span>
                </div>

                <ChevronRight
                  size={14}
                  className={`transition-all ${
                    isActive
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-slate-500"
                  }`}
                />
              </Link>
            );
          })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40 flex-shrink-0">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />

          <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">
            Secure Enterprise Node
          </span>
        </div>

        {user?.name && (
          <div className="text-center">
            <p className="text-[10px] text-slate-600 uppercase tracking-wider truncate">
              {user.name}
            </p>

            <p className="text-[9px] text-indigo-400 uppercase mt-1">
              {currentRole}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;