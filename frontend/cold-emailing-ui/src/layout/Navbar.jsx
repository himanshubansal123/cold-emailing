import { Moon, Sun, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { logout } from "../auth/authUtils";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  // Apply dark mode to <html>
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const logout = () => {
    // clear auth tokens / session
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <header className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-3 flex items-center justify-between">
      
      {/* Left: Title */}
      <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
        Cold Emailing Platform
      </h1>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        
        {/* Dark mode toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-800
                     hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          title="Toggle theme"
        >
          {dark ? (
            <Sun size={18} className="text-yellow-400" />
          ) : (
            <Moon size={18} className="text-gray-600" />
          )}
        </button>

        {/* Logout */}
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium
                     bg-red-500 text-white rounded-md
                     hover:bg-red-600 transition"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
}
