import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
              LinkSprint
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link 
                to="/" 
                className={`${isActive('/') ? 'text-white font-medium' : 'text-gray-300 hover:text-white'} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-gray-800`}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className={`${isActive('/about') ? 'text-white font-medium' : 'text-gray-300 hover:text-white'} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-gray-800`}
              >
                About
              </Link>
              <Link 
                to="/creator" 
                className={`${isActive('/creator') ? 'text-white font-medium' : 'text-gray-300 hover:text-white'} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-gray-800`}
              >
                Creator
              </Link>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/" 
              className={`${isActive('/') ? 'bg-gray-800 text-white' : 'text-gray-300 hover:text-white'} block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-800`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`${isActive('/about') ? 'bg-gray-800 text-white' : 'text-gray-300 hover:text-white'} block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-800`}
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/creator" 
              className={`${isActive('/creator') ? 'bg-gray-800 text-white' : 'text-gray-300 hover:text-white'} block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-800`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Creator
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;