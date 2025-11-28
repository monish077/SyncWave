"use client";
import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <nav className="bg-gradient-to-r from-black to-gray-800 shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-white">SyncWave</div>

        <div className="flex items-center gap-6">
          <ul className="hidden md:flex gap-6 text-white font-semibold">
            <li>
              <a href="#features" className="hover:text-blue-500 transition-colors">
                Features
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-blue-500 transition-colors">
                Testimonials
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-blue-500 transition-colors">
                Contact
              </a>
            </li>
          </ul>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-gray-700 p-2 rounded text-white hover:bg-gray-600 transition-colors"
          >
            {/* {darkMode ? "☀️" : "🌙"} */}
          </button>
        </div>
      </div>
    </nav>
  );
}
