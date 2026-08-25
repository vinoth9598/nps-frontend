import { motion } from "framer-motion";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-gradient-to-br
        from-slate-950
        via-indigo-950
        to-purple-950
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
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          fixed
          -left-40
          -top-40
          z-0
          h-[450px]
          w-[450px]
          rounded-full
          bg-indigo-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          fixed
          -right-40
          top-40
          z-0
          h-[450px]
          w-[450px]
          rounded-full
          bg-purple-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          fixed
          bottom-0
          left-1/3
          z-0
          h-[350px]
          w-[350px]
          rounded-full
          bg-blue-500/10
          blur-3xl
        "
      />

      {/* ================================= */}
      {/* Navbar */}
      {/* ================================= */}

      <div className="relative z-50">
        <Navbar />
      </div>

      {/* ================================= */}
      {/* Main Content */}
      {/* ================================= */}

      <main
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-7xl
          px-4
          py-6
          sm:px-6
          sm:py-8
          lg:px-8
        "
      >
        <Outlet />
      </main>

    </div>
  );
};

export default MainLayout;