import { Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <header className="bg-indigo-600 dark:bg-gray-900 text-yellow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Cold Emailing Platform</h1>

      <button
        onClick={() => setDark(!dark)}
        className="p-2 rounded hover:bg-indigo-500 dark:hover:bg-gray-700 transition"
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </header>
  );
}
