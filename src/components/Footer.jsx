import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-primary-dark pt-12 pb-8 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Massive Text Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-24 relative"
        >
          {/* Faded background text */}
          <span className="absolute inset-x-0 w-full text-center text-[15rem] leading-none font-bold text-white/5 uppercase select-none -translate-y-1/4 pointer-events-none tracking-tighter">
            Aiheal Aiheal
          </span>
          {/* Main big text */}
          <h2 className="text-[8rem] lg:text-[12rem] font-bold text-white tracking-tighter leading-none relative z-10 select-none">
            Aiheal
          </h2>
        </motion.div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white/70 text-sm font-light border-t border-white/10 pt-12">
          <div>
            <span className="text-white font-medium mb-4 block">About</span>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Models</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>
          <div>
            <span className="text-white font-medium mb-4 block">Product</span>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Testimonials</a></li>
            </ul>
          </div>
          <div>
            <span className="text-white font-medium mb-4 block">Research</span>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Clinical Trials</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Whitepapers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Journal</a></li>
            </ul>
          </div>
          <div>
            <span className="text-white font-medium mb-4 block">Information</span>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Aiheal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
