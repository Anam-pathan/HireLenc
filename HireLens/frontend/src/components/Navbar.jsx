import { useEffect, useState } from "react";
import { LogOut, Menu, Moon, Sun } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import hireLensLogo from "../assets/hirelens-logo-navbar.png";

const links = [
  ["Dashboard", "/dashboard"],
  ["Analyze", "/analyzer"],
  ["Match Job", "/matcher"],
  ["Recommendations", "/recommendations"],
  ["Profile", "/profile"],
];

export default function Navbar({ onMenuClick, darkMode, setDarkMode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className={`navbar-shell ${scrolled ? "is-scrolled" : ""}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {user && (
            <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800" onClick={onMenuClick} aria-label="Open menu">
              <Menu size={22} />
            </button>
          )}
          <Link to="/" className="brand-logo-link" aria-label="HireLens AI home">
            <img className="brand-logo-img" src={hireLensLogo} alt="HireLens Resume Analyzer and Job Matcher" />
          </Link>
        </div>

        {user && (
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `nav-link rounded-lg px-3 py-2 text-sm ${isActive ? "active" : ""}`}>
                {label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" onClick={() => setDarkMode((value) => !value)} aria-label="Toggle theme">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          {user ? (
            <button className="btn-secondary py-2" onClick={handleLogout}><LogOut size={18} /> Logout</button>
          ) : (
            <Link className="btn-primary py-2" to="/login">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}
