import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Sidebar from "./components/Sidebar";
import { useAuth } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import JobMatcher from "./pages/JobMatcher";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Recommendations from "./pages/Recommendations";
import Register from "./pages/Register";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import ResumeInsights from "./pages/ResumeInsights";

export default function App() {
  const { isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal, .panel");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="app-shell min-h-screen bg-transparent dark:bg-slate-950">
      <Navbar onMenuClick={() => setMenuOpen(true)} darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className={isAuthenticated ? "authenticated-layout lg:grid lg:grid-cols-[15rem_1fr]" : ""}>
        {isAuthenticated && <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />}
        <div className="min-w-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<main className="dashboard-main"><Dashboard /></main>} />
              <Route path="/resumes/:id" element={<main className="dashboard-main"><ResumeInsights /></main>} />
              <Route path="/analyzer" element={<main className="dashboard-main"><ResumeAnalyzer /></main>} />
              <Route path="/matcher" element={<main className="dashboard-main"><JobMatcher /></main>} />
              <Route path="/recommendations" element={<main className="dashboard-main"><Recommendations /></main>} />
              <Route path="/profile" element={<main className="dashboard-main"><Profile /></main>} />
            </Route>
          </Routes>
        </div>
      </div>
      <Footer />
    </div>
  );
}
