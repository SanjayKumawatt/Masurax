import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, PenTool } from 'lucide-react';

const AboutSection = () => {
  // Animations variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative w-full py-20 bg-[#080c14] text-white overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-cyan-900/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Tag */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="flex items-center gap-2 mb-4"
        >
          <span className="h-[1px] w-10 bg-cyan-500"></span>
          <span className="text-cyan-400 font-medium tracking-widest text-sm uppercase">
            About Masurak Solutions
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Main Text */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-bold leading-tight">
              A Startup Built Around <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                Questions That Don’t Have Easy Answers
              </span>
            </motion.h2>

            <motion.div variants={fadeInUp} className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                When <strong className="text-white">MASURAK SOLUTIONS (OPC) PRIVATE LIMITED</strong> was incorporated on <span className="text-white">January 1, 2026</span>, the intent wasn’t to enter the software market — but to study it.
              </p>
              
              {/* Highlight Quote Card */}
              <div className="p-6 border-l-4 border-cyan-500 bg-white/5 rounded-r-xl backdrop-blur-sm">
                <p className="text-white text-xl italic font-light">
                  “If we start from the problem and not the product, what would we build?”
                </p>
              </div>

              <p>
                This question led us down months of research, observation, and field notes that shaped the foundations of Masurak. Below are excerpts from our internal notes — the same insights that guide our engineering and design approach today.
              </p>
            </motion.div>

            {/* CTA Button with Link */}
            <motion.div variants={fadeInUp} className="pt-4">
              <Link to="/about">
                <Link to={"/about"} className="group flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold transition-all hover:bg-cyan-50 text-base shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 active:scale-95">
                  Read Our Full Story
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Link>
            </motion.div>
          </motion.div>


          {/* Right Side: Visual/Features */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            {/* Abstract Grid Background */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0"></div>
            
            <div className="grid gap-6 relative z-10">
              {/* Feature 1 */}
              <motion.div 
                variants={{ hidden: { x: 50, opacity: 0 }, visible: { x: 0, opacity: 1, transition: { delay: 0.2 } } }}
                className="p-6 rounded-2xl bg-[#111625] border border-white/5 hover:border-cyan-500/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-cyan-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                  <Search className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Deep Observation</h3>
                <p className="text-gray-400 text-sm">We don't just write code; we study behaviors to understand the 'why' behind the 'what'.</p>
              </motion.div>

              {/* Feature 2 */}
              <motion.div 
                variants={{ hidden: { x: 50, opacity: 0 }, visible: { x: 0, opacity: 1, transition: { delay: 0.4 } } }}
                className="p-6 rounded-2xl bg-[#111625] border border-white/5 hover:border-purple-500/30 transition-colors group ml-0 lg:ml-8"
              >
                <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                  <BookOpen className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Field Notes</h3>
                <p className="text-gray-400 text-sm">Our foundations are built on months of rigorous documentation and market analysis.</p>
              </motion.div>

              {/* Feature 3 */}
              <motion.div 
                variants={{ hidden: { x: 50, opacity: 0 }, visible: { x: 0, opacity: 1, transition: { delay: 0.6 } } }}
                className="p-6 rounded-2xl bg-[#111625] border border-white/5 hover:border-pink-500/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-pink-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:bg-pink-500/20 transition-colors">
                  <PenTool className="w-6 h-6 text-pink-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Problem First</h3>
                <p className="text-gray-400 text-sm">We engineer backwards from the problem, ensuring every line of code has a purpose.</p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;