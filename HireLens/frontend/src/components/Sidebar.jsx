import { Briefcase, Gauge, Home, Sparkles, Upload, User } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  ["Dashboard", "/dashboard", Gauge],
  ["Resume Analyzer", "/analyzer", Upload],
  ["Job Matcher", "/matcher", Briefcase],
  ["Recommendations", "/recommendations", Sparkles],
  ["Profile", "/profile", User],
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div className={`fixed inset-0 z-40 bg-slate-950/40 lg:hidden ${open ? "block" : "hidden"}`} onClick={onClose} />
      <aside className={`mobile-drawer sidebar-shell fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] w-60 p-4 transition lg:sticky lg:z-10 lg:block lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="sidebar-brand">Workspace</div>
        <NavLink to="/" className="sidebar-link mb-3" onClick={onClose}>
          <Home size={18} /> Home
        </NavLink>
        <div className="sidebar-divider" />
        <div className="space-y-1">
          {items.map(([label, to, Icon]) => (
            <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </div>
      </aside>
    </>
  );
}
