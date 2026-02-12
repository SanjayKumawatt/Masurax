import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, PenTool, Database, XCircle, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Careers = () => {

  const roles = [
    {
      title: "1. Frontend Developer (React / Flutter)",
      subtitle: "Instead of asking for years of experience, we ask: Can you explain why your code is written the way it is?",
      icon: Code2,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "hover:border-cyan-500/30",
      tasks: [
        "Converting reasoning into design",
        "Building humane interfaces",
        "Reducing cognitive load through structure",
        "Improving clarity, not complexity"
      ]
    },
    {
      title: "2. Product Strategy & Research Associate",
      subtitle: "You will spend more time thinking, reading, and writing than building.",
      icon: BrainCircuit,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "hover:border-purple-500/30",
      tasks: [
        "Mapping real-world problems",
        "Writing deep breakdowns of behavioural patterns",
        "Creating hypothesis documents",
        "Analyzing what should NOT be built"
      ]
    },
    {
      title: "3. Communication & Narrative Lead",
      subtitle: "This role is not about marketing. It’s about explaining difficult ideas in simple language.",
      icon: PenTool,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
      border: "hover:border-pink-500/30",
      tasks: [
        "Write articles & craft explanations",
        "Narrate product reasoning",
        "Turn research into stories",
        "Bridge the gap between code and humans"
      ]
    },
    {
      title: "4. Data Research Assistant",
      subtitle: "You will transform raw data into patterns, not charts.",
      icon: Database,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "hover:border-emerald-500/30",
      tasks: [
        "Structuring messy information",
        "Spotting abnormalities",
        "Creating interpretation notes",
        "Preparing data for AI workflows"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20 font-sans selection:bg-cyan-500/30">
      
      {/* Background Noise/Gradient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* 1. HERO HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium tracking-wide text-gray-300">Hiring Thinkers, Not Just Coders</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Working at Masurak Means You Will <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Think More Than You Code
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 leading-relaxed">
            We are looking for people who enjoy writing long analyses, debating architectural choices, reading research papers, and finding patterns no one else sees.
          </p>
        </motion.div>


        {/* 2. CULTURE GRID: Not Typical vs Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          
          {/* What We Are Not */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-3xl bg-[#0A0F18] border border-red-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <XCircle size={120} />
            </div>
            <h3 className="text-2xl font-bold text-red-400 mb-6">We are NOT a typical workplace.</h3>
            <ul className="space-y-4 relative z-10">
              {["We don’t have layers of managers.", "We don’t have endless meetings.", "We don’t ship half-finished things."].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300 text-lg">
                  <XCircle className="w-5 h-5 text-red-500 min-w-[20px]" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* What We Value */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-3xl bg-[#0A0F18] border border-green-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CheckCircle2 size={120} />
            </div>
            <h3 className="text-2xl font-bold text-green-400 mb-6">We Value:</h3>
            <div className="flex flex-wrap gap-3 relative z-10">
              {["Curiosity", "Articulation", "Structured Thinking", "Patience", "Intellectual Honesty"].map((tag, i) => (
                <span key={i} className="px-5 py-2 rounded-full bg-green-500/10 text-green-300 border border-green-500/20 text-base font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>


        {/* 3. OPEN ROLES GRID */}
        <div className="mb-8 flex items-center gap-4">
            <h3 className="text-3xl font-bold">Open Roles</h3>
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-mono text-gray-400">REMOTE / HYBRID</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group p-8 rounded-2xl bg-[#0F131F] border border-white/5 ${role.border} transition-all duration-300 hover:shadow-2xl hover:shadow-black/50`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`p-4 rounded-xl ${role.bg}`}>
                  <role.icon size={32} className={role.color} />
                </div>
              </div>
              
              <h4 className="text-2xl font-bold text-white mb-4">{role.title}</h4>
              <p className="text-gray-400 text-base mb-8 italic border-l-2 border-white/10 pl-4 leading-relaxed">
                "{role.subtitle}"
              </p>
              
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Key Responsibilities</p>
                <ul className="space-y-3">
                    {role.tasks.map((task, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                        <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${role.color.replace('text-', 'bg-')}`}></div>
                        {task}
                    </li>
                    ))}
                </ul>
              </div>

              <Link to={"/contact"} className="inline-flex items-center gap-2 text-sm font-bold text-white bg-white/5 hover:bg-white/10 px-6 py-3 rounded-lg border border-white/10 hover:border-white/30 transition-all w-full justify-center sm:w-auto"
              >
                Apply Now <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* 4. BOTTOM CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto p-8 rounded-3xl bg-gradient-to-b from-[#0F131F] to-transparent border border-white/5"
        >
          <p className="text-gray-500 mb-4 text-lg">Don't see a role that fits?</p>
          <h3 className="text-2xl text-white font-bold mb-6">If you think you belong here, write to us anyway.</h3>
          <Link to={"/contact"} className="inline-block border-b border-cyan-500 text-cyan-400 hover:text-white transition-colors pb-1 text-lg font-medium">
            Send us your reasoning &rarr;
          </Link>
        </motion.div>

      </div>
    </div>
  );
};

export default Careers;