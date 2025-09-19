import React, { useState } from "react";
import Button from "@mui/material/Button";
import { Menu, X, LogIn } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="bg-stone-950 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className="flex items-center space-x-2 text-white hover:text-red-800"
          >
            <span className="text-xl font-bold">Car Rent</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-blue-700">
              Home
            </Link>
            <Link to="/cars" className=" text-white hover:text-blue-700">
              Cars
            </Link>
            <Link to="/about" className="text-white hover:text-blue-700">
              About
            </Link>
            <Link to="/contact" className="text-white hover:text-blue-700">
              Contact
            </Link>
            <Link to="/body" className="text-white hover:text-blue-700">
              Body
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-2 text-white hover:text-red-800"
                >
                  <LogIn className="h-4 w-4" />
                </Link>
                <Link to="/register">
                  <Button variant="contained" size="small">
                    Sign Up
                  </Button>
                </Link>
              </>
            ) : (
              <Button
                variant="outlined"
                color="error"
                size="small"
                startIcon={<LogOut />}
                onClick={handleLogout}
              >
                Logout
              </Button>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-2 border-t bg-white">
            <div className="flex flex-col space-y-2 px-3 py-2">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link to="/cars" onClick={() => setIsMenuOpen(false)}>
                Cars
              </Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
            </div>
            <div className="flex gap-3 px-3 py-3">
              {!isLoggedIn ? (
                <>
                  <Link to="/login">
                    <Button variant="outlined" size="small">
                      <LogIn className="h-4 w-4 mr-1" /> Login
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button variant="contained" size="small">
                      Sign Up
                    </Button>
                  </Link>
                </>
              ) : (
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  startIcon={<LogOut />}
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                >
                  Logout
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Nav;
