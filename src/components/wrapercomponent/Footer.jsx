"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <footer className="relative text-gray-300 border-t border-gray-800 overflow-hidden">
      {/* Background Image and Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/footerImg.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative max-w-screen-xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          
          {/* Brand Section */}
          <motion.div className="md:col-span-1" variants={itemVariants}>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-white to-green-500 bg-clip-text text-transparent mb-2">
              Discover India
            </h3>
            <p className="text-gray-400 text-sm">
              Showcasing the soul of India, one story at a time.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><motion.a href="/about" whileHover={{ x: 5 }} className="hover:text-white transition-colors">About Us</motion.a></li>
              <li><motion.a href="/blog" whileHover={{ x: 5 }} className="hover:text-white transition-colors">Blog</motion.a></li>
              <li><motion.a href="/contact" whileHover={{ x: 5 }} className="hover:text-white transition-colors">Contact</motion.a></li>
            </ul>
          </motion.div>

          {/* Explore */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-white tracking-wider uppercase mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><motion.a href="/states" whileHover={{ x: 5 }} className="hover:text-white transition-colors">States & UTs</motion.a></li>
              <li><motion.a href="/culture" whileHover={{ x: 5 }} className="hover:text-white transition-colors">Culture</motion.a></li>
              <li><motion.a href="/festivals" whileHover={{ x: 5 }} className="hover:text-white transition-colors">Festivals</motion.a></li>
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold text-white tracking-wider uppercase mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><motion.a href="/privacy-policy" whileHover={{ x: 5 }} className="hover:text-white transition-colors">Privacy Policy</motion.a></li>
              <li><motion.a href="/terms-of-service" whileHover={{ x: 5 }} className="hover:text-white transition-colors">Terms of Service</motion.a></li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="mt-12 border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
           <p className="text-sm text-gray-400 flex items-center justify-center sm:justify-start">
              Crafted with <i className="ri-heart-2-line text-red-500 mx-1.5"></i> in India
            </p>
          <p className="text-sm text-gray-500 mt-4 sm:mt-0">
            &copy; {new Date().getFullYear()} Discover India. All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;
