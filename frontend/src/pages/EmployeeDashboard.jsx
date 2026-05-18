import React, {
  useState,
  useEffect,
  useContext
} from "react";

import { AuthContext } from "../context/AuthContext";
import axiosClient from "../api/axiosClient";

import Toast from "../components/Toast";
import KPIDashboard from "../components/KPIDashboard";
import DashboardAnalytics from "../components/DashboardAnalytics";
import GoalForm from "../components/GoalForm";
import GoalsTable from "../components/GoalsTable";

const EmployeeDashboard = () => {
  const { user } = useContext(AuthContext);

  const [goals, setGoals] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [toast, setToast] = useState(null);
  const [submitting, setSubmitting] =
    useState(false);

  // Mock Goal Data
  const defaultGoalsMock = [
    {
      _id: "1",
      title: "Increase Sales Performance",
      description:
        "Improve quarterly sales conversion rate.",
      thrustArea: "Sales",
      uomType: "Percentage",
      target: "90%",
      weightage: 40,
      progress: 85,
      status: "Approved",
      deadline: "2026-06-30",
    },

    {
      _id: "2",
      title: "Reduce Customer Response Time",
      description:
        "Optimize support workflow for faster replies.",
      thrustArea: "Customer Support",
      uomType: "Timeline",
      target: "2 Hours",
      weightage: 30,
      progress: 70,
      status: "Approved",
      deadline: "2026-05-15",
    },

    {
      _id: "3",
      title: "Zero Security Incidents",
      description:
        "Maintain secure infrastructure compliance.",
      thrustArea: "Security",
      uomType: "Zero-Based",
      target: "0 Incidents",
      weightage: 30,
      progress: 100,
      status: "Pending Approval",
      deadline: "2026-07-22",
    },
  ];

  // KPI Metrics
  const defaultMetricsMock = {
    totalGoals: 3,
    approvedGoals: 2,
    pendingGoals: 1,
    completionPercentage: 85,
    activeQuarter: "Q1-2026",
    totalWeightageAllocated: 100,
  };

  // Load Dashboard Data
  const loadDashboardData = async () => {
    try {
      const goalsRes =
        await axiosClient.get(
          "/goals/my-sheet/FY2026"
        );

      if (
        goalsRes.data &&
        goalsRes.data.goals?.length > 0
      ) {
        setGoals(goalsRes.data.goals);

        const total =
          goalsRes.data.goals.length;

        const approved =
          goalsRes.data.goals.filter(
            (g) => g.status === "Approved"
          ).length;

        const pending =
          goalsRes.data.goals.filter(
            (g) =>
              g.status ===
              "Pending Approval"
          ).length;

        const totalWeight =
          goalsRes.data.goals.reduce(
            (sum, g) =>
              sum + g.weightage,
            0
          );

        const avgProgress =
          total > 0
            ? Math.round(
                goalsRes.data.goals.reduce(
                  (sum, g) =>
                    sum +
                    (g.progress || 0),
                  0
                ) / total
              )
            : 0;

        setMetrics({
          totalGoals: total,
          approvedGoals: approved,
          pendingGoals: pending,
          completionPercentage:
            avgProgress,
          activeQuarter: "Q1-2026",
          totalWeightageAllocated:
            totalWeight,
        });
      } else {
        setGoals(defaultGoalsMock);
        setMetrics(defaultMetricsMock);
      }
    } catch (error) {
      setGoals(defaultGoalsMock);
      setMetrics(defaultMetricsMock);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Create Goal
  const handleCreateGoal = async (
    goalPayload
  ) => {
    setSubmitting(true);

    try {
      const res =
        await axiosClient.post(
          "/goals",
          goalPayload
        );

      if (res.data) {
        setToast({
          message:
            "Goal created successfully",
          type: "success",
        });

        loadDashboardData();
      }
    } catch (error) {
      const updatedGoals = [
        ...goals,
        {
          ...goalPayload,
          _id: String(
            goals.length + 1
          ),
          progress: 0,
        },
      ];

      setGoals(updatedGoals);

      setToast({
        message:
          "Goal stored locally",
        type: "success",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Edit Goal
  const handleEditGoal = (goal) => {
    setToast({
      message: `Editing ${goal.title}`,
      type: "neutral",
    });
  };

  // Delete Goal
  const handleDeleteGoal = async (
    id
  ) => {
    try {
      await axiosClient.delete(
        `/goals/FY2026/goal/${id}`
      );

      setToast({
        message:
          "Goal deleted successfully",
        type: "success",
      });

      loadDashboardData();
    } catch (error) {
      setGoals(
        goals.filter(
          (g) => g._id !== id
        )
      );

      setToast({
        message:
          "Goal removed locally",
        type: "success",
      });
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Employee Dashboard
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Welcome back,{" "}
            {user?.name || "Employee"}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2 shadow-sm">
          <p className="text-xs text-slate-500">
            Active Quarter
          </p>

          <p className="font-bold text-indigo-600">
            Q1-2026
          </p>
        </div>
      </div>

      {/* KPI Section */}
      <KPIDashboard metrics={metrics} />

      {/* Analytics */}
      <DashboardAnalytics
        analyticsData={null}
      />

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Goals Table */}
        <div className="xl:col-span-2">
          <GoalsTable
            goals={goals}
            onEdit={handleEditGoal}
            onDelete={handleDeleteGoal}
          />
        </div>

        {/* Goal Form */}
        <div>
          <GoalForm
            existingGoals={goals}
            onSubmit={handleCreateGoal}
            onSaveDraft={
              handleCreateGoal
            }
            submitting={submitting}
          />
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() =>
            setToast(null)
          }
        />
      )}
    </div>
  );
};

export default EmployeeDashboard;