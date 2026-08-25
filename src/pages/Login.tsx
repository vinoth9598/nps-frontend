import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  LogIn,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { loginUser } from "../services/authService";
import { useAppDispatch } from "../hooks/redux";
import { loginSuccess } from "../redux/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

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

    if (!formData.email || !formData.password) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);

      const data = await loginUser(formData);

      dispatch(
        loginSuccess({
          token: data.token,
          user: data.user,
        })
      );

      navigate("/");
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b1a] px-4 py-8 sm:px-6">

      {/* ================= BACKGROUND ================= */}

      {/* Purple animated glow */}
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

      {/* Blue animated glow */}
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

      {/* Floating dot */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[15%] top-[20%] h-2 w-2 rounded-full bg-purple-400"
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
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
            <LogIn size={27} />
          </motion.div>

          <h1 className="text-3xl font-bold tracking-tight text-white">
            NPS Manager
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Sign in to manage your surveys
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
            ease: "easeOut",
          }}
          whileHover={{
            y: -3,
          }}
          className="rounded-3xl border border-white/10 bg-white/[0.08] p-5 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-8"
        >

          {/* Card Header */}
          <div>
            <h2 className="text-xl font-bold text-white">
              Welcome back
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Enter your account details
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
                delay: 0.3,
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
                  autoComplete="email"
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
                delay: 0.4,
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
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.06] py-3 pl-10 pr-12 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-500 hover:border-white/20 focus:border-purple-400 focus:bg-white/[0.09] focus:ring-4 focus:ring-purple-500/10"
                />

                <motion.button
                  type="button"
                  whileTap={{
                    scale: 0.85,
                  }}
                  whileHover={{
                    scale: 1.1,
                  }}
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-purple-400"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* ================= SUBMIT ================= */}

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

                  Signing in...
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  Sign in
                </>
              )}
            </motion.button>
          </form>

          {/* ================= REGISTER ================= */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.7,
            }}
            className="mt-6 text-center text-sm text-gray-400"
          >
            Don't have an account?{" "}

            <Link
              to="/register"
              className="font-semibold text-white transition-colors hover:text-purple-400 hover:underline"
            >
              Create account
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
            delay: 0.9,
          }}
          className="mt-5 text-center text-xs text-gray-600"
        >
          © 2026 NPS Manager. All rights reserved.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;