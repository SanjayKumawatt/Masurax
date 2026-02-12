import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Microscope, FlaskConical } from 'lucide-react';

const WhyUs = () => {
  
  const reasons = [
    "Slow, thoughtful engineering",
    "Written reasoning behind decisions",
    "Long-term architecture",
    "Deep research",
    "Systems built with care, not haste"
  ];

  return (
    <section className="relative w-full py-24 bg-[#050505] text-white overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px]" />
      
      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        
        {/* Section Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-2 mb-8"
        >
          <span className="w-8 h-[2px] bg-cyan-500"></span>
          <span className="text-cyan-400 uppercase tracking-widest text-sm font-bold">
            Why People Work With Us
          </span>
          <span className="w-8 h-[2px] bg-cyan-500"></span>
        </motion.div>

        {/* Main Headline */}
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold leading-tight mb-8"
        >
          Because we treat software like a <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            field of study
          </span>, not an industry.
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-xl text-gray-400 max-w-2xl mx-auto mb-16"
        >
          Most companies sell software. <strong className="text-white">We investigate it.</strong>
        </motion.p>

        {/* Values List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-3xl mx-auto text-left mb-20">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + (index * 0.1) }}
              className="flex items-center gap-4 group"
            >
              <div className="p-1 rounded-full bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="text-lg text-gray-300 group-hover:text-white transition-colors">
                {item}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Final Quote Box */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-b from-[#0F131F] to-[#050505] border border-white/10"
        >
          {/* Floating Icon */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 p-4 bg-[#050505] border border-white/10 rounded-full shadow-xl">
             <Microscope className="w-8 h-8 text-cyan-400" />
          </div>

          <h3 className="text-2xl md:text-3xl font-medium text-white mt-4 mb-2">
            "Masurak is small, but not limited."
          </h3>
          <p className="text-lg text-gray-400 italic">
            We operate like a <span className="text-cyan-300 underline underline-offset-4 decoration-cyan-500/30">research lab disguised as a startup</span>.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyUs;