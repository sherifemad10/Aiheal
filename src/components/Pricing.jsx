import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing = () => {
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 tracking-tight">
            Flexible for helping your need
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Standard Plan Info (Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-medium text-gray-900 mb-2">Standard Plan</h3>
              <p className="text-gray-500 text-sm max-w-sm">
                Get intelligent guidance and precise therapies tailored to your emotional health.
              </p>
            </div>

            <div className="flex items-center gap-12 pt-4">
              <div>
                <p className="text-4xl font-semibold text-gray-900 mb-1">20+</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Personalized<br/>Sessions</p>
              </div>
              <div>
                <p className="text-4xl font-semibold text-gray-900 mb-1">10x</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Instant<br/>Analysis</p>
              </div>
            </div>
          </motion.div>

          {/* Premium Plan Card (Right) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-primary hover:shadow-2xl transition-shadow duration-500 rounded-3xl p-8 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10 flex flex-col h-full justify-between gap-8">
              <div>
                <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-medium mb-6">
                  Premium Plan
                </div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-5xl font-semibold">$100</span>
                  <span className="text-blue-200 mb-1">/mo</span>
                </div>
                <p className="text-sm text-blue-100 max-w-xs">
                  Proactive tracking of health and unlimited AI advisor analysis.
                </p>
              </div>

              <div className="space-y-4 pt-8 border-t border-white/20">
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 p-1 rounded-full"><Check className="w-3 h-3 text-white"/></div>
                  <span className="text-sm text-gray-100">Comprehensive Emotional Evaluation</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 p-1 rounded-full"><Check className="w-3 h-3 text-white"/></div>
                  <span className="text-sm text-gray-100">AI Guided Mental Health Plan</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
