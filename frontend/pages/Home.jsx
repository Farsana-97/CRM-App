import React from "react";
import { Link } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";

export const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white">
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">CRM App</h1>
        <div className="flex gap-3">
          <Link
            to="/login"
            className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            <LogIn className="w-4 h-4" /> Login
          </Link>
          <Link
            to="/register"
            className="flex items-center gap-1 border border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition"
          >
            <UserPlus className="w-4 h-4" /> Register
          </Link>
        </div>
      </nav>

      <main className="flex flex-1 items-center justify-center text-center px-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
            Welcome to <span className="text-blue-600">CRM App</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Manage your customers, track cases, and stay organized — all in one place.  
            Start by creating an account or logging in.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/register"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-50 transition"
            >
              Login
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-gray-100 text-center py-4 text-gray-500 text-sm">
        © 2025 CRM App. All rights reserved.
      </footer>
    </div>
  );
};
