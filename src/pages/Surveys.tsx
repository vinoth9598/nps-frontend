import { useEffect, useState } from "react";

import {
  ClipboardList,
  RefreshCw,
  Search,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

import { motion, type Variants } from "framer-motion";

import type { Survey } from "../types";
import { getSurveys } from "../services/surveyService";

const Surveys = () => {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [filteredSurveys, setFilteredSurveys] =
    useState<Survey[]>([]);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // --------------------------------
  // Load Surveys
  // --------------------------------

  const loadSurveys = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getSurveys();

      setSurveys(data);
      setFilteredSurveys(data);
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

  // --------------------------------
  // Search
  // --------------------------------

  useEffect(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      setFilteredSurveys(surveys);
      return;
    }

    const filtered = surveys.filter(
      (survey) =>
        survey.title
          .toLowerCase()
          .includes(value) ||
        survey.question
          .toLowerCase()
          .includes(value)
    );

    setFilteredSurveys(filtered);
  }, [search, surveys]);

  // --------------------------------
  // Animation Variants
  // --------------------------------

  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 25,
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // --------------------------------
  // UI
  // --------------------------------

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="
        relative
        min-h-screen
        -m-4 sm:-m-6
        overflow-hidden
        bg-gradient-to-br
        from-slate-950
        via-indigo-950
        to-purple-950
        px-4
        py-6
        sm:px-6
        lg:px-8
      "
    >

      {/* ================================= */}
      {/* Animated Background */}
      {/* ================================= */}

      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, -50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          absolute
          -left-32
          -top-32
          h-96
          w-96
          rounded-full
          bg-indigo-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, -70, 0],
          y: [0, 60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          absolute
          -right-32
          top-40
          h-96
          w-96
          rounded-full
          bg-purple-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          absolute
          bottom-0
          left-1/3
          h-80
          w-80
          rounded-full
          bg-blue-500/10
          blur-3xl
        "
      />

      {/* ================================= */}
      {/* Main Content */}
      {/* ================================= */}

      <div className="relative z-10 mx-auto max-w-7xl space-y-6">

        {/* ================================= */}
        {/* Header */}
        {/* ================================= */}

        <motion.div
          variants={itemVariants}
          className="
            flex
            flex-col
            gap-4
            rounded-2xl
            border
            border-white/10
            bg-white/10
            p-5
            shadow-xl
            backdrop-blur-xl
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <div className="flex items-center gap-3">

            <motion.div
              whileHover={{
                scale: 1.1,
                rotate: 5,
              }}
              className="
                rounded-xl
                bg-gradient-to-br
                from-indigo-500
                to-purple-600
                p-3
                text-white
                shadow-lg
                shadow-indigo-500/30
              "
            >
              <ClipboardList size={24} />
            </motion.div>

            <div>

              <h1 className="text-2xl font-bold text-white sm:text-3xl">
                Surveys
              </h1>

              <p className="mt-1 text-sm text-indigo-200">
                Share your feedback and rate your experience.
              </p>

            </div>

          </div>

          {/* Refresh */}

          <motion.button
            type="button"
            onClick={loadSurveys}
            disabled={loading}
            whileHover={
              !loading
                ? {
                    scale: 1.04,
                    y: -2,
                  }
                : {}
            }
            whileTap={
              !loading
                ? {
                    scale: 0.95,
                  }
                : {}
            }
            className="
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-white/10
              bg-white/10
              px-4
              py-2.5
              text-sm
              font-medium
              text-white
              backdrop-blur-md
              transition
              hover:bg-white/20
              disabled:cursor-not-allowed
              disabled:opacity-50
              sm:w-auto
            "
          >

            <RefreshCw
              size={17}
              className={
                loading
                  ? "animate-spin"
                  : ""
              }
            />

            Refresh

          </motion.button>

        </motion.div>

        {/* ================================= */}
        {/* Search */}
        {/* ================================= */}

        <motion.div
          variants={itemVariants}
          className="relative"
        >

          <Search
            size={19}
            className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-indigo-300
            "
          />

          <motion.input
            whileFocus={{
              scale: 1.01,
            }}
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search surveys..."
            className="
              w-full
              rounded-2xl
              border
              border-white/10
              bg-white/10
              py-3.5
              pl-11
              pr-4
              text-sm
              text-white
              outline-none
              shadow-xl
              backdrop-blur-xl
              transition
              placeholder:text-indigo-200/60
              focus:border-indigo-400/40
              focus:bg-white/15
              focus:ring-2
              focus:ring-indigo-500/20
            "
          />

        </motion.div>

        {/* Search Result Count */}

        {!loading && !error && (
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-between"
          >

            <p className="text-sm text-indigo-200">
              {filteredSurveys.length}{" "}
              {filteredSurveys.length === 1
                ? "survey"
                : "surveys"}{" "}
              available
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="
                  text-xs
                  font-medium
                  text-indigo-300
                  transition
                  hover:text-white
                "
              >
                Clear search
              </button>
            )}

          </motion.div>
        )}

        {/* ================================= */}
        {/* Error */}
        {/* ================================= */}

        {error && (
          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="
              rounded-2xl
              border
              border-red-400/20
              bg-red-500/10
              px-4
              py-4
              text-sm
              text-red-300
              backdrop-blur-xl
            "
          >
            {error}
          </motion.div>
        )}

        {/* ================================= */}
        {/* Loading */}
        {/* ================================= */}

        {loading && (
          <div
            className="
              grid
              grid-cols-1
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >

            {[1, 2, 3, 4, 5, 6].map(
              (item) => (
                <motion.div
                  key={item}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: item * 0.08,
                  }}
                  className="
                    h-64
                    animate-pulse
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/10
                  "
                />
              )
            )}

          </div>
        )}

        {/* ================================= */}
        {/* Empty */}
        {/* ================================= */}

        {!loading &&
          !error &&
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
              className="
                rounded-3xl
                border
                border-dashed
                border-white/20
                bg-white/10
                px-6
                py-14
                text-center
                shadow-xl
                backdrop-blur-xl
              "
            >

              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="
                  mx-auto
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-indigo-500/20
                  text-indigo-300
                "
              >
                <ClipboardList size={35} />
              </motion.div>

              <h2 className="mt-5 text-lg font-semibold text-white">
                No surveys found
              </h2>

              <p className="mt-2 text-sm text-indigo-200">
                Try another search or check back later.
              </p>

            </motion.div>
          )}

        {/* ================================= */}
        {/* Survey Cards */}
        {/* ================================= */}

        {!loading &&
          filteredSurveys.length > 0 && (
            <motion.div
              variants={containerVariants}
              className="
                grid
                grid-cols-1
                gap-5
                sm:grid-cols-2
                lg:grid-cols-3
              "
            >

              {filteredSurveys.map(
                (survey) => (
                  <motion.div
                    key={survey._id}
                    variants={itemVariants}
                    whileHover={{
                      y: -8,
                      scale: 1.015,
                    }}
                    className="
                      group
                      flex
                      h-full
                      flex-col
                      overflow-hidden
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/10
                      p-5
                      shadow-xl
                      backdrop-blur-xl
                      transition
                      hover:border-indigo-400/20
                      hover:bg-white/15
                      sm:p-6
                    "
                  >

                    {/* Top */}

                    <div className="flex items-center justify-between">

                      <motion.span
                        whileHover={{
                          scale: 1.05,
                        }}
                        className="
                          inline-flex
                          items-center
                          gap-1.5
                          rounded-full
                          border
                          border-green-400/20
                          bg-green-500/10
                          px-3
                          py-1
                          text-xs
                          font-semibold
                          text-green-400
                        "
                      >

                        <span
                          className="
                            h-1.5
                            w-1.5
                            rounded-full
                            bg-green-400
                            shadow-lg
                            shadow-green-400/50
                          "
                        />

                        {survey.isActive
                          ? "Active"
                          : "Inactive"}

                      </motion.span>

                      <motion.div
                        whileHover={{
                          scale: 1.15,
                          rotate: 8,
                        }}
                        className="
                          rounded-xl
                          bg-indigo-500/10
                          p-2.5
                          text-indigo-300
                        "
                      >
                        <ClipboardList
                          size={20}
                        />
                      </motion.div>

                    </div>

                    {/* Content */}

                    <div className="mt-5 flex-1">

                      <div className="mb-3 flex items-center gap-2">

                        <Sparkles
                          size={15}
                          className="
                            text-purple-400
                          "
                        />

                        <span className="text-xs font-medium text-purple-300">
                          Customer Survey
                        </span>

                      </div>

                      <h2
                        className="
                          line-clamp-2
                          text-lg
                          font-semibold
                          text-white
                        "
                      >
                        {survey.title}
                      </h2>

                      <p
                        className="
                          mt-3
                          line-clamp-3
                          text-sm
                          leading-6
                          text-indigo-100
                        "
                      >
                        {survey.question}
                      </p>

                      {survey.description && (
                        <p
                          className="
                            mt-3
                            line-clamp-2
                            text-xs
                            leading-5
                            text-indigo-200/70
                          "
                        >
                          {survey.description}
                        </p>
                      )}

                    </div>

                    {/* Action */}

                    <Link
                      to={`/surveys/${survey._id}`}
                      className="
                        mt-6
                        flex
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-gradient-to-r
                        from-indigo-500
                        to-purple-600
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        shadow-lg
                        shadow-indigo-500/20
                        transition
                        hover:from-indigo-400
                        hover:to-purple-500
                      "
                    >

                      Take Survey

                      <motion.span
                        className="flex"
                        initial={{
                          x: 0,
                        }}
                        whileHover={{
                          x: 5,
                        }}
                      >
                        <ArrowRight
                          size={17}
                        />
                      </motion.span>

                    </Link>

                  </motion.div>
                )
              )}

            </motion.div>
          )}

      </div>
    </motion.div>
  );
};

export default Surveys;