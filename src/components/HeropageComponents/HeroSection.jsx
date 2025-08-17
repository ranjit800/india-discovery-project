"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const images = [
  { url: "https://images.unsplash.com/photo-1633866738837-7e39de815192?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }, // Varanasi
  { url: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }, // Kerala
  { url: "https://plus.unsplash.com/premium_photo-1661962542692-4fe7a4ad6b54?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }  // Rajasthan
];

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 7 seconds
    return () => clearInterval(timer);
  }, []);

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const monumentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const popularSearches = ["Mountains", "Beaches", "Forts", "Temples", "Wildlife"];

  return (
    <div ref={targetRef} className="relative h-screen -mt-20 text-white overflow-hidden">
      {/* Layer 1: Background Mountains */}
      <motion.div 
        className="absolute inset-0 z-0 bg-cover bg-bottom"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1605723517503-317085ff5535?q=80&w=2072&auto=format&fit=crop')",
          y: backgroundY 
        }}
      />
      
      {/* Layer 2: Image Slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          className="absolute inset-0 z-10 bg-cover bg-center"
          style={{
            backgroundImage: `url('${images[currentImageIndex].url}')`,
            y: monumentY
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 1.5, ease: 'easeInOut' } }}
          exit={{ opacity: 0, transition: { duration: 1.5, ease: 'easeInOut' } }}
        />
      </AnimatePresence>
      
      {/* Overlay */}
      <div className="absolute inset-0 z-20 bg-black/50"></div>

      {/* Layer 3: Content */}
      <motion.div 
        className="relative z-30 h-full flex flex-col justify-center items-center text-center px-4 pt-20"
        style={{ y: textY, opacity: textOpacity }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-shadow-lg">
          A Journey Through India
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 mb-10 text-shadow">
          Find your next story in the land of vibrant cultures and timeless wonders.
        </p>

        <div className="max-w-2xl mx-auto w-full">
          <div className="relative">
            <input 
              type="search" 
              placeholder="Search for a destination or experience..." 
              className="w-full bg-white/10 backdrop-blur-md text-white placeholder-gray-300 rounded-full py-4 pl-6 pr-20 border border-white/20 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            />
            <button className="absolute top-1/2 right-2 -translate-y-1/2 flex items-center justify-center bg-orange-500 hover:bg-orange-600 rounded-full w-12 h-12 transition">
              <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center mt-4 space-x-2">
            <span className="text-sm text-gray-300 mr-2">Popular:</span>
            {popularSearches.map((term) => (
              <button 
                key={term}
                className="text-sm bg-white/10 backdrop-blur-md rounded-full px-3 py-1 my-1 hover:bg-white/20 transition"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
