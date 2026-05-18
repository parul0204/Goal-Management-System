import React, {
  useContext,
} from "react";

import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  AuthContext,
  AuthProvider,
} from "./context/AuthContext";

import Layout from "./components/Layout";

import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";

import EmployeeDashboard from "./pages/EmployeeDashboard";

import ManagerDashboard from "./pages/ManagerDashboard";

import Reports from "./pages/Reports";

import QuarterlyCheckins from "./pages/QuarterlyCheckIn";

// Role-based dashboard redirect
const DashboardRouter = () => {
  const { user } =
    useContext(AuthContext);

  if (
    user?.role ===
      "manager" ||
    user?.role === "admin"
  ) {
    return (
      <Navigate
        to="/manager-dashboard"
        replace
      />
    );
  }

  return (
    <Navigate
      to="/employee-dashboard"
      replace
    />
  );
};

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Protected Layout */}
        <Route
          path="/"
          element={
            <ProtectedRoute
              allowedRoles={[
                "employee",
                "manager",
                "admin",
              ]}
            >
              <Layout />
            </ProtectedRoute>
          }
        >
          {/* Dynamic Dashboard */}
          <Route
            index
            element={
              <DashboardRouter />
            }
          />

          {/* Employee Dashboard */}
          <Route
            path="employee-dashboard"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "employee",
                  "admin",
                ]}
              >
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />

          {/* Manager Dashboard */}
          <Route
            path="manager-dashboard"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "manager",
                  "admin",
                ]}
              >
                <ManagerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Quarterly Check-ins */}
          <Route
            path="quarterly-checkins"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "employee",
                  "manager",
                  "admin",
                ]}
              >
                <QuarterlyCheckins />
              </ProtectedRoute>
            }
          />

          {/* Reports */}
          <Route
            path="reports"
            element={
              <ProtectedRoute
                allowedRoles={[
                  "manager",
                  "admin",
                ]}
              >
                <Reports />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Fallback */}
        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;