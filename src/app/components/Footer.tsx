"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 bg-gradient-to-r from-black to-gray-800 text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-bold">SyncWave</div>
        <p className="text-gray-300">&copy; {new Date().getFullYear()} SyncWave. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-blue-500 transition-colors">Twitter</a>
          <a href="#" className="hover:text-blue-500 transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-blue-500 transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
