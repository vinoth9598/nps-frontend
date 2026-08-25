import { motion , type Variants} from "framer-motion";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

import {
  User,
  Mail,
  Shield,
  Sparkles,
} from "lucide-react";

const Profile = () => {
  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  if (!user) {
    return null;
  }

  // -------------------------------
  // Animation Variants
  // -------------------------------

  const containerVariants:Variants = {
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

  const itemVariants:Variants = {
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

      <div className="relative z-10 mx-auto max-w-3xl space-y-6">

        {/* ================================= */}
        {/* Header */}
        {/* ================================= */}

        <motion.div
          variants={itemVariants}
          className="
            rounded-2xl
            border
            border-white/10
            bg-white/10
            p-5
            shadow-xl
            backdrop-blur-xl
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
              <User size={24} />
            </motion.div>

            <div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">
                My Profile
              </h1>

              <p className="mt-1 text-sm text-indigo-200">
                View your account information.
              </p>
            </div>

          </div>

        </motion.div>

        {/* ================================= */}
        {/* Profile Card */}
        {/* ================================= */}

        <motion.div
          variants={itemVariants}
          whileHover={{
            y: -4,
          }}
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
          {/* Profile Header */}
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
              py-10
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

            <div className="relative flex flex-col items-center gap-5 sm:flex-row">

              {/* Avatar */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.5,
                  rotate: -10,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                transition={{
                  duration: 0.7,
                  type: "spring",
                  stiffness: 120,
                }}
                whileHover={{
                  scale: 1.08,
                  rotate: 3,
                }}
                className="
                  flex
                  h-24
                  w-24
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border-4
                  border-white/30
                  bg-white
                  text-3xl
                  font-bold
                  text-indigo-700
                  shadow-2xl
                "
              >
                {user.name?.charAt(0).toUpperCase()}
              </motion.div>

              {/* User Info */}

              <div className="text-center sm:text-left">

                <motion.h2
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: 0.2,
                  }}
                  className="
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  {user.name}
                </motion.h2>

                <motion.p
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
                  className="mt-1 text-sm text-indigo-100"
                >
                  {user.email}
                </motion.p>

                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.8,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    delay: 0.4,
                  }}
                  className="
                    mt-3
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-white/20
                    bg-white/10
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    text-white
                    backdrop-blur-md
                  "
                >
                  <Sparkles size={13} />

                  <span className="capitalize">
                    {user.role}
                  </span>
                </motion.div>

              </div>

            </div>

          </div>

          {/* ================================= */}
          {/* Details */}
          {/* ================================= */}

          <div className="divide-y divide-white/10">

            {/* Name */}

            <motion.div
              variants={itemVariants}
              whileHover={{
                backgroundColor:
                  "rgba(255,255,255,0.06)",
              }}
              className="
                flex
                items-center
                gap-4
                px-6
                py-6
                transition
                sm:px-8
              "
            >

              <motion.div
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                }}
                className="
                  rounded-xl
                  bg-indigo-500/20
                  p-3
                  text-indigo-300
                "
              >
                <User size={20} />
              </motion.div>

              <div className="min-w-0">

                <p className="text-xs font-medium uppercase tracking-wide text-indigo-300">
                  Name
                </p>

                <p className="mt-1 truncate font-semibold text-white">
                  {user.name}
                </p>

              </div>

            </motion.div>

            {/* Email */}

            <motion.div
              variants={itemVariants}
              whileHover={{
                backgroundColor:
                  "rgba(255,255,255,0.06)",
              }}
              className="
                flex
                items-center
                gap-4
                px-6
                py-6
                transition
                sm:px-8
              "
            >

              <motion.div
                whileHover={{
                  scale: 1.1,
                  rotate: -5,
                }}
                className="
                  rounded-xl
                  bg-purple-500/20
                  p-3
                  text-purple-300
                "
              >
                <Mail size={20} />
              </motion.div>

              <div className="min-w-0">

                <p className="text-xs font-medium uppercase tracking-wide text-purple-300">
                  Email
                </p>

                <p className="mt-1 break-all font-semibold text-white">
                  {user.email}
                </p>

              </div>

            </motion.div>

            {/* Role */}

            <motion.div
              variants={itemVariants}
              whileHover={{
                backgroundColor:
                  "rgba(255,255,255,0.06)",
              }}
              className="
                flex
                items-center
                gap-4
                px-6
                py-6
                transition
                sm:px-8
              "
            >

              <motion.div
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                }}
                className="
                  rounded-xl
                  bg-emerald-500/20
                  p-3
                  text-emerald-300
                "
              >
                <Shield size={20} />
              </motion.div>

              <div>

                <p className="text-xs font-medium uppercase tracking-wide text-emerald-300">
                  Role
                </p>

                <motion.span
                  whileHover={{
                    scale: 1.05,
                  }}
                  className="
                    mt-2
                    inline-flex
                    rounded-full
                    border
                    border-emerald-400/20
                    bg-emerald-500/10
                    px-3
                    py-1
                    text-sm
                    font-semibold
                    capitalize
                    text-emerald-300
                  "
                >
                  {user.role}
                </motion.span>

              </div>

            </motion.div>

          </div>

        </motion.div>

        {/* ================================= */}
        {/* Account Status */}
        {/* ================================= */}

        <motion.div
          variants={itemVariants}
          className="
            flex
            items-center
            gap-4
            rounded-2xl
            border
            border-green-400/10
            bg-green-500/10
            p-5
            backdrop-blur-xl
          "
        >

          <motion.div
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="
              h-3
              w-3
              rounded-full
              bg-green-400
              shadow-lg
              shadow-green-400/50
            "
          />

          <div>

            <p className="font-semibold text-white">
              Account Active
            </p>

            <p className="mt-1 text-sm text-green-200">
              Your account is currently active and ready to use.
            </p>

          </div>

        </motion.div>

      </div>
    </motion.div>
  );
};

export default Profile;