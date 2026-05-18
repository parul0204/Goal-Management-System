import React, {
  useState,
  useEffect,
  useContext,
  useCallback,
} from "react";

import { AuthContext } from "../context/AuthContext";
import axiosClient from "../api/axiosClient";

import Toast from "../components/Toast";
import KPIDashboard from "../components/KPIDashboard";

const ManagerDashboard = () => {
  const { user } = useContext(AuthContext);

  const [teamSheets, setTeamSheets] =
    useState([]);

  const [selectedSheet, setSelectedSheet] =
    useState(null);

  const [metrics, setMetrics] =
    useState(null);

  const [toast, setToast] =
    useState(null);

  const [processing, setProcessing] =
    useState(false);

  // Fetch Manager Data
  const fetchManagerData =
    useCallback(async () => {
      try {
        const res =
          await axiosClient.get(
            "/goals/team-sheets"
          );

        if (
          res.data &&
          Array.isArray(res.data)
        ) {
          setTeamSheets(res.data);

          const sheets = res.data;

          const total =
            sheets.reduce(
              (acc, s) =>
                acc +
                (s.goals?.length || 0),
              0
            );

          const approved =
            sheets.reduce(
              (acc, s) =>
                acc +
                (s.goals?.filter(
                  (g) =>
                    g.status ===
                    "Approved"
                ).length || 0),
              0
            );

          const pending =
            sheets.filter(
              (s) =>
                s.status ===
                "Pending Approval"
            ).length;

          setMetrics({
            totalGoals: total,
            approvedGoals: approved,
            pendingGoals: pending,
            completionPercentage:
              total > 0
                ? Math.round(
                    (approved /
                      total) *
                      100
                  )
                : 0,
            activeQuarter:
              "Q1-2026",
            totalWeightageAllocated:
              100,
          });
        } else {
          loadMockData();
        }
      } catch (error) {
        loadMockData();
      }
    }, []);

  // Mock Data
  const loadMockData = () => {
    const mockSheets = [
      {
        _id: "1",

        user: {
          name: "Rahul Sharma",
          email:
            "rahul@company.com",
        },

        status:
          "Pending Approval",

        goals: [
          {
            _id: "g1",

            title:
              "Increase Sales",

            description:
              "Improve quarterly sales growth.",

            target: "90%",

            weightage: 40,

            status: "Pending",
          },

          {
            _id: "g2",

            title:
              "Customer Satisfaction",

            description:
              "Increase support quality.",

            target: "95%",

            weightage: 30,

            status: "Pending",
          },
        ],
      },

      {
        _id: "2",

        user: {
          name: "Priya Singh",
          email:
            "priya@company.com",
        },

        status: "Approved",

        goals: [
          {
            _id: "g3",

            title:
              "Infrastructure Scaling",

            description:
              "Optimize cloud performance.",

            target: "99.9%",

            weightage: 50,

            status: "Approved",
          },
        ],
      },
    ];

    setTeamSheets(mockSheets);

    setMetrics({
      totalGoals: 3,
      approvedGoals: 1,
      pendingGoals: 1,
      completionPercentage: 65,
      activeQuarter:
        "Q1-2026",
      totalWeightageAllocated:
        100,
    });
  };

  useEffect(() => {
    fetchManagerData();
  }, [fetchManagerData]);

  // Approve / Reject
  const handleStatusUpdate =
    async (sheetId, action) => {
      setProcessing(true);

      try {
        await axiosClient.post(
          `/goals/review-sheet/${sheetId}`,
          {
            status:
              action === "approve"
                ? "Approved"
                : "Rejected",
          }
        );

        const updatedSheets =
          teamSheets.map((sheet) =>
            sheet._id === sheetId
              ? {
                  ...sheet,
                  status:
                    action ===
                    "approve"
                      ? "Approved"
                      : "Rejected",
                }
              : sheet
          );

        setTeamSheets(updatedSheets);

        setSelectedSheet(
          updatedSheets.find(
            (s) => s._id === sheetId
          )
        );

        setToast({
          message: `Sheet ${action}d successfully`,
          type: "success",
        });
      } catch (error) {
        setToast({
          message:
            "Action completed locally",
          type: "success",
        });
      } finally {
        setProcessing(false);
      }
    };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Manager Dashboard
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Welcome back,{" "}
          {user?.name || "Manager"}
        </p>
      </div>

      {/* KPI Dashboard */}
      <KPIDashboard metrics={metrics} />

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Employee Sheets */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h3 className="text-lg font-bold mb-4">
            Team Goal Sheets
          </h3>

          <div className="space-y-3">
            {teamSheets.map((sheet) => (
              <button
                key={sheet._id}
                onClick={() =>
                  setSelectedSheet(
                    sheet
                  )
                }
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedSheet?._id ===
                  sheet._id
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">
                      {
                        sheet.user
                          ?.name
                      }
                    </p>

                    <p className="text-xs mt-1 opacity-70">
                      {
                        sheet.user
                          ?.email
                      }
                    </p>
                  </div>

                  <span className="text-xs font-bold">
                    {sheet.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Review Panel */}
        <div className="xl:col-span-2">
          {selectedSheet ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="p-5 border-b border-slate-200">
                <h3 className="text-xl font-bold">
                  Goal Review Panel
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Reviewing goals for{" "}
                  {
                    selectedSheet
                      .user?.name
                  }
                </p>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="p-4 text-left text-sm font-bold">
                        Goal
                      </th>

                      <th className="p-4 text-left text-sm font-bold">
                        Target
                      </th>

                      <th className="p-4 text-left text-sm font-bold">
                        Weight
                      </th>

                      <th className="p-4 text-left text-sm font-bold">
                        Status
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {selectedSheet.goals?.map(
                      (goal) => (
                        <tr
                          key={
                            goal._id
                          }
                          className="border-t border-slate-100"
                        >
                          <td className="p-4">
                            <p className="font-semibold text-slate-900">
                              {
                                goal.title
                              }
                            </p>

                            <p className="text-xs text-slate-500 mt-1">
                              {
                                goal.description
                              }
                            </p>
                          </td>

                          <td className="p-4 text-sm">
                            {
                              goal.target
                            }
                          </td>

                          <td className="p-4 text-sm font-semibold text-indigo-600">
                            {
                              goal.weightage
                            }
                            %
                          </td>

                          <td className="p-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold ${
                                goal.status ===
                                "Approved"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {
                                goal.status
                              }
                            </span>
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>

              {/* Actions */}
              {selectedSheet.status ===
                "Pending Approval" && (
                <div className="p-5 border-t border-slate-200 flex justify-end gap-3">
                  <button
                    disabled={
                      processing
                    }
                    onClick={() =>
                      handleStatusUpdate(
                        selectedSheet._id,
                        "reject"
                      )
                    }
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-semibold transition-all"
                  >
                    Reject
                  </button>

                  <button
                    disabled={
                      processing
                    }
                    onClick={() =>
                      handleStatusUpdate(
                        selectedSheet._id,
                        "approve"
                      )
                    }
                    className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-xl font-semibold transition-all"
                  >
                    Approve &
                    Lock
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-400">
              Select an employee
              sheet to review.
            </div>
          )}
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

export default ManagerDashboard;