import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, PenTool, Database, XCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Careers = () => {

  const roles = [
    {
      title: "1. Frontend Developer (React / Flutter)",
      subtitle: "Instead of asking for years of experience, we ask: Can you explain why your code is written the way it is?",
      icon: Code2,
      color: "text-cyan-400",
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
      tasks: [
        "Structuring messy information",
        "Spotting abnormalities",
        "Creating interpretation notes",
        "Preparing data for AI workflows"
      ]
    }
  ];

  return (
    <section className="relative w-full py-24 bg-[#050505] text-white overflow-hidden">
      
      {/* Background Noise/Gradient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-medium tracking-wide text-gray-300">Hiring Thinkers, Not Just Coders</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Working at Masurak Means You Will <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Think More Than You Code
            </span>
          </h2>
          
          <p className="text-xl text-gray-400 leading-relaxed">
            We are looking for people who enjoy writing long analyses, debating architectural choices, reading research papers, and finding patterns no one else sees.
          </p>
        </motion.div>


        {/* Culture Grid: Not Typical vs Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          
          {/* What We Are Not */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-[#0A0F18] border border-red-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <XCircle size={100} />
            </div>
            <h3 className="text-2xl font-bold text-red-400 mb-6">We are NOT a typical workplace.</h3>
            <ul className="space-y-4">
              {["We don’t have layers of managers.", "We don’t have endless meetings.", "We don’t ship half-finished things."].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-400">
                  <XCircle className="w-5 h-5 text-red-500/50" />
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
            className="p-8 rounded-2xl bg-[#0A0F18] border border-green-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CheckCircle2 size={100} />
            </div>
            <h3 className="text-2xl font-bold text-green-400 mb-6">We Value:</h3>
            <div className="flex flex-wrap gap-3">
              {["Curiosity", "Articulation", "Structured Thinking", "Patience", "Intellectual Honesty"].map((tag, i) => (
                <span key={i} className="px-4 py-2 rounded-full bg-green-500/10 text-green-300 border border-green-500/20 text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>


        {/* Open Roles Grid */}
        <h3 className="text-3xl font-bold mb-12 border-l-4 border-white pl-4">Open Roles (With Depth)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-[#0F131F] border border-white/5 hover:border-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-900/10"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`p-3 rounded-lg bg-white/5 ${role.color}`}>
                  <role.icon size={28} />
                </div>
                <span className="text-xs font-mono text-gray-500 border border-gray-700 px-2 py-1 rounded">REMOTE / HYBRID</span>
              </div>
              
              <h4 className="text-xl font-bold text-white mb-3">{role.title}</h4>
              <p className="text-gray-400 text-sm mb-6 italic border-l-2 border-gray-700 pl-3">
                "{role.subtitle}"
              </p>
              
              <ul className="space-y-2 mb-8">
                {role.tasks.map((task, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${role.color.replace('text-', 'bg-')}`}></span>
                    {task}
                  </li>
                ))}
              </ul>

              <Link
                to={"/contact"}                className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-cyan-400 transition-colors"
              >
                Apply Now <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <p className="text-gray-500 mb-4">Don't see a role that fits?</p>
          <Link to={"/contact"} className="text-lg text-white border-b border-white pb-1 hover:text-cyan-400 hover:border-cyan-400 transition-all">
            Send us your reasoning anyway.
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default Careers;