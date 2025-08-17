"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isStatesMenuOpen, setStatesMenuOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const indianStates = [
    "Rajasthan", "Kerala", "Goa", "Himachal Pradesh", "Uttarakhand", "Sikkim", 
    "Maharashtra", "West Bengal", "Tamil Nadu", "Karnataka", "Gujarat", "Punjab"
  ];

  const NavLink = ({ href, children }) => (
    <motion.a 
      href={href} 
      className="text-gray-300 hover:text-white transition-colors duration-300 px-3 py-2 rounded-md"
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {children}
    </motion.a>
  );

  return (
    <header className="bg-gradient-to-r from-orange-500/20 via-black/70 to-green-500/20 backdrop-blur-lg sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="text-3xl font-bold tracking-wider bg-gradient-to-r from-orange-400 via-white to-green-500 bg-clip-text text-transparent">
              Discover India
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            <motion.div 
              className="relative"
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <button 
                onClick={() => setStatesMenuOpen(!isStatesMenuOpen)}
                onBlur={() => setTimeout(() => setStatesMenuOpen(false), 200)}
                className="flex items-center text-gray-300 hover:text-white transition-colors duration-300 px-3 py-2 rounded-md"
              >
                <span>Explore States</span>
                <svg className={`w-4 h-4 ml-2 transition-transform duration-200 ${isStatesMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              {isStatesMenuOpen && (
                <div className="absolute mt-2 w-56 rounded-md shadow-lg bg-gray-800/90 backdrop-blur-lg ring-1 ring-white/10 max-h-72 overflow-y-auto">
                  <div className="py-1">
                    {indianStates.map(state => (
                      <a key={state} href="#" className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/10 hover:text-white">
                        {state}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
            <NavLink href="/blog">
              <span>Blog</span>
            </NavLink>
            <NavLink href="/about">
              <span>About</span>
            </NavLink>
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <input 
                type="search" 
                placeholder="Search..." 
                className="bg-gray-800/50 border border-gray-700 text-white rounded-full py-2 pl-10 pr-4 w-64 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-300 hover:text-white">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/10">Explore States</a>
            <a href="/blog" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/10">Blog</a>
            <a href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/10">About</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
