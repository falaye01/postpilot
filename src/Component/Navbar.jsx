import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-gray-800 text-white shadow-md ">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold">
          <NavLink to="/" className="hover:text-blue-400 transition-colors">
            PostPilot
          </NavLink>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm hover:text-blue-400 transition-colors ${
                isActive ? "text-blue-400" : ""
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/Dashboard"
            className={({ isActive }) =>
              `text-sm hover:text-blue-400 transition-colors ${
                isActive ? "text-blue-400" : ""
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/Analytics"
            className={({ isActive }) =>
              `text-sm hover:text-blue-400 transition-colors ${
                isActive ? "text-blue-400" : ""
              }`
            }
          >
            Analytics
          </NavLink>
          <NavLink connectSocialMedia
            to="/Settings"
            className={({ isActive }) =>
              `text-sm hover:text-blue-400 transition-colors ${
                isActive ? "text-blue-400" : ""
              }`
            }
          >
            Settings
          </NavLink>
          <NavLink 
            to="/connectSocialMedia"
            className={({ isActive }) =>
              `text-sm hover:text-blue-400 transition-colors ${
                isActive ? "text-blue-400" : ""
              }`
            }
          >
            Connect Media
          </NavLink>
        </div>

        {/* Hamburger Menu Button for Mobile */}
        <button
          className="md:hidden focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-700">
          <div className="container mx-auto  py-2 flex flex-col space-y-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-sm hover:text-blue-400 transition-colors text-center ${
                  isActive ? "text-blue-400" : ""
                }`
              }
              onClick={toggleMenu}
            >
              {" "}
              Welcome
            </NavLink>

            <NavLink
              to="/Dashboard"
              className={({ isActive }) =>
                `text-sm hover:text-blue-400 transition-colors text-center ${
                  isActive ? "text-blue-400" : ""
                }`
              }
              onClick={toggleMenu}
            >
              Dashboard
            </NavLink>

            <NavLink 
            to="/connectSocialMedia"
            className={({ isActive }) =>
              `text-sm hover:text-blue-400 transition-colors text-center ${
                isActive ? "text-blue-400" : ""
              }`
            }
          >
            Connect Media
          </NavLink>

            <NavLink
              to="/Postpage"
              className={({ isActive }) =>
                `text-sm hover:text-blue-400 transition-colors text-center ${
                  isActive ? "text-blue-400" : ""
                }`
              }
              onClick={toggleMenu}
            >
              Postpage
            </NavLink>

            <NavLink
              to="/Analytic"
              className={({ isActive }) =>
                `text-sm hover:text-blue-400 transition-colors text-center ${
                  isActive ? "text-blue-400" : ""
                }`
              }
              onClick={toggleMenu}
            >
              Analytics
            </NavLink>
            <NavLink
              to="/Settings"
              className={({ isActive }) =>
                `text-sm hover:text-blue-400 transition-colors text-center ${
                  isActive ? "text-blue-400" : ""
                }`
              }
              onClick={toggleMenu}
            >
              Settings
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
