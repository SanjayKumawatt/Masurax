import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Clock, Layers, Zap, XCircle, BrainCircuit } from 'lucide-react';

const About = () => {
  
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20 font-sans selection:bg-cyan-500/30">
      
      {/* 1. HERO SECTION: Philosophy */}
      <section className="max-w-4xl mx-auto px-6 mb-32 text-center md:text-left">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500">
              Masurak Solutions
            </span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-cyan-400 font-medium italic mb-10">
            "Our work begins where instructions end."
          </h2>

          <div className="space-y-6 text-lg md:text-xl text-gray-400 leading-relaxed text-justify md:text-left">
            <p>
              Most technology is built to check boxes. <strong className="text-white">We build technology to answer questions.</strong>
            </p>
            <p>
              At Masurak Solutions, we develop digital systems by diving deep into how people actually interact with information, tools, and environments. Our work is less about “innovation” and more about understanding the <span className="text-cyan-200 decoration-cyan-500/30 underline underline-offset-4">invisible mechanics</span> that make a product genuinely useful.
            </p>
            <p className="font-medium text-white">
              We read patterns. We observe friction. We dissect workflows.
            </p>
            <p>
              And from that, we create products that operate quietly in the background, solving problems people did not yet know how to describe.
            </p>
          </div>

          <div className="mt-12 p-6 border-l-4 border-gray-700 bg-white/5 rounded-r-xl">
            <p className="text-gray-300 italic">
              "This website is not a catalogue. It is a window into how we think, what we experiment with, and the reasoning behind the products we are building."
            </p>
          </div>
        </motion.div>
      </section>


      {/* 2. ORIGIN STORY SECTION */}
      <section className="max-w-5xl mx-auto px-6 mb-32">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="relative p-8 md:p-12 rounded-3xl bg-[#0A0F18] border border-white/10 overflow-hidden"
        >
          {/* Decorative BG */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-[2px] bg-purple-500"></span>
                <span className="text-purple-400 uppercase tracking-widest text-sm font-bold">
                  About Masurak
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                A Startup Built Around Questions That Don’t Have Easy Answers
              </h3>
              <p className="text-gray-400 mb-4 leading-relaxed">
                When <strong className="text-white">MASURAK SOLUTIONS (OPC) PRIVATE LIMITED</strong> was incorporated on <span className="text-white">January 1, 2026</span>, the intent wasn’t to enter the software market — but to study it.
              </p>
              <p className="text-gray-400 leading-relaxed">
                The core idea was simple. This question led us down months of research, observation, and field notes that shaped the foundations of Masurak.
              </p>
            </div>

            {/* Quote Card */}
            <div className="bg-gradient-to-br from-purple-900/20 to-[#050505] p-8 rounded-2xl border border-purple-500/20 shadow-xl flex flex-col items-center text-center">
              <Quote className="w-10 h-10 text-purple-400 mb-4 opacity-50" />
              <p className="text-xl md:text-2xl text-white font-serif italic mb-4">
                “If we start from the problem and not the product, what would we build?”
              </p>
              <span className="text-xs text-purple-300 uppercase tracking-widest">Core Philosophy</span>
            </div>
          </div>
        </motion.div>
      </section>


      {/* 3. THE ARTICLE (Problems) */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <motion.div
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           variants={fadeInUp}
        >
          <div className="flex items-center gap-3 mb-8">
             <BrainCircuit className="w-6 h-6 text-cyan-400" />
             <h3 className="text-2xl font-bold text-white">📝 Article: The Real Problems We Saw</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Problem 1 */}
            <div className="p-6 rounded-2xl bg-[#0F131F] border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group">
              <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-5 h-5 text-red-400" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">1. People are drowning in digital noise.</h4>
              <p className="text-gray-400 text-sm mb-4">
                Most apps add more work instead of removing it. Notifications, dashboards, buttons... Software is becoming heavier every year.
              </p>
              <div className="mt-auto pt-4 border-t border-white/5">
                <p className="text-xs text-cyan-500 font-bold uppercase mb-1">We Asked:</p>
                <p className="text-sm text-gray-200 italic">"What would a product look like if it respected time and attention?"</p>
              </div>
            </div>

            {/* Problem 2 */}
            <div className="p-6 rounded-2xl bg-[#0F131F] border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group">
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                <Layers className="w-5 h-5 text-blue-400" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">2. Businesses don’t need more tools — they need clarity.</h4>
              <p className="text-gray-400 text-sm mb-4">
                Workflows spread across 5–10 apps create confusion instead of productivity.
              </p>
              <div className="mt-auto pt-4 border-t border-white/5">
                <p className="text-xs text-cyan-500 font-bold uppercase mb-1">We Asked:</p>
                <p className="text-sm text-gray-200 italic">"Can a system unify information without becoming another piece of clutter?"</p>
              </div>
            </div>

            {/* Problem 3 */}
            <div className="p-6 rounded-2xl bg-[#0F131F] border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group">
              <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-yellow-400" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">3. Decisions are still slow.</h4>
              <p className="text-gray-400 text-sm mb-4">
                We found that bottlenecks often came from disorganized data, not missing features.
              </p>
              <div className="mt-auto pt-4 border-t border-white/5">
                <p className="text-xs text-cyan-500 font-bold uppercase mb-1">We Asked:</p>
                <p className="text-sm text-gray-200 italic">"Can we build products that help users reach conclusions faster, not just store more data?"</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>


      {/* 4. IDENTITY / CONCLUSION */}
      <section className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           variants={fadeInUp}
           className="bg-gradient-to-b from-[#0A0F18] to-transparent p-10 rounded-3xl border border-white/10"
        >
           <h3 className="text-2xl font-semibold mb-8">These observations shaped our identity:</h3>
           
           <div className="flex flex-col md:flex-row justify-center gap-6 mb-12">
              <div className="flex items-center gap-2 text-gray-300 bg-white/5 px-4 py-2 rounded-full">
                <XCircle className="w-4 h-4 text-red-400" /> We don’t rush to release features.
              </div>
              <div className="flex items-center gap-2 text-gray-300 bg-white/5 px-4 py-2 rounded-full">
                <XCircle className="w-4 h-4 text-red-400" /> We don’t build without strong reasoning.
              </div>
              <div className="flex items-center gap-2 text-gray-300 bg-white/5 px-4 py-2 rounded-full">
                <XCircle className="w-4 h-4 text-red-400" /> We don’t copy popular trends.
              </div>
           </div>

           <div className="space-y-4">
             <p className="text-gray-500 uppercase tracking-widest text-sm font-semibold">The Verdict</p>
             <h4 className="text-3xl md:text-5xl font-bold text-white leading-tight">
               Masurak is <span className="text-red-400 line-through decoration-2 decoration-red-500/50 opacity-70">not an IT service provider.</span>
             </h4>
             <h4 className="text-2xl md:text-4xl font-light text-cyan-100 mt-4">
               Masurak is a <span className="font-bold text-cyan-400">research-led product studio</span> built on slow thinking and deep exploration.
             </h4>
           </div>
        </motion.div>
      </section>

    </div>
  );
};

export default About;