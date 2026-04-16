import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 w-full z-50 bg-white/40 backdrop-blur-xl px-6 lg:px-12 py-5 flex items-center justify-between border-b border-white/30 shadow-sm"
    >
      <div className="flex items-center gap-2 z-10">
        <span className="text-xl font-semibold tracking-tight text-primary-dark">Aiheal</span>
      </div>
      
      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-10 text-sm font-medium text-gray-600">
        <a href="#home" className="hover:text-primary-dark transition-colors">Home</a>
        <a href="#about" className="hover:text-primary-dark transition-colors">About</a>
        <a href="#services" className="hover:text-primary-dark transition-colors">Services</a>
        <a href="#journal" className="hover:text-primary-dark transition-colors">Journal</a>
      </div>

      <div className="z-10">
        <a 
          href="https://wa.me/201210587417" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block bg-white text-primary-dark font-medium px-6 py-2.5 rounded-full text-sm shadow-sm hover:shadow-md transition-all hover:scale-105 active:scale-95"
        >
          Consult Now
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
