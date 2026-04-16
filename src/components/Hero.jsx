import React from 'react';
import { motion } from 'framer-motion';
import { ScanFace, Battery, Activity, Smile } from 'lucide-react';
import heroImage from '../assets/heroo.jpeg';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 lg:px-12 flex items-center justify-center overflow-hidden" id="home">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-100/50 to-background -z-10" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <h1 className="text-5xl lg:text-7xl font-semibold leading-[1.1] text-gray-800 tracking-tight mb-8">
            AI-Powered<br />
            Mental Health<br />
            Consulting for<br />
            Well-Being
          </h1>
          <p className="text-gray-500 text-lg max-w-md">
            Get instant guidance, evidence-based coping strategies tailored to your emotional patterns.
          </p>
        </motion.div>

        {/* Right Visuals */}
        <div className="relative h-[600px] w-full flex items-center justify-center">
          {/* Main Hand Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute inset-0 z-0"
          >
            <img
              src={heroImage}
              alt="heroImage"
              className="w-full h-full object-cover rounded-[3rem] opacity-90 shadow-2xl mix-blend-multiply"
            />
          </motion.div>

          {/* Floating Glass Box - Scanner */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute bottom-10 left-10 glass p-4 pr-16 flex items-center gap-4 z-10"
          >
            <div className="bg-primary-dark/10 p-3 rounded-full">
              <ScanFace className="w-5 h-5 text-primary-dark" />
            </div>
            <span className="text-sm font-medium text-gray-700">Scanning Your Emotion...</span>
          </motion.div>

          {/* Floating Glass Stats Box */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute top-20 right-[-2rem] glass p-6 w-64 z-10"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                <span className="flex items-center gap-1"><Battery className="w-3 h-3" /> Energy Level</span>
                <span>45%</span>
              </div>
              <div className="w-full bg-white/50 rounded-full h-1.5 object-cover overflow-hidden">
                <div className="bg-primary-dark h-full rounded-full w-[45%]" />
              </div>

              <div className="flex items-center justify-between text-xs font-medium text-gray-500 mt-4">
                <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> Emotional Clarity</span>
                <span>65%</span>
              </div>
              <div className="w-full bg-white/50 rounded-full h-1.5 object-cover overflow-hidden">
                <div className="bg-blue-400 h-full rounded-full w-[65%]" />
              </div>

              <div className="flex items-center justify-between text-xs font-medium text-gray-500 mt-4">
                <span className="flex items-center gap-1"><Smile className="w-3 h-3" /> Energy Reset</span>
                <span>80%</span>
              </div>
              <div className="w-full bg-white/50 rounded-full h-1.5 object-cover overflow-hidden">
                <div className="bg-green-400 h-full rounded-full w-[80%]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
