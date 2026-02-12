import React from 'react';
import { motion } from 'framer-motion';
import { Map, Database, Ghost, FileText, AlertTriangle, Check, ArrowRight } from 'lucide-react';

const HowWeWork = () => {
  
  // Animation Variants
  const sectionVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20 font-sans">
      
      {/* 1. PAGE HEADER */}
      <section className="max-w-4xl mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm mb-4 block">
            Our Methodology
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            How We Work
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We don't just write code. We deconstruct problems, enforce logic, and engineer invisibility.
          </p>
        </motion.div>
      </section>


      {/* 2. FRICTION MAPPING SECTION */}
      <section className="max-w-6xl mx-auto px-6 mb-32">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariant}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div className="order-2 md:order-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20">
                <Map className="w-8 h-8 text-red-500" />
              </div>
              <h2 className="text-3xl font-bold">1. The “Friction Mapping” Method</h2>
            </div>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Before we build anything, we map the full journey of a user or workflow and highlight every <span className="text-red-400 font-medium">micro-friction</span>.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {["Decision friction", "Cognitive load", "Repeated patterns", "Wasted seconds", "Unclear feedback", "User hesitations", "Interface ambiguities"].map((item, i) => (
                <span key={i} className="px-4 py-2 bg-[#0A0F18] border border-red-500/20 text-red-200 text-sm rounded-lg flex items-center gap-2">
                  <AlertTriangle className="w-3 h-3" /> {item}
                </span>
              ))}
            </div>
            <p className="text-white font-medium italic border-l-4 border-red-500 pl-4">
              "Each friction point becomes a design challenge."
            </p>
          </div>
          {/* Visual/Abstract Representation */}
          <div className="order-1 md:order-2 h-full min-h-[300px] bg-gradient-to-br from-red-900/10 to-transparent rounded-3xl border border-red-500/10 relative overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
             <Map className="w-32 h-32 text-red-500/20" />
          </div>
        </motion.div>
      </section>


      {/* 3. SINGLE SOURCE OF TRUTH */}
      <section className="max-w-6xl mx-auto px-6 mb-32">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariant}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div className="h-full min-h-[300px] bg-gradient-to-br from-blue-900/10 to-transparent rounded-3xl border border-blue-500/10 relative overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
             <Database className="w-32 h-32 text-blue-500/20" />
          </div>

          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                <Database className="w-8 h-8 text-blue-500" />
              </div>
              <h2 className="text-3xl font-bold">2. The “Single Source of Truth” Principle</h2>
            </div>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Products break when information is duplicated or scattered. To keep systems predictable, expandable, and maintainable, we follow one rule:
            </p>
            
            <div className="bg-[#0A0F18] p-8 rounded-2xl border-l-4 border-blue-500 mb-6">
              <h3 className="text-blue-400 font-bold text-xl mb-2">Our Rule:</h3>
              <p className="text-white text-2xl font-light">
                "Every piece of data must have one home. Everything else references it."
              </p>
            </div>
          </div>
        </motion.div>
      </section>


      {/* 4. INVISIBLE LAYER */}
      <section className="max-w-6xl mx-auto px-6 mb-32">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariant}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div className="order-2 md:order-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
                <Ghost className="w-8 h-8 text-purple-500" />
              </div>
              <h2 className="text-3xl font-bold">3. The “Invisible Layer” Philosophy</h2>
            </div>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              We prefer engineering that users never see. Good technology is invisible. If users notice it, it’s probably doing something wrong.
            </p>
            <ul className="space-y-4 mb-8">
              {["Automatic syncing", "Silent error correction", "Latency balancing", "Context caching", "Behavioural predictions"].map((item, i) => (
                 <li key={i} className="flex items-center gap-3 text-gray-200 bg-purple-500/5 p-3 rounded-lg border border-purple-500/10">
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                    {item}
                 </li>
              ))}
            </ul>
          </div>
           {/* Visual */}
           <div className="order-1 md:order-2 h-full min-h-[300px] bg-gradient-to-br from-purple-900/10 to-transparent rounded-3xl border border-purple-500/10 relative overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
             <Ghost className="w-32 h-32 text-purple-500/20" />
          </div>
        </motion.div>
      </section>


      {/* 5. DOCUMENTATION */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariant}
          className="bg-[#0A0F18] rounded-3xl p-8 md:p-16 border border-white/5 relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-green-900/10 rounded-full blur-[80px]" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
             <div className="inline-block p-4 bg-green-500/10 rounded-full mb-6">
                <FileText className="w-8 h-8 text-green-400" />
             </div>
             <h2 className="text-3xl md:text-4xl font-bold mb-6">4. Documentation as a Design Tool</h2>
             <p className="text-gray-400 text-lg mb-8 leading-relaxed">
               We write extensive internal documents — not for compliance, but for clarity. Writing forces us to justify decisions.
             </p>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-12">
                {["Diagrams of assumed user behaviour", "Detailed failure scenario maps", "Architectural essays", "Reasoning logs", "Experiment journals"].map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>{doc}</span>
                  </div>
                ))}
             </div>

             <div className="inline-block px-8 py-4 bg-green-500/10 border border-green-500/20 rounded-full">
                <p className="text-green-300 font-bold text-lg">
                  "If we can’t explain it, we don’t build it."
                </p>
             </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default HowWeWork;