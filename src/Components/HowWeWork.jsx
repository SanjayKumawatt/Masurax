import React from 'react';
import { motion } from 'framer-motion';
import { Map, Database, Ghost, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';

const HowWeWork = () => {
  
  // Animation Variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5 }
    })
  };

  return (
    <section className="relative w-full py-24 bg-[#050505] text-white overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[2px] bg-blue-500"></span>
            <span className="text-blue-400 uppercase tracking-widest text-sm font-bold">
              Process
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">How We Work</h2>
        </motion.div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Card 1: Friction Mapping */}
          <motion.div 
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="group p-8 rounded-2xl bg-[#0A0F18] border border-white/10 hover:border-red-500/30 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-500/10 rounded-lg">
                <Map className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold">1. The “Friction Mapping” Method</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Before we build anything, we map the full journey of a user or workflow and highlight every <span className="text-white font-medium">micro-friction</span>:
            </p>
            
            {/* Friction Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {["Decision Friction", "Cognitive Load", "Repeated Patterns", "Wasted Seconds", "Unclear Feedback", "User Hesitations", "Interface Ambiguities"].map((tag, i) => (
                <span key={i} className="px-3 py-1 text-xs font-medium bg-red-900/20 text-red-300 border border-red-500/20 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-500 italic border-l-2 border-red-500/50 pl-3">
              Each friction point becomes a design challenge.
            </p>
          </motion.div>


          {/* Card 2: Single Source of Truth */}
          <motion.div 
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="group p-8 rounded-2xl bg-[#0A0F18] border border-white/10 hover:border-blue-500/30 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <Database className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold">2. The “Single Source of Truth” Principle</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Products break when information is duplicated or scattered. Our rule is absolute:
            </p>
            
            <div className="bg-blue-900/10 p-6 rounded-xl border border-blue-500/20 mb-4">
              <p className="text-blue-100 font-medium text-lg text-center">
                "Every piece of data must have one home. Everything else references it."
              </p>
            </div>
            
            <p className="text-sm text-gray-500">
              This keeps systems predictable, expandable, and maintainable.
            </p>
          </motion.div>


          {/* Card 3: Invisible Layer */}
          <motion.div 
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="group p-8 rounded-2xl bg-[#0A0F18] border border-white/10 hover:border-purple-500/30 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-purple-500/10 rounded-lg">
                <Ghost className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold">3. The “Invisible Layer” Engineering</h3>
            </div>
            <p className="text-gray-400 mb-6">
              We prefer engineering that users never see. Good technology is invisible. If users notice it, it’s probably doing something wrong.
            </p>
            
            <ul className="space-y-3 mb-6">
              {["Automatic Syncing", "Silent Error Correction", "Latency Balancing", "Context Caching", "Behavioural Predictions"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-purple-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>


          {/* Card 4: Documentation */}
          <motion.div 
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="group p-8 rounded-2xl bg-[#0A0F18] border border-white/10 hover:border-green-500/30 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <FileText className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold">4. Documentation as a Design Tool</h3>
            </div>
            <p className="text-gray-400 mb-6">
              We write extensive internal documents — not for compliance, but for clarity. Writing forces us to justify decisions.
            </p>
            
            <div className="space-y-2 mb-6 border-l-2 border-gray-800 pl-4">
              {["Diagrams of assumed user behaviour", "Detailed failure scenario maps", "Architectural essays", "Reasoning logs", "Experiment journals"].map((doc, i) => (
                <p key={i} className="text-sm text-gray-400 hover:text-green-400 transition-colors cursor-default">
                  • {doc}
                </p>
              ))}
            </div>

            <p className="text-white font-semibold text-center mt-auto py-3 bg-white/5 rounded-lg border border-white/10">
              "If we can’t explain it, we don’t build it."
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HowWeWork;