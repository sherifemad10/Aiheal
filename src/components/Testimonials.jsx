import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "It feels like having a consultant who understands me without judgment.",
      name: "Sarah J.",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop"
    },
    {
      quote: "The insights are simply so powerful. My stress levels finally make sense.",
      name: "David M.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop"
    },
    {
      quote: "Real mental health companion. Has truly deeply changed how I think.",
      name: "Emily R.",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-semibold text-white tracking-tight">
            What Our User Says
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative rounded-2xl overflow-hidden h-[450px] group"
            >
              <img 
                src={test.img} 
                alt={test.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 z-10 text-white">
                <p className="text-lg font-light mb-4 leading-relaxed group-hover:-translate-y-2 transition-transform duration-500">"{test.quote}"</p>
                <div className="h-0.5 w-8 bg-blue-400 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>
                <p className="text-sm font-medium text-blue-200">{test.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
