import { useEffect, useState } from "react";
import {
  ClipboardCheck,
  RefreshCw,
  MessageSquare,
  CalendarDays,
  Award,
} from "lucide-react";
import { useLocation } from "react-router-dom";

import { getMyResponses } from "../services/responseService";

import type { MyResponses } from "../types";

const MyResponse = () => {
  const location = useLocation();

  const [responses, setResponses] = useState<MyResponses[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [success, setSuccess] = useState(
    location.state?.success || ""
  );

  const loadResponses = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyResponses();

      setResponses(data.responses || []);
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Unable to load your responses."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResponses();
  }, []);

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess("");
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [success]);

  const getCategoryStyle = (
    category: MyResponses["category"]
  ) => {
    if (category === "Promoter") {
      return "bg-green-50 text-green-700 border-green-200";
    }

    if (category === "Passive") {
      return "bg-yellow-50 text-yellow-700 border-yellow-200";
    }

    return "bg-red-50 text-red-700 border-red-200";
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div
      className="
        min-h-screen
        -m-4 sm:-m-6
        px-4 py-6 sm:px-6 lg:px-8
        bg-gradient-to-br
        from-slate-50
        via-blue-50
        to-indigo-50
      "
    >
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div
          className="
            flex flex-col gap-4
            rounded-2xl
            border border-white/70
            bg-white/80
            p-5
            shadow-sm
            backdrop-blur-sm
            transition-all duration-500
            hover:shadow-md
            sm:flex-row sm:items-center sm:justify-between
          "
        >
          <div className="animate-[fadeIn_0.6s_ease-out]">
            <div className="flex items-center gap-3">

              <div
                className="
                  rounded-xl
                  bg-gradient-to-br
                  from-indigo-600
                  to-purple-600
                  p-2.5
                  text-white
                  shadow-lg
                  shadow-indigo-200
                  transition-all duration-300
                  hover:scale-110
                  hover:rotate-3
                "
              >
                <ClipboardCheck size={22} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  My Responses
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  View your submitted survey responses.
                </p>
              </div>

            </div>
          </div>

          <button
            type="button"
            onClick={loadResponses}
            disabled={loading}
            className="
              flex w-full items-center justify-center gap-2
              rounded-xl
              border border-gray-200
              bg-white
              px-4 py-2.5
              text-sm font-medium text-gray-700
              shadow-sm
              transition-all duration-300
              hover:-translate-y-0.5
              hover:border-indigo-300
              hover:bg-indigo-50
              hover:text-indigo-700
              hover:shadow-md
              active:scale-95
              disabled:cursor-not-allowed
              disabled:opacity-50
              sm:w-auto
            "
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />

            Refresh
          </button>
        </div>

        {/* Success */}
        {success && (
          <div
            className="
              animate-[slideDown_0.5s_ease-out]
              rounded-xl
              border border-green-200
              bg-green-50
              px-4 py-3
              text-sm font-medium text-green-700
              shadow-sm
            "
          >
            {success}
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            className="
              animate-[slideDown_0.5s_ease-out]
              rounded-xl
              border border-red-200
              bg-red-50
              px-4 py-3
              text-sm text-red-600
              shadow-sm
            "
          >
            {error}
          </div>
        )}

        {/* Summary */}
        {!loading && !error && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

            {/* Total */}
            <div
              className="
                group
                animate-[fadeUp_0.5s_ease-out]
                rounded-2xl
                border border-white/70
                bg-white/90
                p-5
                shadow-sm
                backdrop-blur-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl
              "
            >
              <div className="flex items-center gap-3">

                <div
                  className="
                    rounded-xl
                    bg-indigo-50
                    p-2.5
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                >
                  <ClipboardCheck
                    size={20}
                    className="text-indigo-600"
                  />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Total Responses
                  </p>

                  <p className="text-2xl font-bold text-gray-900">
                    {responses.length}
                  </p>
                </div>

              </div>
            </div>

            {/* Promoters */}
            <div
              className="
                group
                animate-[fadeUp_0.7s_ease-out]
                rounded-2xl
                border border-white/70
                bg-white/90
                p-5
                shadow-sm
                backdrop-blur-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl
              "
            >
              <div className="flex items-center gap-3">

                <div
                  className="
                    rounded-xl
                    bg-green-50
                    p-2.5
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                >
                  <Award
                    size={20}
                    className="text-green-600"
                  />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Promoters
                  </p>

                  <p className="text-2xl font-bold text-gray-900">
                    {
                      responses.filter(
                        (item) =>
                          item.category === "Promoter"
                      ).length
                    }
                  </p>
                </div>

              </div>
            </div>

            {/* Average */}
            <div
              className="
                group
                animate-[fadeUp_0.9s_ease-out]
                rounded-2xl
                border border-white/70
                bg-white/90
                p-5
                shadow-sm
                backdrop-blur-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl
              "
            >
              <div className="flex items-center gap-3">

                <div
                  className="
                    rounded-xl
                    bg-yellow-50
                    p-2.5
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                >
                  <Award
                    size={20}
                    className="text-yellow-600"
                  />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Average Score
                  </p>

                  <p className="text-2xl font-bold text-gray-900">
                    {responses.length > 0
                      ? (
                          responses.reduce(
                            (sum, item) =>
                              sum + item.score,
                            0
                          ) / responses.length
                        ).toFixed(1)
                      : "0.0"}
                  </p>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="space-y-4">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="
                  h-48
                  animate-pulse
                  rounded-2xl
                  border border-white
                  bg-white/70
                  shadow-sm
                "
              />
            ))}

          </div>
        )}

        {/* Empty */}
        {!loading &&
          !error &&
          responses.length === 0 && (
            <div
              className="
                animate-[fadeUp_0.6s_ease-out]
                rounded-2xl
                border
                border-dashed
                border-gray-300
                bg-white/80
                px-6 py-14
                text-center
                shadow-sm
                backdrop-blur-sm
              "
            >
              <div
                className="
                  mx-auto
                  flex h-16 w-16
                  items-center justify-center
                  rounded-full
                  bg-indigo-50
                  animate-bounce
                "
              >
                <ClipboardCheck
                  size={32}
                  className="text-indigo-500"
                />
              </div>

              <h2 className="mt-4 text-lg font-semibold text-gray-900">
                No responses yet
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Complete a survey to see your response here.
              </p>
            </div>
          )}

        {/* Responses */}
        {!loading &&
          responses.length > 0 && (
            <div className="space-y-4">

              {responses.map((item, index) => (
                <div
                  key={item._id}
                  style={{
                    animationDelay: `${index * 120}ms`,
                  }}
                  className="
                    group
                    animate-[fadeUp_0.6s_ease-out_both]
                    rounded-2xl
                    border border-white/80
                    bg-white/90
                    p-5
                    shadow-sm
                    backdrop-blur-sm
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-indigo-200
                    hover:shadow-xl
                    sm:p-6
                  "
                >

                  {/* Top */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                    <div className="flex gap-3">

                      <div
                        className="
                          hidden
                          rounded-xl
                          bg-gradient-to-br
                          from-indigo-50
                          to-purple-50
                          p-3
                          transition-all duration-300
                          group-hover:scale-110
                          sm:block
                        "
                      >
                        <ClipboardCheck
                          size={22}
                          className="text-indigo-600"
                        />
                      </div>

                      <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                          {item.survey?.title || "Survey"}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                          {item.survey?.question}
                        </p>
                      </div>

                    </div>

                    {/* Category */}
                    <span
                      className={`
                        w-fit rounded-full border
                        px-3 py-1
                        text-xs font-semibold
                        transition-transform duration-300
                        group-hover:scale-105
                        ${getCategoryStyle(item.category)}
                      `}
                    >
                      {item.category}
                    </span>

                  </div>

                  {/* Details */}
                  <div
                    className="
                      mt-5
                      grid grid-cols-1
                      gap-4
                      border-t border-gray-100
                      pt-5
                      sm:grid-cols-3
                    "
                  >

                    {/* Score */}
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-gray-100 p-2">
                        <Award
                          size={18}
                          className="text-gray-700"
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">
                          Score
                        </p>

                        <p className="text-lg font-bold text-gray-900">
                          {item.score}/10
                        </p>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-gray-100 p-2">
                        <CalendarDays
                          size={18}
                          className="text-gray-700"
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">
                          Submitted
                        </p>

                        <p className="text-sm font-semibold text-gray-900">
                          {formatDate(item.createdAt)}
                        </p>
                      </div>
                    </div>

                    {/* Feedback */}
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-gray-100 p-2">
                        <MessageSquare
                          size={18}
                          className="text-gray-700"
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">
                          Feedback
                        </p>

                        <p className="text-sm font-semibold text-gray-900">
                          {item.feedback
                            ? "Provided"
                            : "No feedback"}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Feedback text */}
                  {item.feedback && (
                    <div
                      className="
                        mt-5
                        rounded-xl
                        border border-indigo-100
                        bg-gradient-to-r
                        from-indigo-50
                        to-purple-50
                        p-4
                        transition-all duration-300
                        group-hover:from-indigo-100
                        group-hover:to-purple-100
                      "
                    >
                      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-400">
                        Your Feedback
                      </p>

                      <p className="mt-2 text-sm leading-6 text-gray-700">
                        {item.feedback}
                      </p>
                    </div>
                  )}

                </div>
              ))}

            </div>
          )}

      </div>

      {/* Custom animations */}
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-15px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

export default MyResponse;