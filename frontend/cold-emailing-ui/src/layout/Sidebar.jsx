import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `block p-2 rounded transition ${
    isActive ? "bg-indigo-600" : "hover:bg-gray-700"
  }`;

export default function Sidebar({ isOpen }) {
  return (
    <aside
      className={`bg-gray-900 text-white p-4 transition-all duration-300
        ${isOpen ? "w-64" : "w-0 overflow-hidden"}
      `}
    >
      {isOpen && (
        <nav className="space-y-3">
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/upload-excel" className={linkClass}>
            Upload Excel
          </NavLink>

          <NavLink to="/upload-resume" className={linkClass}>
            Upload Resume
          </NavLink>

          <NavLink to="/send-emails" className={linkClass}>
            Send Emails
          </NavLink>

          <NavLink to="/templates" className={linkClass}>
            Email Templates
          </NavLink>
        </nav>
      )}
    </aside>
  );
}
