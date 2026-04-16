import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BrainCircuit } from 'lucide-react';
import AiMental from '../assets/AiMental.jpeg';
import SmartJournaling from '../assets/SmartJournaling.jpg';

const Features = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white" id="services">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 tracking-tight">
            Advanced Mental Wellness,<br />
            Powered by Intelligent
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6 mb-20 overflow-hidden relative">

          {/* Main Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative rounded-[2rem] overflow-hidden h-[400px] border border-gray-100 shadow-xl group"
          >
            <img
              src={AiMental}
              alt="Woman with phone"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/20 to-transparent" />

            <div className="absolute top-6 left-6 right-6">
              <h3 className="text-white text-xl font-medium flex items-center gap-2">
                Ai Mental Health Advisor <Sparkles className="w-5 h-5 text-blue-300" />
              </h3>
              <p className="text-gray-200 mt-2 text-sm max-w-sm">
                Get instant guidance, evidence-based coping strategies tailored to your emotional patterns.
              </p>
            </div>

            {/* Glass Box overlay internal */}
            <div className="absolute bottom-6 right-6 glass-dark p-4 w-48 z-10 flex items-center gap-4">
              <BrainCircuit className="w-8 h-8 text-blue-400" />
              <div>
                <p className="text-xs text-gray-300 uppercase tracking-wider">Emotional State</p>
                <p className="text-2xl text-white font-semibold">23%</p>
              </div>
            </div>
          </motion.div>

          {/* Secondary Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/3 relative rounded-[2rem] bg-gray-900 border border-gray-800 p-8 flex flex-col justify-end h-[400px] overflow-hidden group"
          >
            <img
              src={SmartJournaling}
              alt="SmartJournaling"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay Gradient for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent z-0" />
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent z-0"></div>
            <h3 className="text-white text-xl font-medium mb-3 relative z-10">Smart Journaling</h3>
            <p className="text-gray-400 text-sm relative z-10">
              Use guided prompts and let our AI system extract meaningful insights from what matters.
            </p>
          </motion.div>
        </div>

        {/* Text paragraph */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center mt-12"
        >
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            AI engine analyzes <span className="font-semibold text-gray-800">emotional patterns</span>, cognitive signals, and behavioral trends to deliver precise, evidence-based mental well-being guidance.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
