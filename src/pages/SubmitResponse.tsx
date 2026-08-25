import { useState } from "react";
import {
  CheckCircle,
  Send,
  ArrowLeft,
  MessageSquare,
  Sparkles,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { motion, type Variants } from "framer-motion";

import { submitResponse } from "../services/responseService";

interface LocationState {
  survey?: {
    _id: string;
    title: string;
    question: string;
    description?: string;
  };
  score?: number;
}

const SubmitResponse = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as LocationState | null;

  const survey = state?.survey;
  const score = state?.score;

  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // --------------------------------
  // Category
  // --------------------------------

  const getCategory = (value: number) => {
    if (value >= 9) {
      return "Promoter";
    }

    if (value >= 7) {
      return "Passive";
    }

    return "Detractor";
  };

  // --------------------------------
  // Category Style
  // --------------------------------

  const getCategoryStyle = (category: string) => {
    if (category === "Promoter") {
      return {
        container:
          "border-green-400/20 bg-green-500/10",
        text: "text-green-400",
        icon:
          "bg-green-500/20 text-green-400",
      };
    }

    if (category === "Passive") {
      return {
        container:
          "border-yellow-400/20 bg-yellow-500/10",
        text: "text-yellow-400",
        icon:
          "bg-yellow-500/20 text-yellow-400",
      };
    }

    return {
      container:
        "border-red-400/20 bg-red-500/10",
      text: "text-red-400",
      icon:
        "bg-red-500/20 text-red-400",
    };
  };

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
  // Missing Survey
  // --------------------------------

  if (!survey || score === undefined) {
    return (
      <div
        className="
          min-h-screen
          -m-4 sm:-m-6
          bg-gradient-to-br
          from-slate-950
          via-indigo-950
          to-purple-950
          p-6
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="
            mx-auto
            max-w-xl
            rounded-3xl
            border
            border-white/10
            bg-white/10
            p-8
            text-center
            shadow-2xl
            backdrop-blur-xl
          "
        >
          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-red-500/20
              text-red-400
            "
          >
            <CheckCircle size={32} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-white">
            Response Not Found
          </h2>

          <p className="mt-2 text-sm text-indigo-200">
            Please select a survey again.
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
              shadow-indigo-500/20
              transition
              hover:scale-105
            "
          >
            <ArrowLeft size={17} />
            Back to Surveys
          </Link>
        </motion.div>
      </div>
    );
  }

  const category = getCategory(score);

  const categoryStyle =
    getCategoryStyle(category);

  // --------------------------------
  // Submit
  // --------------------------------

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      await submitResponse({
        surveyId: survey._id,
        score,
        feedback:
          feedback.trim() || undefined,
      });

      navigate("/my-responses", {
        state: {
          success:
            "Your response was submitted successfully.",
        },
      });
    } catch (error: any) {
      if (error.response?.status === 409) {
        setError(
          "You have already submitted this survey."
        );
        return;
      }

      setError(
        error.response?.data?.message ||
          "Unable to submit your response."
      );
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------
  // Main UI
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
      {/* Content */}
      {/* ================================= */}

      <div className="relative z-10 mx-auto max-w-2xl">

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
            shadow-2xl
            backdrop-blur-xl
          "
        >

          {/* ================================= */}
          {/* Header */}
          {/* ================================= */}

          <div
            className="
              relative
              overflow-hidden
              bg-gradient-to-br
              from-indigo-600
              via-purple-600
              to-fuchsia-600
              px-6
              py-8
              sm:px-8
            "
          >

            {/* Decorative Circle */}

            <motion.div
              animate={{
                x: [0, 30, 0],
                y: [0, -20, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                pointer-events-none
                absolute
                -right-20
                -top-20
                h-52
                w-52
                rounded-full
                bg-white/10
              "
            />

            <motion.div
              animate={{
                x: [0, -20, 0],
                y: [0, 15, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                pointer-events-none
                absolute
                -bottom-24
                -left-10
                h-56
                w-56
                rounded-full
                bg-white/10
              "
            />

            <div className="relative text-center">

              {/* Animated Icon */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.5,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.6,
                  type: "spring",
                }}
                className="
                  mx-auto
                  flex
                  h-20
                  w-20
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  text-white
                  shadow-xl
                  backdrop-blur-md
                "
              >
                <CheckCircle size={38} />
              </motion.div>

              <h1 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                Review Your Response
              </h1>

              <p className="mt-2 text-sm text-indigo-100">
                Please confirm your feedback before submitting.
              </p>

            </div>

          </div>

          {/* ================================= */}
          {/* Body */}
          {/* ================================= */}

          <div className="space-y-6 p-5 sm:p-8">

            {/* Survey */}

            <motion.div
              variants={itemVariants}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-5
              "
            >

              <div className="flex items-center gap-2">

                <Sparkles
                  size={17}
                  className="text-indigo-400"
                />

                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  Survey
                </p>

              </div>

              <h2 className="mt-2 text-lg font-bold text-white">
                {survey.title}
              </h2>

              <p className="mt-4 text-sm leading-6 text-indigo-100">
                {survey.question}
              </p>

              {survey.description && (
                <p className="mt-3 text-sm leading-6 text-indigo-200">
                  {survey.description}
                </p>
              )}

            </motion.div>

            {/* ================================= */}
            {/* Score + Category */}
            {/* ================================= */}

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >

              {/* Score */}

              <motion.div
                whileHover={{
                  y: -5,
                  scale: 1.02,
                }}
                className="
                  rounded-2xl
                  border
                  border-indigo-400/20
                  bg-indigo-500/10
                  p-6
                  text-center
                  backdrop-blur-md
                "
              >

                <p className="text-sm text-indigo-300">
                  Your Score
                </p>

                <motion.p
                  initial={{
                    opacity: 0,
                    scale: 0.4,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.7,
                    type: "spring",
                  }}
                  className="
                    mt-2
                    text-6xl
                    font-bold
                    text-white
                  "
                >
                  {score}
                </motion.p>

                <p className="mt-1 text-xs text-indigo-300">
                  out of 10
                </p>

              </motion.div>

              {/* Category */}

              <motion.div
                whileHover={{
                  y: -5,
                  scale: 1.02,
                }}
                className={`
                  rounded-2xl
                  border
                  p-6
                  text-center
                  backdrop-blur-md
                  ${categoryStyle.container}
                `}
              >

                <p className="text-sm text-gray-300">
                  Category
                </p>

                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.7,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    delay: 0.3,
                    type: "spring",
                  }}
                  className={`
                    mx-auto
                    mt-3
                    w-fit
                    rounded-full
                    px-4
                    py-2
                    text-lg
                    font-bold
                    ${categoryStyle.text}
                    ${categoryStyle.icon}
                  `}
                >
                  {category}
                </motion.div>

              </motion.div>

            </motion.div>

            {/* ================================= */}
            {/* Feedback */}
            {/* ================================= */}

            <motion.div
              variants={itemVariants}
            >

              <div className="mb-2 flex items-center justify-between">

                <label
                  htmlFor="feedback"
                  className="
                    flex
                    items-center
                    gap-2
                    text-sm
                    font-semibold
                    text-white
                  "
                >
                  <MessageSquare
                    size={17}
                    className="text-indigo-400"
                  />

                  Feedback

                  <span className="font-normal text-gray-500">
                    (Optional)
                  </span>
                </label>

                <span className="text-xs text-gray-500">
                  {feedback.length}/500
                </span>

              </div>

              <motion.textarea
                whileFocus={{
                  scale: 1.01,
                }}
                id="feedback"
                value={feedback}
                onChange={(e) => {
                  setFeedback(e.target.value);
                  setError("");
                }}
                rows={5}
                maxLength={500}
                placeholder="Tell us why you selected this score..."
                className="
                  w-full
                  resize-none
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-4
                  py-3
                  text-sm
                  text-white
                  outline-none
                  transition
                  placeholder:text-gray-500
                  focus:border-indigo-400/50
                  focus:bg-white/10
                  focus:ring-2
                  focus:ring-indigo-500/20
                "
              />

            </motion.div>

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
            {/* Buttons */}
            {/* ================================= */}

            <motion.div
              variants={itemVariants}
              className="
                flex
                flex-col
                gap-3
                sm:flex-row
              "
            >

              {/* Change Score */}

              <Link
                to={`/surveys/${survey._id}`}
                className="
                  flex
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-white/10
                  bg-white/5
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-gray-200
                  transition
                  hover:bg-white/10
                  hover:text-white
                "
              >
                <ArrowLeft size={17} />
                Change Score
              </Link>

              {/* Submit */}

              <motion.button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                whileHover={
                  !loading
                    ? {
                        scale: 1.02,
                        y: -2,
                      }
                    : {}
                }
                whileTap={
                  !loading
                    ? {
                        scale: 0.97,
                      }
                    : {}
                }
                className="
                  flex
                  flex-1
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
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >

                {loading ? (
                  <>
                    <motion.div
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="
                        h-4
                        w-4
                        rounded-full
                        border-2
                        border-white/30
                        border-t-white
                      "
                    />

                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    Submit Response
                  </>
                )}

              </motion.button>

            </motion.div>

          </div>

        </motion.div>

      </div>
    </motion.div>
  );
};

export default SubmitResponse;