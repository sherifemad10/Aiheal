import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { q: "What does the AI do?", a: "The AI monitors your emotional states through guided journals and daily inputs to create highly personalized wellness patterns and coping strategies." },
    { q: "Is this therapy?", a: "No. This tool is a supportive wellness consultant, not a replacement for professional clinical therapy or diagnosis." },
    { q: "Is my data safe?", a: "Yes, we use the highest standard of mental health data encryption (HIPAA compliance parameters) to ensure complete privacy." },
    { q: "What makes it different?", a: "We blend continuous AI analysis with frameworks developed by world-class mental health professionals, ensuring hyper-personalized care." }
  ];

  return (
    <section className="py-24 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16">
        
        {/* Left Title */}
        <div className="lg:w-1/3">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-semibold text-white tracking-tight mb-4">
              Frequently<br />Asked Questions
            </h2>
            <button className="text-sm font-medium bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-full transition-colors flex items-center gap-2">
              Email Us
            </button>
          </motion.div>
        </div>

        {/* Right Accordion */}
        <div className="lg:w-2/3 space-y-2 text-white">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="border-b border-white/10"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-lg font-light">{faq.q}</span>
                {openIndex === idx ? (
                  <Minus className="w-5 h-5 text-gray-400" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-400" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-gray-400 font-light text-sm max-w-2xl">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
