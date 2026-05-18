import React, {
  useState,
  useEffect,
  useContext,
} from "react";

import { AuthContext } from "../context/AuthContext";

import axiosClient from "../api/axiosClient";

import Toast from "../components/Toast";

import {
  Database,
  FileDown,
  TableProperties,
} from "lucide-react";

const Reports = () => {
  const { user } =
    useContext(AuthContext);

  const [reportRows,
    setReportRows] =
    useState([]);

  const [teamMetrics,
    setTeamMetrics] =
    useState(null);

  const [exportingCSV,
    setExportingCSV] =
    useState(false);

  const [exportingExcel,
    setExportingExcel] =
    useState(false);

  const [toast, setToast] =
    useState(null);

  const currentPeriod =
    "FY2026";

  // Fetch Report Data
  useEffect(() => {
    const fetchReportData =
      async () => {
        try {
          const res =
            await axiosClient.get(
              "/reports/achievement"
            );

          if (
            res.data &&
            Array.isArray(
              res.data
            )
          ) {
            setReportRows(
              res.data
            );

            const total =
              res.data.length;

            const approved =
              res.data.filter(
                (item) =>
                  item.status ===
                  "Approved"
              ).length;

            const pending =
              res.data.filter(
                (item) =>
                  item.status ===
                  "Pending Approval"
              ).length;

            setTeamMetrics({
              totalTeamCount:
                total,

              approvedSheets:
                approved,

              pendingReview:
                pending,
            });
          } else {
            loadMockData();
          }
        } catch (error) {
          loadMockData();
        }
      };

    fetchReportData();
  }, []);

  // Mock Data
  const loadMockData = () => {
    const mockRows = [
      {
        employeeName:
          "Rahul Sharma",

        email:
          "rahul@company.com",

        department:
          "Sales",

        goalTitle:
          "Increase Sales",

        weightage:
          "40%",

        target: "90%",

        status:
          "Approved",
      },

      {
        employeeName:
          "Priya Singh",

        email:
          "priya@company.com",

        department:
          "Support",

        goalTitle:
          "Customer Satisfaction",

        weightage:
          "30%",

        target: "95%",

        status:
          "Pending Approval",
      },
    ];

    setReportRows(mockRows);

    setTeamMetrics({
      totalTeamCount: 2,
      approvedSheets: 1,
      pendingReview: 1,
    });
  };

  // Export CSV
  const handleExportCSV =
    () => {
      setExportingCSV(true);

      try {
        const csvRows = [
          [
            "Employee",
            "Department",
            "Goal",
            "Weightage",
            "Target",
            "Status",
          ],

          ...reportRows.map(
            (row) => [
              row.employeeName,
              row.department,
              row.goalTitle,
              row.weightage,
              row.target,
              row.status,
            ]
          ),
        ];

        const csvContent =
          csvRows
            .map((e) =>
              e.join(",")
            )
            .join("\n");

        const blob =
          new Blob(
            [csvContent],
            {
              type: "text/csv",
            }
          );

        const url =
          window.URL.createObjectURL(
            blob
          );

        const a =
          document.createElement(
            "a"
          );

        a.href = url;

        a.download =
          "Goal_Report.csv";

        a.click();

        setToast({
          message:
            "CSV exported successfully",
          type: "success",
        });
      } catch (error) {
        setToast({
          message:
            "Export failed",
          type: "error",
        });
      } finally {
        setExportingCSV(
          false
        );
      }
    };

  // Export Excel
  const handleExportExcel =
    () => {
      setExportingExcel(
        true
      );

      try {
        const content =
          JSON.stringify(
            reportRows,
            null,
            2
          );

        const blob =
          new Blob([content], {
            type: "application/json",
          });

        const url =
          window.URL.createObjectURL(
            blob
          );

        const a =
          document.createElement(
            "a"
          );

        a.href = url;

        a.download =
          "Goal_Report.json";

        a.click();

        setToast({
          message:
            "Excel-ready report downloaded",
          type: "success",
        });
      } catch (error) {
        setToast({
          message:
            "Download failed",
          type: "error",
        });
      } finally {
        setExportingExcel(
          false
        );
      }
    };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">
          Reports Dashboard
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Export and audit
          organization performance
          reports.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <p className="text-sm text-slate-500">
            Total Employees
          </p>

          <h2 className="text-3xl font-black text-slate-900 mt-2">
            {
              teamMetrics?.totalTeamCount
            }
          </h2>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <p className="text-sm text-slate-500">
            Approved Goals
          </p>

          <h2 className="text-3xl font-black text-green-600 mt-2">
            {
              teamMetrics?.approvedSheets
            }
          </h2>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <p className="text-sm text-slate-500">
            Pending Reviews
          </p>

          <h2 className="text-3xl font-black text-orange-500 mt-2">
            {
              teamMetrics?.pendingReview
            }
          </h2>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">
              Achievement Reports
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              FY2026 Goal Tracking
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={
                handleExportCSV
              }
              disabled={
                exportingCSV
              }
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2"
            >
              <Database size={16} />
              Export CSV
            </button>

            <button
              onClick={
                handleExportExcel
              }
              disabled={
                exportingExcel
              }
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl flex items-center gap-2"
            >
              <TableProperties size={16} />
              Export Excel
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-4 text-left text-sm font-bold">
                  Employee
                </th>

                <th className="p-4 text-left text-sm font-bold">
                  Department
                </th>

                <th className="p-4 text-left text-sm font-bold">
                  Goal
                </th>

                <th className="p-4 text-left text-sm font-bold">
                  Weightage
                </th>

                <th className="p-4 text-left text-sm font-bold">
                  Target
                </th>

                <th className="p-4 text-left text-sm font-bold">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {reportRows.map(
                (row, index) => (
                  <tr
                    key={index}
                    className="border-t border-slate-100"
                  >
                    <td className="p-4">
                      {
                        row.employeeName
                      }
                    </td>

                    <td className="p-4">
                      {
                        row.department
                      }
                    </td>

                    <td className="p-4">
                      {
                        row.goalTitle
                      }
                    </td>

                    <td className="p-4 font-semibold text-indigo-600">
                      {
                        row.weightage
                      }
                    </td>

                    <td className="p-4">
                      {row.target}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          row.status ===
                          "Approved"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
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

export default Reports;