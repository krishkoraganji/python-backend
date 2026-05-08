import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    // 1. Clear the local storage
    localStorage.removeItem("username");
    localStorage.removeItem("user_id");
    
    // 2. Redirect to Login page
    navigate("/");
    
    // 3. Force a refresh to update the 'isAuthenticated' state in App.jsx
    window.location.reload();
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo / Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link to={username ? "/dashboard" : "/"} className="text-2xl font-bold text-blue-600 tracking-tight">
              PyStack<span className="text-gray-800">2026</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            {username ? (
              <>
                <div className="hidden md:block text-sm text-gray-500">
                  Logged in as <span className="font-semibold text-gray-800">{username}</span>
                </div>
                
                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium transition">
                  Dashboard
                </Link>

                <button 
                  onClick={handleLogout}
                  className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-100 transition border border-red-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link 
                to="/" 
                className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm"
              >
                Get Started
              </Link>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;