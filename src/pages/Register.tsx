import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import api from "../services/api";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (error) {
      setError("");
    }
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError("");

    const {
      name,
      email,
      password,
      confirmPassword,
    } = formData;

    if (!name || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      navigate("/login");
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const passwordsMatch =
    formData.password.length > 0 &&
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword;

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b1a] px-4 py-8 sm:px-6">

      {/* ================= BACKGROUND EFFECTS ================= */}

      {/* Purple glow */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, -30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-purple-600/30 blur-[100px]"
      />

      {/* Blue glow */}
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-500/30 blur-[100px]"
      />

      {/* Center glow */}
      <motion.div
        animate={{
          opacity: [0.2, 0.4, 0.2],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-[120px]"
      />

      {/* Small floating circles */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute left-[15%] top-[20%] h-2 w-2 rounded-full bg-purple-400"
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute right-[18%] top-[30%] h-2 w-2 rounded-full bg-blue-400"
      />

      {/* ================= MAIN ================= */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: -30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mb-7 text-center"
        >
          {/* Logo */}
          <motion.div
            initial={{
              scale: 0,
              rotate: -20,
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
            whileHover={{
              scale: 1.08,
              rotate: 5,
            }}
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30"
          >
            <User size={27} />
          </motion.div>

          <h1 className="text-3xl font-bold tracking-tight text-white">
            NPS Manager
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Create your account and get started
          </p>
        </motion.div>

        {/* ================= CARD ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.6,
            delay: 0.15,
          }}
          whileHover={{
            y: -3,
          }}
          className="rounded-3xl border border-white/10 bg-white/[0.08] p-5 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-8"
        >

          {/* Card title */}
          <div>
            <h2 className="text-xl font-bold text-white">
              Create account
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Get started with NPS surveys
            </p>
          </div>

          {/* ================= ERROR ================= */}

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{
                  opacity: 0,
                  height: 0,
                  y: -10,
                }}
                animate={{
                  opacity: 1,
                  height: "auto",
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                  y: -10,
                }}
                className="mt-5 overflow-hidden"
              >
                <motion.div
                  animate={{
                    x: [0, -6, 6, -4, 4, 0],
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                  className="flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                >
                  <AlertCircle size={17} />

                  <span>{error}</span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ================= FORM ================= */}

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >

            {/* Name */}
            <motion.div
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.3,
              }}
            >
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Name
              </label>

              <div className="group relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-500 transition-colors duration-300 group-focus-within:text-purple-400"
                />

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.06] py-3 pl-10 pr-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-500 hover:border-white/20 focus:border-purple-400 focus:bg-white/[0.09] focus:ring-4 focus:ring-purple-500/10"
                />
              </div>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.4,
              }}
            >
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Email
              </label>

              <div className="group relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-500 transition-colors duration-300 group-focus-within:text-purple-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.06] py-3 pl-10 pr-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-500 hover:border-white/20 focus:border-purple-400 focus:bg-white/[0.09] focus:ring-4 focus:ring-purple-500/10"
                />
              </div>
            </motion.div>

            {/* Password */}
            <motion.div
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.5,
              }}
            >
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Password
              </label>

              <div className="group relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-500 transition-colors duration-300 group-focus-within:text-purple-400"
                />

                <input
                  id="password"
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.06] py-3 pl-10 pr-12 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-500 hover:border-white/20 focus:border-purple-400 focus:bg-white/[0.09] focus:ring-4 focus:ring-purple-500/10"
                />

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-purple-400"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Confirm Password */}
            <motion.div
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.6,
              }}
            >
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Confirm Password
              </label>

              <div className="group relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-500 transition-colors duration-300 group-focus-within:text-purple-400"
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className={`w-full rounded-xl border bg-white/[0.06] py-3 pl-10 pr-12 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:ring-4 ${
                    passwordsMatch
                      ? "border-green-400/60 focus:border-green-400 focus:ring-green-500/10"
                      : "border-white/10 hover:border-white/20 focus:border-purple-400 focus:ring-purple-500/10"
                  }`}
                />

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-purple-400"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </motion.button>
              </div>

              {/* Password match */}
              <AnimatePresence>
                {passwordsMatch && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -5,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -5,
                    }}
                    className="mt-2 flex items-center gap-1.5 text-xs font-medium text-green-400"
                  >
                    <CheckCircle2 size={14} />
                    Passwords match
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* ================= BUTTON ================= */}

            <motion.button
              type="submit"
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
                      scale: 0.98,
                    }
                  : {}
              }
              className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/40 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {/* Button shine */}
              <motion.div
                animate={{
                  x: ["-100%", "200%"],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
                className="absolute inset-0 w-1/3 skew-x-12 bg-white/10"
              />

              {loading ? (
                <>
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />

                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </motion.button>
          </form>

          {/* ================= LOGIN ================= */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.8,
            }}
            className="mt-6 text-center text-sm text-gray-400"
          >
            Already have an account?{" "}

            <Link
              to="/login"
              className="font-semibold text-white transition-colors hover:text-purple-400 hover:underline"
            >
              Sign in
            </Link>
          </motion.p>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1,
          }}
          className="mt-5 text-center text-xs text-gray-600"
        >
          © 2026 NPS Manager. All rights reserved.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Register;