import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Power,
  BarChart3,
  X,
  ClipboardList,
  Search,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  getSurveys,
  createSurvey,
  updateSurvey,
  deleteSurvey,
  type Survey,
} from "../services/surveyService";

const AdminSurveys = () => {
  const navigate = useNavigate();

  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState("");

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");

  // ================= LOAD SURVEYS =================

  const loadSurveys = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getSurveys();

      setSurveys(data);
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Unable to load surveys."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSurveys();
  }, []);

  // ================= FORM =================

  const resetForm = () => {
    setTitle("");
    setQuestion("");
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!title.trim() || !question.trim()) {
      setError(
        "Title and question are required."
      );
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await updateSurvey(editingId, {
          title: title.trim(),
          question: question.trim(),
        });
      } else {
        await createSurvey({
          title: title.trim(),
          question: question.trim(),
        });
      }

      resetForm();
      await loadSurveys();
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Unable to save survey."
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= EDIT =================

  const handleEdit = (survey: Survey) => {
    setEditingId(survey._id);
    setTitle(survey.title);
    setQuestion(survey.question);
    setShowForm(true);
    setError("");
  };

  // ================= DELETE =================

  const handleDelete = async (
    id: string
  ) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this survey?"
    );

    if (!confirmed) return;

    try {
      await deleteSurvey(id);
      await loadSurveys();
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Unable to delete survey."
      );
    }
  };

  // ================= TOGGLE =================

  const handleToggle = async (
    survey: Survey
  ) => {
    try {
      await updateSurvey(survey._id, {
        title: survey.title,
        question: survey.question,
      });

      await loadSurveys();
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Unable to update survey."
      );
    }
  };

  // ================= SEARCH =================

  const filteredSurveys = surveys.filter(
    (survey) =>
      survey.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      survey.question
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="relative min-h-[calc(100vh-68px)] overflow-hidden bg-slate-50">

      {/* ================= BACKGROUND GLOW ================= */}

      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-400/10 blur-[100px]"
      />

      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-blue-400/10 blur-[100px]"
      />

      {/* ================= CONTENT ================= */}

      <div className="relative mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: -25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
        >
          {/* Title */}
          <div className="flex items-center gap-4">

            <motion.div
              initial={{
                scale: 0,
                rotate: -15,
              }}
              animate={{
                scale: 1,
                rotate: 0,
              }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
              }}
              className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20 sm:flex"
            >
              <ClipboardList size={23} />
            </motion.div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Survey Management
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Create, manage and analyze your NPS surveys.
              </p>
            </div>
          </div>

          {/* Create button */}
          <motion.button
            whileHover={{
              scale: 1.03,
              y: -2,
            }}
            whileTap={{
              scale: 0.97,
            }}
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:shadow-xl"
          >
            <Plus size={18} />
            Create Survey
          </motion.button>
        </motion.div>

        {/* ================= ERROR ================= */}

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{
                opacity: 0,
                y: -10,
                height: 0,
              }}
              animate={{
                opacity: 1,
                y: 0,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                y: -10,
                height: 0,
              }}
              className="overflow-hidden"
            >
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= FORM ================= */}

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{
                opacity: 0,
                y: -20,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -20,
                scale: 0.98,
              }}
              transition={{
                duration: 0.3,
              }}
              className="overflow-hidden rounded-3xl border border-purple-100 bg-white p-5 shadow-xl shadow-purple-100/50 sm:p-7"
            >

              {/* Form header */}
              <div className="mb-6 flex items-center justify-between">

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingId
                      ? "Edit Survey"
                      : "Create Survey"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {editingId
                      ? "Update your survey information."
                      : "Create a new NPS survey for your customers."}
                  </p>
                </div>

                <motion.button
                  whileHover={{
                    rotate: 90,
                    scale: 1.1,
                  }}
                  whileTap={{
                    scale: 0.9,
                  }}
                  onClick={resetForm}
                  className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* Title */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Survey Title
                  </label>

                  <input
                    type="text"
                    value={title}
                    onChange={(e) =>
                      setTitle(e.target.value)
                    }
                    placeholder="Customer Satisfaction Survey"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-gray-300 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/10"
                  />
                </div>

                {/* Question */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Question
                  </label>

                  <textarea
                    value={question}
                    onChange={(e) =>
                      setQuestion(e.target.value)
                    }
                    rows={4}
                    placeholder="How likely are you to recommend our service?"
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-gray-300 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/10"
                  />
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3 sm:flex-row">

                  <motion.button
                    type="submit"
                    disabled={saving}
                    whileHover={
                      !saving
                        ? {
                            scale: 1.02,
                          }
                        : {}
                    }
                    whileTap={
                      !saving
                        ? {
                            scale: 0.98,
                          }
                        : {}
                    }
                    className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                      ? "Update Survey"
                      : "Create Survey"}
                  </motion.button>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= SEARCH ================= */}

        {!loading && surveys.length > 0 && (
          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2,
            }}
            className="relative max-w-md"
          >
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search surveys..."
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-500/10"
            />
          </motion.div>
        )}

        {/* ================= LOADING ================= */}

        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: item * 0.1,
                }}
                className="h-40 animate-pulse rounded-3xl bg-gray-200"
              />
            ))}
          </div>
        )}

        {/* ================= EMPTY ================= */}

        {!loading &&
          filteredSurveys.length === 0 && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              className="rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
                <ClipboardList size={25} />
              </div>

              <h3 className="font-semibold text-gray-900">
                No surveys found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {search
                  ? "Try another search term."
                  : "Create your first NPS survey to get started."}
              </p>
            </motion.div>
          )}

        {/* ================= SURVEY LIST ================= */}

        {!loading &&
          filteredSurveys.length > 0 && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                  },
                },
              }}
              className="space-y-4"
            >

              {filteredSurveys.map((survey) => (
                <motion.div
                  key={survey._id}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 20,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  whileHover={{
                    y: -3,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="group rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/40 sm:p-6"
                >

                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    {/* ================= INFORMATION ================= */}

                    <div className="min-w-0 flex-1">

                      <div className="flex flex-wrap items-center gap-3">

                        <h2 className="text-lg font-bold text-gray-900">
                          {survey.title}
                        </h2>

                        {/* Status */}
                        <motion.span
                          animate={{
                            scale: [1, 1.03, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                          }}
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            survey.isActive
                              ? "bg-green-50 text-green-700 ring-1 ring-green-100"
                              : "bg-gray-100 text-gray-500 ring-1 ring-gray-200"
                          }`}
                        >
                          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current" />

                          {survey.isActive
                            ? "Active"
                            : "Inactive"}
                        </motion.span>
                      </div>

                      <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-500">
                        {survey.question}
                      </p>
                    </div>

                    {/* ================= ACTIONS ================= */}

                    <div className="flex flex-wrap gap-2">

                      {/* NPS */}
                      <motion.button
                        whileHover={{
                          scale: 1.04,
                          y: -2,
                        }}
                        whileTap={{
                          scale: 0.96,
                        }}
                        onClick={() =>
                          navigate(
                            `/nps-dashboard/${survey._id}`
                          )
                        }
                        className="flex items-center gap-2 rounded-xl border border-purple-200 bg-purple-50 px-3 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-100"
                      >
                        <BarChart3 size={16} />
                        NPS
                      </motion.button>

                      {/* Edit */}
                      <motion.button
                        whileHover={{
                          scale: 1.04,
                          y: -2,
                        }}
                        whileTap={{
                          scale: 0.96,
                        }}
                        onClick={() =>
                          handleEdit(survey)
                        }
                        className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={16} />
                        Edit
                      </motion.button>

                      {/* Toggle */}
                      <motion.button
                        whileHover={{
                          scale: 1.04,
                          y: -2,
                        }}
                        whileTap={{
                          scale: 0.96,
                        }}
                        onClick={() =>
                          handleToggle(survey)
                        }
                        className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600"
                      >
                        <Power size={16} />

                        {survey.isActive
                          ? "Deactivate"
                          : "Activate"}
                      </motion.button>

                      {/* Delete */}
                      <motion.button
                        whileHover={{
                          scale: 1.04,
                          y: -2,
                        }}
                        whileTap={{
                          scale: 0.96,
                        }}
                        onClick={() =>
                          handleDelete(survey._id)
                        }
                        className="flex items-center gap-2 rounded-xl border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                        Delete
                      </motion.button>

                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
      </div>
    </div>
  );
};

export default AdminSurveys;