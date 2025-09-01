import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { setItem, getItem, clearAuthData } from "../utils/auth";
import { Sun, Moon, LogOut } from "lucide-react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(getItem("theme") === "dark");
  const navigate = useNavigate();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      setItem("theme", "light");
    }
  }, [darkMode]);

  const handleLogout = () => {
    clearAuthData();
    navigate("/login");
  };

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 px-6 py-3 shadow flex justify-between items-center">
      {/* Logo + Title */}
      <div className="flex items-center gap-2">
        {/* Trackora Logo */}
        <svg
          className="w-8 h-8 text-blue-600 dark:text-blue-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
        <h1 className="font-bold text-xl text-blue-600 dark:text-blue-400">
          Trackora
        </h1>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? (
            <Sun size={20} strokeWidth={2.5} className="text-yellow-500" />
          ) : (
            <Moon
              size={20}
              strokeWidth={2.5}
              className="text-gray-700 dark:text-gray-300"
            />
          )}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </div>
  );
}
