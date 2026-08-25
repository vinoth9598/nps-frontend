import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/routes/AdminRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Surveys from "./pages/Surveys";
import TakeSurvey from "./pages/TakeSurvey";
import SubmitResponse from "./pages/SubmitResponse";
import MyResponse from "./pages/MyResponse";
import NpsDashboard from "./pages/NpsDashboard";
import AdminSurveys from "./pages/AdminSurveys";
import Profile from "./pages/Profile";
import useAuth from "./hooks/useAuth";

const Placeholder = ({
  title,
}: {
  title: string;
}) => {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
        {title}
      </h1>
    </div>
  );
};

const AppContent = () => {
  useAuth();

  return (
    <Routes>

      {/* ================= PUBLIC ================= */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* ================= PROTECTED ================= */}

      <Route element={<ProtectedRoute />}>

        <Route element={<MainLayout />}>

          {/* Surveys */}
          <Route
            path="/surveys"
            element={<Surveys />}
          />

          <Route
            path="/surveys/:id"
            element={<TakeSurvey />}
          />

          <Route
            path="/surveys/:id/submit"
            element={<SubmitResponse />}
          />

          {/* User Responses */}
          <Route
            path="/my-responses"
            element={<MyResponse />}
          />

          {/* Admin Survey Management */}
          <Route
            path="/admin/surveys"
            element={
              <AdminRoute>
                <AdminSurveys />
              </AdminRoute>
            }
          />

          {/* Admin NPS Dashboard */}
          <Route
            path="/nps-dashboard/:surveyId"
            element={
              <AdminRoute>
                <NpsDashboard />
              </AdminRoute>
            }
          />

          {/* Profile */}
          <Route
            path="/profile"
            element={
              <Profile />
            }
          />

        </Route>

      </Route>

      {/* ================= DEFAULT ================= */}

      <Route
        path="/"
        element={
          <Navigate
            to="/surveys"
            replace
          />
        }
      />

    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;