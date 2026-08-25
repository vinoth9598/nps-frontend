import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

import {
  BarChart3,
  Users,
  TrendingUp,
  ThumbsUp,
  Minus,
  ThumbsDown,
  RefreshCw,
} from "lucide-react";

import {
  getNPSScore,
  type NPSData,
} from "../services/responseService";

const NpsDashboard = () => {
  const { surveyId } = useParams<{ surveyId: string }>();

  const [data, setData] = useState<NPSData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    if (!surveyId) return;

    try {
      setLoading(true);
      setError("");

      const result = await getNPSScore(surveyId);

      setData(result);
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Unable to load NPS data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, [surveyId]);

  // --------------------------------
  // Missing Survey ID
  // --------------------------------

  if (!surveyId) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600"
      >
        Survey ID is missing
      </motion.div>
    );
  }

  // --------------------------------
  // Loading
  // --------------------------------

  if (loading) {
    return (
      <div
        className="
          min-h-screen
          -m-4 sm:-m-6
          px-4 py-6 sm:px-6
          bg-gradient-to-br
          from-indigo-50
          via-white
          to-purple-50
        "
      >
        <div className="mx-auto max-w-7xl space-y-6">

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-10 w-64 animate-pulse rounded-xl bg-gray-200"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: item * 0.1,
                }}
                className="h-32 animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>

        </div>
      </div>
    );
  }

  // --------------------------------
  // Error
  // --------------------------------

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="
          rounded-2xl
          border border-red-200
          bg-red-50
          p-5
          text-sm
          text-red-600
        "
      >
        {error}
      </motion.div>
    );
  }

  if (!data) {
    return null;
  }

  // --------------------------------
  // Animation Variants
  // --------------------------------

  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="
        min-h-screen
        -m-4 sm:-m-6
        px-4 py-6
        sm:px-6
        lg:px-8
        bg-gradient-to-br
        from-indigo-50
        via-white
        to-purple-50
      "
    >
      <div className="mx-auto max-w-7xl space-y-6">

        {/* -------------------------------- */}
        {/* Header */}
        {/* -------------------------------- */}

        <motion.div
          variants={itemVariants}
          className="
            flex flex-col gap-4
            rounded-2xl
            border border-white/70
            bg-white/80
            p-5
            shadow-sm
            backdrop-blur-md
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
              whileTap={{
                scale: 0.95,
              }}
              className="
                rounded-xl
                bg-gradient-to-br
                from-indigo-600
                to-purple-600
                p-3
                text-white
                shadow-lg
                shadow-indigo-200
              "
            >
              <BarChart3 size={24} />
            </motion.div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                NPS Dashboard
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                {data.surveyTitle}
              </p>
            </div>

          </div>

          <motion.button
            whileHover={{
              scale: 1.03,
              y: -2,
            }}
            whileTap={{
              scale: 0.96,
            }}
            onClick={loadDashboard}
            className="
              flex items-center
              justify-center
              gap-2
              rounded-xl
              border border-gray-200
              bg-white
              px-4 py-2.5
              text-sm
              font-medium
              text-gray-700
              shadow-sm
              transition
              hover:bg-indigo-50
              hover:text-indigo-700
              hover:border-indigo-200
            "
          >
            <RefreshCw size={17} />
            Refresh
          </motion.button>

        </motion.div>

        {/* -------------------------------- */}
        {/* Main NPS Score */}
        {/* -------------------------------- */}

        <motion.div
          variants={itemVariants}
          whileHover={{
            y: -4,
            boxShadow:
              "0 20px 40px rgba(79, 70, 229, 0.12)",
          }}
          className="
            relative
            overflow-hidden
            rounded-3xl
            border border-indigo-100
            bg-gradient-to-br
            from-indigo-600
            via-purple-600
            to-fuchsia-600
            p-8
            text-white
            shadow-lg
            sm:p-10
          "
        >

          {/* Decorative circles */}

          <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              -right-16
              -top-16
              h-40
              w-40
              rounded-full
              bg-white/10
            "
          />

          <motion.div
            animate={{
              x: [0, -25, 0],
              y: [0, 20, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute
              -bottom-20
              -left-10
              h-44
              w-44
              rounded-full
              bg-white/10
            "
          />

          <div className="relative text-center">

            <p className="text-sm font-medium text-indigo-100">
              Net Promoter Score
            </p>

            <motion.p
              initial={{
                opacity: 0,
                scale: 0.5,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.8,
                type: "spring",
              }}
              className="mt-3 text-7xl font-bold tracking-tight sm:text-8xl"
            >
              {data.npsScore}
            </motion.p>

            <p className="mt-2 text-sm text-indigo-100">
              Based on {data.totalResponses} responses
            </p>

          </div>

        </motion.div>

        {/* -------------------------------- */}
        {/* Statistics */}
        {/* -------------------------------- */}

        <motion.div
          variants={containerVariants}
          className="
            grid
            grid-cols-1
            gap-4
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >

          {/* Total */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="
              group
              rounded-2xl
              border border-indigo-100
              bg-white/90
              p-5
              shadow-sm
              backdrop-blur
              transition
              hover:shadow-xl
            "
          >

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Total Responses
                </p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 text-3xl font-bold text-gray-900"
                >
                  {data.totalResponses}
                </motion.p>
              </div>

              <motion.div
                whileHover={{
                  rotate: 8,
                  scale: 1.1,
                }}
                className="rounded-xl bg-indigo-50 p-3"
              >
                <Users
                  size={22}
                  className="text-indigo-600"
                />
              </motion.div>

            </div>

          </motion.div>

          {/* Promoters */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="
              group
              rounded-2xl
              border border-green-100
              bg-white/90
              p-5
              shadow-sm
              transition
              hover:shadow-xl
            "
          >

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Promoters
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {data.promoters}
                </p>

                <p className="mt-1 text-xs text-green-600">
                  {data.promoterPercentage}%
                </p>
              </div>

              <motion.div
                whileHover={{
                  scale: 1.15,
                  rotate: -8,
                }}
                className="rounded-xl bg-green-50 p-3"
              >
                <ThumbsUp
                  size={22}
                  className="text-green-600"
                />
              </motion.div>

            </div>

          </motion.div>

          {/* Passives */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="
              group
              rounded-2xl
              border border-yellow-100
              bg-white/90
              p-5
              shadow-sm
              transition
              hover:shadow-xl
            "
          >

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Passives
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {data.passives}
                </p>

                <p className="mt-1 text-xs text-yellow-600">
                  {data.passivePercentage}%
                </p>
              </div>

              <motion.div
                whileHover={{
                  scale: 1.15,
                  rotate: 8,
                }}
                className="rounded-xl bg-yellow-50 p-3"
              >
                <Minus
                  size={22}
                  className="text-yellow-600"
                />
              </motion.div>

            </div>

          </motion.div>

          {/* Detractors */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="
              group
              rounded-2xl
              border border-red-100
              bg-white/90
              p-5
              shadow-sm
              transition
              hover:shadow-xl
            "
          >

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Detractors
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {data.detractors}
                </p>

                <p className="mt-1 text-xs text-red-600">
                  {data.detractorPercentage}%
                </p>
              </div>

              <motion.div
                whileHover={{
                  scale: 1.15,
                  rotate: -8,
                }}
                className="rounded-xl bg-red-50 p-3"
              >
                <ThumbsDown
                  size={22}
                  className="text-red-600"
                />
              </motion.div>

            </div>

          </motion.div>

        </motion.div>

        {/* -------------------------------- */}
        {/* Distribution */}
        {/* -------------------------------- */}

        <motion.div
          variants={itemVariants}
          className="
            rounded-2xl
            border border-white/70
            bg-white/90
            p-6
            shadow-sm
            backdrop-blur
            sm:p-7
          "
        >

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-indigo-50 p-2">
              <TrendingUp
                size={20}
                className="text-indigo-600"
              />
            </div>

            <h2 className="text-lg font-semibold text-gray-900">
              Response Distribution
            </h2>

          </div>

          <div className="mt-6 space-y-6">

            {/* Promoters */}

            <div>

              <div className="mb-2 flex justify-between text-sm">

                <span className="font-medium text-gray-700">
                  Promoters
                </span>

                <span className="font-semibold text-green-600">
                  {data.promoterPercentage}%
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-gray-100">

                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${data.promoterPercentage}%`,
                  }}
                  transition={{
                    duration: 1,
                    ease: "easeOut",
                  }}
                  className="
                    h-full
                    rounded-full
                    bg-gradient-to-r
                    from-green-400
                    to-green-600
                  "
                />

              </div>

            </div>

            {/* Passives */}

            <div>

              <div className="mb-2 flex justify-between text-sm">

                <span className="font-medium text-gray-700">
                  Passives
                </span>

                <span className="font-semibold text-yellow-600">
                  {data.passivePercentage}%
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-gray-100">

                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${data.passivePercentage}%`,
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.2,
                    ease: "easeOut",
                  }}
                  className="
                    h-full
                    rounded-full
                    bg-gradient-to-r
                    from-yellow-300
                    to-yellow-500
                  "
                />

              </div>

            </div>

            {/* Detractors */}

            <div>

              <div className="mb-2 flex justify-between text-sm">

                <span className="font-medium text-gray-700">
                  Detractors
                </span>

                <span className="font-semibold text-red-600">
                  {data.detractorPercentage}%
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-gray-100">

                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${data.detractorPercentage}%`,
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.4,
                    ease: "easeOut",
                  }}
                  className="
                    h-full
                    rounded-full
                    bg-gradient-to-r
                    from-red-400
                    to-red-600
                  "
                />

              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </motion.div>
  );
};

export default NpsDashboard;