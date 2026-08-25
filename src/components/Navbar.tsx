import { useState } from "react";

import {
  Menu,
  X,
  LogOut,
  User,
  ClipboardList,
  MessageSquare,
  Settings,
  ChevronDown,
} from "lucide-react";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import {
  useAppDispatch,
  useAppSelector,
} from "../hooks/redux";

import { logout } from "../redux/authSlice";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const user = useAppSelector(
    (state) => state.auth.user
  );

  const isAdmin = user?.role === "admin";

  // Logout
  const handleLogout = () => {
    dispatch(logout());
    setIsOpen(false);
    setProfileOpen(false);
    navigate("/login");
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setIsOpen(false);
  };

  // Navigation link styles
  const navLinkClass = ({
    isActive,
  }: {
    isActive: boolean;
  }) =>
    `group relative flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-purple-700"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/90 shadow-sm backdrop-blur-xl">

      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ================= LOGO ================= */}

        <Link
          to="/surveys"
          onClick={closeMobileMenu}
          className="group flex items-center gap-3"
        >
          {/* Logo */}
          <motion.div
            whileHover={{
              scale: 1.08,
              rotate: 4,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 text-sm font-bold text-white shadow-md shadow-purple-500/20"
          >
            <motion.div
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 3,
              }}
              className="absolute inset-0 w-1/3 skew-x-12 bg-white/20"
            />

            <span className="relative z-10">
              N
            </span>
          </motion.div>

          {/* Brand */}
          <div className="hidden sm:block">
            <h1 className="bg-gradient-to-r from-purple-700 to-blue-600 bg-clip-text text-lg font-bold text-transparent">
              NPS Manager
            </h1>

            <p className="text-[10px] font-medium tracking-wide text-gray-400">
              CUSTOMER FEEDBACK
            </p>
          </div>
        </Link>

        {/* ================= DESKTOP NAV ================= */}

        <nav className="hidden items-center gap-1.5 md:flex">

          {/* Surveys */}
          <NavLink
            to="/surveys"
            className={navLinkClass}
          >
            {({ isActive }) => (
              <>
                <ClipboardList
                  size={18}
                  className={
                    isActive
                      ? "text-purple-600"
                      : "text-gray-400 transition-colors group-hover:text-purple-600"
                  }
                />

                <span>Surveys</span>

                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600"
                  />
                )}
              </>
            )}
          </NavLink>

          {/* User */}
          {!isAdmin && (
            <NavLink
              to="/my-responses"
              className={navLinkClass}
            >
              {({ isActive }) => (
                <>
                  <MessageSquare
                    size={18}
                    className={
                      isActive
                        ? "text-purple-600"
                        : "text-gray-400 transition-colors group-hover:text-purple-600"
                    }
                  />

                  <span>My Responses</span>

                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600"
                    />
                  )}
                </>
              )}
            </NavLink>
          )}

          {/* Admin */}
          {isAdmin && (
            <NavLink
              to="/admin/surveys"
              className={navLinkClass}
            >
              {({ isActive }) => (
                <>
                  <Settings
                    size={18}
                    className={
                      isActive
                        ? "text-purple-600"
                        : "text-gray-400 transition-colors group-hover:text-purple-600"
                    }
                  />

                  <span>Manage Surveys</span>

                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-purple-600 to-blue-600"
                    />
                  )}
                </>
              )}
            </NavLink>
          )}

          {/* ================= PROFILE ================= */}

          <div className="relative ml-2">

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                setProfileOpen(!profileOpen)
              }
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 transition-all duration-200 hover:border-purple-200 hover:bg-purple-50"
            >
              {/* Avatar */}
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 text-xs font-bold text-white">
                {user?.name
                  ? user.name
                      .charAt(0)
                      .toUpperCase()
                  : "U"}
              </div>

              {/* Name */}
              <div className="hidden lg:block text-left">
                <p className="max-w-[100px] truncate text-xs font-semibold text-gray-800">
                  {user?.name || "User"}
                </p>

                <p className="text-[10px] capitalize text-gray-400">
                  {user?.role || "user"}
                </p>
              </div>

              <ChevronDown
                size={15}
                className={`text-gray-400 transition-transform duration-200 ${
                  profileOpen
                    ? "rotate-180"
                    : ""
                }`}
              />
            </motion.button>

            {/* Profile dropdown */}
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: -8,
                    scale: 0.96,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -8,
                    scale: 0.96,
                  }}
                  transition={{
                    duration: 0.18,
                  }}
                  className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-xl shadow-gray-200/50"
                >

                  {/* User information */}
                  <div className="mb-1 border-b border-gray-100 px-3 py-3">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {user?.name || "User"}
                    </p>

                    <p className="mt-0.5 truncate text-xs text-gray-500">
                      {user?.email || ""}
                    </p>
                  </div>

                  {/* Profile */}
                  <Link
                    to="/profile"
                    onClick={() =>
                      setProfileOpen(false)
                    }
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-gray-600 transition hover:bg-purple-50 hover:text-purple-700"
                  >
                    <User size={17} />

                    <span>Profile</span>
                  </Link>

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-red-500 transition hover:bg-red-50"
                  >
                    <LogOut size={17} />

                    <span>Logout</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* ================= MOBILE BUTTON ================= */}

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl border border-gray-200 bg-gray-50 p-2.5 text-gray-700 transition hover:border-purple-200 hover:bg-purple-50 md:hidden"
          aria-label={
            isOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={isOpen}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X size={22} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
              >
                <Menu size={22} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* ================= MOBILE NAV ================= */}

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="overflow-hidden border-t border-gray-200/80 bg-white md:hidden"
          >
            <motion.div
              initial={{
                y: -10,
              }}
              animate={{
                y: 0,
              }}
              className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6"
            >

              {/* Mobile user info */}
              <div className="mb-2 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-purple-50 to-blue-50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 font-bold text-white">
                  {user?.name
                    ? user.name
                        .charAt(0)
                        .toUpperCase()
                    : "U"}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {user?.name || "User"}
                  </p>

                  <p className="truncate text-xs capitalize text-gray-500">
                    {user?.role || "user"}
                  </p>
                </div>
              </div>

              {/* Surveys */}
              <NavLink
                to="/surveys"
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                <ClipboardList size={18} />
                Surveys
              </NavLink>

              {/* User */}
              {!isAdmin && (
                <NavLink
                  to="/my-responses"
                  onClick={closeMobileMenu}
                  className={navLinkClass}
                >
                  <MessageSquare size={18} />
                  My Responses
                </NavLink>
              )}

              {/* Admin */}
              {isAdmin && (
                <NavLink
                  to="/admin/surveys"
                  onClick={closeMobileMenu}
                  className={navLinkClass}
                >
                  <Settings size={18} />
                  Manage Surveys
                </NavLink>
              )}

              {/* Profile */}
              <NavLink
                to="/profile"
                onClick={closeMobileMenu}
                className={navLinkClass}
              >
                <User size={18} />
                Profile
              </NavLink>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-500 transition hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;