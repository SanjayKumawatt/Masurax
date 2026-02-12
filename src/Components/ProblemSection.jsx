import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // Link added for future safety
import { Activity, Layers, Zap, X, ShieldCheck } from 'lucide-react';

const ProblemsSection = () => {
  
  const problems = [
    {
      icon: Activity,
      title: "1. People are drowning in digital noise.",
      desc: "Most apps add more work instead of removing it. Notifications, dashboards, buttons, settings… Software is becoming heavier every year.",
      question: "What would a product look like if it respected time and attention?"
    },
    {
      icon: Layers,
      title: "2. Businesses don’t need more tools — they need clarity.",
      desc: "Workflows spread across 5–10 apps create confusion instead of productivity.",
      question: "Can a system unify information without becoming another piece of clutter?"
    },
    {
      icon: Zap,
      title: "3. Modern software is fast, but decisions are still slow.",
      desc: "We found that bottlenecks often came from disorganized data, not missing features.",
      question: "Can we build products that help users reach conclusions faster, not just store more data?"
    }
  ];

  return (
    <section className="relative w-full py-24 bg-[#050505] text-white overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[2px] bg-cyan-500"></span>
            <span className="text-cyan-400 uppercase tracking-widest text-sm font-semibold">
              📝 Article
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">The Real Problems We Saw</h2>
        </motion.div>

        {/* 3 Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative p-6 rounded-2xl bg-[#0A0F18] border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
                <item.icon className="w-6 h-6 text-cyan-400" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-100 mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 border-l-2 border-gray-700 pl-4">
                {item.desc}
              </p>

              {/* The Question Box */}
              <div className="mt-auto bg-gradient-to-br from-cyan-900/20 to-purple-900/20 p-4 rounded-xl border border-white/5">
                <p className="text-xs text-cyan-400 font-bold uppercase mb-1">We Asked:</p>
                <p className="text-white italic text-base">"{item.question}"</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Identity Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center bg-[#0F131F] rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden"
        >
           {/* Decorative Blur */}
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[80px]" />

           <h3 className="text-2xl md:text-3xl font-semibold mb-8 relative z-10">
             These observations shaped our identity:
           </h3>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 relative z-10">
             {[
               "We don’t rush to release features.",
               "We don’t build unless the reasoning is strong.",
               "We don’t copy what already exists."
             ].map((text, i) => (
               <div key={i} className="flex flex-col items-center gap-3">
                 <div className="p-2 bg-red-500/10 rounded-full">
                    <X className="w-5 h-5 text-red-400" />
                 </div>
                 <p className="text-gray-300 font-medium">{text}</p>
               </div>
             ))}
           </div>

           <div className="space-y-4 relative z-10">
             <p className="text-gray-500 uppercase tracking-widest text-sm">The Verdict</p>
             <h4 className="text-3xl md:text-4xl font-bold text-white leading-tight">
               Masurak is <span className="text-red-400 line-through decoration-2 decoration-red-500/50">not an IT service provider.</span>
             </h4>
             <h4 className="text-2xl md:text-3xl font-light text-cyan-100">
               Masurak is a <span className="font-bold text-cyan-400">research-led product studio</span> built on slow thinking and deep exploration.
             </h4>
           </div>

           {/* Optional: Agar future me yahan bhi button chahiye ho */}
           <div className="mt-10 relative z-10">
              <Link to="/contact" className="inline-block border-b border-cyan-500 text-cyan-400 hover:text-white transition-colors pb-1 text-sm font-medium">
                Talk to our Research Team &rarr;
              </Link>
           </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ProblemsSection;