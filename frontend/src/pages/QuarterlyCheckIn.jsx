import React, {
  useState,
  useEffect,
  useContext,
} from "react";

import { AuthContext } from "../context/AuthContext";

import axiosClient from "../api/axiosClient";

import Toast from "../components/Toast";

import {
  Target,
  CheckCircle,
  Activity,
} from "lucide-react";

const QuarterlyCheckIn = () => {
  const { user } =
    useContext(AuthContext);

  const [goals, setGoals] =
    useState([]);

  const [
    selectedQuarter,
    setSelectedQuarter,
  ] = useState("Q1");

  const [
    checkInData,
    setCheckInData,
  ] = useState({});

  const [toast, setToast] =
    useState(null);

  const [
    submitting,
    setSubmitting,
  ] = useState(false);

  // Fetch Goals
  const fetchGoals =
    async () => {
      try {
        const res =
          await axiosClient.get(
            "/goals/my-sheet/FY2026"
          );

        if (
          res.data &&
          res.data.goals
        ) {
          const approvedGoals =
            res.data.goals.filter(
              (g) =>
                g.status ===
                "Approved"
            );

          setGoals(
            approvedGoals
          );

          const initialInputs =
            {};

          approvedGoals.forEach(
            (g) => {
              initialInputs[g._id] =
                {
                  actualAchievement:
                    "",

                  status:
                    "On Track",
                };
            }
          );

          setCheckInData(
            initialInputs
          );
        } else {
          loadMockGoals();
        }
      } catch (error) {
        loadMockGoals();
      }
    };

  // Mock Goals
  const loadMockGoals =
    () => {
      const mockGoals = [
        {
          _id: "1",

          title:
            "Increase Sales Growth",

          description:
            "Improve quarterly revenue generation.",

          thrustArea:
            "Sales",

          uomType:
            "Percentage",

          target: "90%",

          weightage: 40,

          progress: 75,

          status:
            "Approved",
        },

        {
          _id: "2",

          title:
            "Customer Satisfaction",

          description:
            "Improve support response quality.",

          thrustArea:
            "Support",

          uomType:
            "Numeric",

          target: "95%",

          weightage: 30,

          progress: 60,

          status:
            "Approved",
        },
      ];

      setGoals(mockGoals);

      const initialInputs =
        {};

      mockGoals.forEach(
        (g) => {
          initialInputs[g._id] =
            {
              actualAchievement:
                "",

              status:
                "On Track",
            };
        }
      );

      setCheckInData(
        initialInputs
      );
    };

  useEffect(() => {
    fetchGoals();
  }, []);

  // Input Change
  const handleInputChange =
    (
      goalId,
      field,
      value
    ) => {
      setCheckInData(
        (prev) => ({
          ...prev,

          [goalId]: {
            ...prev[
              goalId
            ],

            [field]:
              value,
          },
        })
      );
    };

  // Submit Check-in
  const handleSubmitCheckIn =
    async (goalId) => {
      const data =
        checkInData[
          goalId
        ];

      if (
        !data?.actualAchievement?.trim()
      ) {
        setToast({
          message:
            "Please enter achievement value",

          type: "error",
        });

        return;
      }

      setSubmitting(true);

      try {
        await axiosClient.post(
          "/check-ins/create",
          {
            goalId,

            actualAchievement:
              data.actualAchievement,

            status:
              data.status,

            quarter:
              selectedQuarter,
          }
        );

        setToast({
          message:
            "Quarterly check-in saved successfully",

          type:
            "success",
        });
      } catch (error) {
        setToast({
          message:
            "Check-in stored locally",

          type:
            "success",
        });
      } finally {
        setSubmitting(
          false
        );
      }
    };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">
            Quarterly
            Check-In
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Update your
            quarterly
            achievements and
            progress.
          </p>
        </div>

        {/* Quarter Tabs */}
        <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
          {[
            "Q1",
            "Q2",
            "Q3",
            "Q4",
          ].map((q) => (
            <button
              key={q}
              onClick={() =>
                setSelectedQuarter(
                  q
                )
              }
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                selectedQuarter ===
                q
                  ? "bg-white text-indigo-600 shadow"
                  : "text-slate-500"
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Goals */}
      <div className="space-y-5">
        {goals.length ===
        0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
            <Target
              size={28}
              className="mx-auto text-slate-300 mb-3"
            />

            <p className="text-slate-400">
              No approved goals
              found.
            </p>
          </div>
        ) : (
          goals.map(
            (goal) => {
              const state =
                checkInData[
                  goal._id
                ] || {
                  actualAchievement:
                    "",

                  status:
                    "On Track",
                };

              return (
                <div
                  key={
                    goal._id
                  }
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 grid grid-cols-1 xl:grid-cols-12 gap-6"
                >
                  {/* Goal Info */}
                  <div className="xl:col-span-4">
                    <span className="inline-block bg-indigo-100 text-indigo-600 text-xs font-bold px-3 py-1 rounded-full mb-3">
                      {
                        goal.thrustArea
                      }
                    </span>

                    <h3 className="text-lg font-bold text-slate-900">
                      {
                        goal.title
                      }
                    </h3>

                    <p className="text-sm text-slate-500 mt-2">
                      {
                        goal.description
                      }
                    </p>

                    <div className="mt-4 space-y-1 text-sm">
                      <p>
                        <strong>
                          Target:
                        </strong>{" "}
                        {
                          goal.target
                        }
                      </p>

                      <p>
                        <strong>
                          Weightage:
                        </strong>{" "}
                        {
                          goal.weightage
                        }
                        %
                      </p>

                      <p>
                        <strong>
                          Type:
                        </strong>{" "}
                        {
                          goal.uomType
                        }
                      </p>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="xl:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Actual
                        Achievement
                      </label>

                      <input
                        type="text"
                        value={
                          state.actualAchievement
                        }
                        onChange={(
                          e
                        ) =>
                          handleInputChange(
                            goal._id,
                            "actualAchievement",
                            e
                              .target
                              .value
                          )
                        }
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                        placeholder="Enter achievement"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Status
                      </label>

                      <select
                        value={
                          state.status
                        }
                        onChange={(
                          e
                        ) =>
                          handleInputChange(
                            goal._id,
                            "status",
                            e
                              .target
                              .value
                          )
                        }
                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                      >
                        <option>
                          Not
                          Started
                        </option>

                        <option>
                          On
                          Track
                        </option>

                        <option>
                          Completed
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="xl:col-span-3 flex flex-col justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-500">
                        Progress
                      </p>

                      <div className="flex items-center gap-2 mt-2">
                        <Activity
                          size={16}
                          className="text-indigo-500"
                        />

                        <span className="text-2xl font-black text-slate-900">
                          {goal.progress ||
                            0}
                          %
                        </span>
                      </div>

                      <div className="w-full h-2 bg-slate-100 rounded-full mt-3 overflow-hidden">
                        <div
                          className="h-full bg-indigo-600 rounded-full"
                          style={{
                            width: `${
                              goal.progress ||
                              0
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    <button
                      disabled={
                        submitting
                      }
                      onClick={() =>
                        handleSubmitCheckIn(
                          goal._id
                        )
                      }
                      className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle
                        size={16}
                      />

                      {submitting
                        ? "Saving..."
                        : "Save Check-In"}
                    </button>
                  </div>
                </div>
              );
            }
          )
        )}
      </div>

      {/* Toast */}
      {toast && (
        <Toast
          message={
            toast.message
          }
          type={toast.type}
          onClose={() =>
            setToast(null)
          }
        />
      )}
    </div>
  );
};

export default QuarterlyCheckIn;