import React from "react";
import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("token");
    localStorage.removeItem("isAdmin");
    alert("Logged out! , You have been successfully logged out.")
    navigate("/");
  }    
  };

  return (
    <>
      {token && (
        <nav className="bg-white shadow-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
            <Link to="/" className="text-blue-700 text-2xl font-bold tracking-wide">
              CRM App
            </Link>

            <div className="flex items-center space-x-4">
              <button
                onClick={handleLogout}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </nav>
      )}
    </>
  );
};

export default Navbar;
