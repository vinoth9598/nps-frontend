import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle,
  ClipboardList,
  Sparkles,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import { motion, type Variants } from "framer-motion";

import type { Survey } from "../types";
import { getSurveyById } from "../services/surveyService";

const TakeSurvey = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [survey, setSurvey] =
    useState<Survey | null>(null);

  const [score, setScore] =
    useState<number | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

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
        staggerChildren: 0.12,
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
  // Load Survey
  // --------------------------------

  useEffect(() => {
    const loadSurvey = async () => {
      if (!id) {
        setError("Invalid survey");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data =
          await getSurveyById(id);

        if (!data.isActive) {
          setError(
            "This survey is no longer active."
          );
          return;
        }

        setSurvey(data);
      } catch (error: any) {
        setError(
          error.response?.data?.message ||
            "Unable to load survey."
        );
      } finally {
        setLoading(false);
      }
    };

    loadSurvey();
  }, [id]);

  // --------------------------------
  // Category
  // --------------------------------

  const getCategory = (value: number) => {
    if (value <= 6) {
      return "Detractor";
    }

    if (value <= 8) {
      return "Passive";
    }

    return "Promoter";
  };

  // --------------------------------
  // Continue
  // --------------------------------

  const handleContinue = () => {
    if (score === null) {
      setError(
        "Please select a score before continuing."
      );
      return;
    }

    navigate(`/surveys/${id}/submit`, {
      state: {
        survey,
        score,
      },
    });
  };

  // --------------------------------
  // Loading
  // --------------------------------

  if (loading) {
    return (
      <div
        className="
          relative
          -m-4
          min-h-screen
          overflow-hidden
          bg-gradient-to-br
          from-slate-950
          via-indigo-950
          to-purple-950
          px-4
          py-8
          sm:-m-6
          sm:px-6
        "
      >
        <div className="relative z-10 mx-auto max-w-3xl">

          <div
            className="
              h-96
              animate-pulse
              rounded-3xl
              border
              border-white/10
              bg-white/10
              backdrop-blur-xl
            "
          />

        </div>
      </div>
    );
  }

  // --------------------------------
  // Error
  // --------------------------------

  if (error && !survey) {
    return (
      <div
        className="
          relative
          -m-4
          min-h-screen
          overflow-hidden
          bg-gradient-to-br
          from-slate-950
          via-indigo-950
          to-purple-950
          px-4
          py-8
          sm:-m-6
          sm:px-6
        "
      >

        {/* Background */}

        <motion.div
          animate={{
            x: [0, 60, 0],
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
            -left-32
            -top-32
            h-96
            w-96
            rounded-full
            bg-indigo-500/20
            blur-3xl
          "
        />

        <div className="relative z-10 mx-auto max-w-2xl">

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
              border-red-400/20
              bg-white/10
              p-8
              text-center
              shadow-2xl
              backdrop-blur-xl
            "
          >

            <h2 className="text-xl font-semibold text-red-300">
              Unable to load survey
            </h2>

            <p className="mt-2 text-sm text-red-200">
              {error}
            </p>

            <Link
              to="/surveys"
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-indigo-500
                to-purple-600
                px-5
                py-3
                text-sm
                font-semibold
                text-white
                shadow-lg
                transition
                hover:from-indigo-400
                hover:to-purple-500
              "
            >
              <ArrowLeft size={17} />
              Back to Surveys
            </Link>

          </motion.div>

        </div>
      </div>
    );
  }

  if (!survey) {
    return null;
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="
        relative
        -m-4
        min-h-screen
        overflow-hidden
        bg-gradient-to-br
        from-slate-950
        via-indigo-950
        to-purple-950
        px-4
        py-6
        sm:-m-6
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
          -left-40
          -top-40
          h-[420px]
          w-[420px]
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
          -right-40
          top-32
          h-[420px]
          w-[420px]
          rounded-full
          bg-purple-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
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
      {/* Main */}
      {/* ================================= */}

      <div className="relative z-10 mx-auto max-w-3xl">

        {/* Back */}

        <motion.div variants={itemVariants}>

          <Link
            to="/surveys"
            className="
              mb-5
              inline-flex
              items-center
              gap-2
              rounded-lg
              px-2
              py-1
              text-sm
              font-medium
              text-indigo-200
              transition
              hover:bg-white/10
              hover:text-white
            "
          >
            <ArrowLeft size={17} />
            Back to Surveys
          </Link>

        </motion.div>

        {/* ================================= */}
        {/* Main Card */}
        {/* ================================= */}

        <motion.div
          variants={itemVariants}
          className="
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-white/10
            p-5
            shadow-2xl
            backdrop-blur-xl
            sm:p-8
            lg:p-10
          "
        >

          {/* ================================= */}
          {/* Header */}
          {/* ================================= */}

          <motion.div
            variants={itemVariants}
            className="flex items-start gap-4"
          >

            <motion.div
              whileHover={{
                scale: 1.1,
                rotate: 5,
              }}
              className="
                rounded-2xl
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

            <div className="flex-1">

              <div className="flex items-center gap-2">

                <Sparkles
                  size={15}
                  className="text-purple-300"
                />

                <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                  Customer Survey
                </span>

              </div>

              <h1 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                {survey.title}
              </h1>

              {survey.description && (
                <p className="mt-2 text-sm leading-6 text-indigo-200">
                  {survey.description}
                </p>
              )}

            </div>

          </motion.div>

          {/* ================================= */}
          {/* Question */}
          {/* ================================= */}

          <motion.div
            variants={itemVariants}
            className="mt-10"
          >

            <div
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-6
                sm:p-8
              "
            >

              <p className="
                text-center
                text-lg
                font-semibold
                leading-7
                text-white
                sm:text-xl
              ">
                {survey.question}
              </p>

              <p className="
                mt-4
                text-center
                text-sm
                text-indigo-200
              ">
                0 = Not likely at all
                <span className="mx-2 text-indigo-400">
                  •
                </span>
                10 = Extremely likely
              </p>

            </div>

          </motion.div>

          {/* ================================= */}
          {/* Score Selection */}
          {/* ================================= */}

          <motion.div
            variants={itemVariants}
            className="mt-8"
          >

            <div className="
              grid
              grid-cols-5
              gap-2
              sm:grid-cols-11
              sm:gap-2
            ">

              {Array.from(
                { length: 11 },
                (_, index) => index
              ).map((value) => {

                const selected =
                  score === value;

                return (
                  <motion.button
                    key={value}
                    type="button"
                    onClick={() => {
                      setScore(value);
                      setError("");
                    }}
                    whileHover={{
                      y: -4,
                      scale: 1.05,
                    }}
                    whileTap={{
                      scale: 0.92,
                    }}
                    className={`
                      flex
                      h-12
                      items-center
                      justify-center
                      rounded-xl
                      border
                      text-sm
                      font-bold
                      transition
                      sm:h-14
                      ${
                        selected
                          ? `
                            border-indigo-400
                            bg-gradient-to-br
                            from-indigo-500
                            to-purple-600
                            text-white
                            shadow-lg
                            shadow-indigo-500/30
                          `
                          : `
                            border-white/10
                            bg-white/5
                            text-indigo-100
                            hover:border-indigo-400/40
                            hover:bg-white/10
                          `
                      }
                    `}
                  >
                    {value}
                  </motion.button>
                );

              })}

            </div>

            {/* Labels */}

            <div className="
              mt-3
              flex
              justify-between
              text-xs
              text-indigo-300
            ">
              <span>Not likely</span>
              <span>Extremely likely</span>
            </div>

          </motion.div>

          {/* ================================= */}
          {/* Selected Score */}
          {/* ================================= */}

          {score !== null && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 15,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              className="
                mt-8
                rounded-2xl
                border
                border-indigo-400/20
                bg-indigo-500/10
                p-6
                text-center
              "
            >

              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
              >
                <CheckCircle
                  size={28}
                  className="
                    mx-auto
                    text-indigo-300
                  "
                />
              </motion.div>

              <p className="
                mt-3
                text-sm
                text-indigo-200
              ">
                Your score
              </p>

              <motion.p
                key={score}
                initial={{
                  opacity: 0,
                  scale: 0.5,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                className="
                  mt-1
                  text-4xl
                  font-bold
                  text-white
                "
              >
                {score}
              </motion.p>

              <p className="
                mt-1
                text-sm
                font-semibold
                text-purple-300
              ">
                {getCategory(score)}
              </p>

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
                mt-5
                rounded-xl
                border
                border-red-400/20
                bg-red-500/10
                px-4
                py-3
                text-sm
                text-red-300
              "
            >
              {error}
            </motion.div>
          )}

          {/* ================================= */}
          {/* Continue */}
          {/* ================================= */}

          <motion.button
            type="button"
            onClick={handleContinue}
            whileHover={{
              scale: 1.02,
              y: -2,
            }}
            whileTap={{
              scale: 0.97,
            }}
            className="
              mt-8
              w-full
              rounded-xl
              bg-gradient-to-r
              from-indigo-500
              to-purple-600
              px-5
              py-3.5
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
            Continue
          </motion.button>

        </motion.div>

      </div>

    </motion.div>
  );
};

export default TakeSurvey;