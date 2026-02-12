import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, BrainCircuit, BarChart3, CloudLightning, FlaskConical, Check, Quote } from 'lucide-react';

const ProductsSystems = () => {

  const products = [
    {
      icon: Monitor,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "hover:border-cyan-500/50",
      title: "1. Web Systems: The Architecture of Clarity",
      desc: "We are developing web-based systems that act more like thinking tools than traditional dashboards. Each platform solves one specific disorder:",
      points: ["Disjointed workflows", "Information scattering", "Task ambiguity", "Operational blind spots"],
      quote: { label: "Internal Insight", text: "A dashboard is not a place to look at data. It’s a place to understand it." }
    },
    {
      icon: Smartphone,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "hover:border-purple-500/50",
      title: "2. Mobile Apps: Tools for the Hands",
      desc: "Most mobile apps assume users have endless time. We design for immediacy. Our apps follow three principles:",
      points: ["One-screen purpose: Every screen must have a clear job", "Sensor intelligence: Use device capabilities, not just UI", "Low mental load: No action should need explanation"],
      footerText: "Our goal is to build mobile utilities that feel like extensions of the phone — not additional chores."
    },
    {
      icon: BrainCircuit,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "hover:border-emerald-500/50",
      title: "3. AI Systems: Intelligence with Boundaries",
      desc: "We treat AI as a tool for sharpening decision-making, not replacing it. Our focus areas include:",
      points: ["Contextual reasoning", "Pattern detection", "Summarization", "Anomaly spotting", "Understanding incomplete information"],
      quote: { label: "AI Philosophy", text: "AI should clarify, not confuse." }
    },
    {
      icon: BarChart3,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      border: "hover:border-orange-500/50",
      title: "4. Data Interpretation Tools",
      desc: "Data is only useful when it can tell a story. We work on systems that:",
      points: ["Visualize without overwhelming", "Highlight what changed", "Connect cause and effect", "Reduce mental arithmetic", "Let users draw conclusions faster"],
      footerText: "Most analytics tools show charts. We build tools that help interpret them."
    },
    {
      icon: CloudLightning,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "hover:border-blue-500/50",
      title: "5. Cloud Platforms: Systems That Survive Chaos",
      desc: "Real-world usage is unpredictable. We build cloud-native systems that adapt automatically:",
      points: ["Elastic scaling", "Self-healing clusters", "Smart routing", "Distributed state handling"],
      footerText: "We design for stress conditions first, normal use second."
    },
    {
      icon: FlaskConical,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
      border: "hover:border-pink-500/50",
      title: "6. Experimental Lab: Breaking Things on Purpose",
      desc: "This is our playground for ideas that may never become products. Current explorations:",
      points: ["Object-level blockchain indexing", "Low-power IoT synchronization", "Conversational interfaces without screens", "Handling fragmented data", "Predictive caching techniques"],
      footerText: "Failure is expected. Learning is the real output.",
      isHighlight: true // Special styling for the last card
    }
  ];

  return (
    <section className="relative w-full py-24 bg-[#050505] text-white overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#050505] to-[#050505] opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[2px] bg-indigo-500"></span>
            <span className="text-indigo-400 uppercase tracking-widest text-sm font-bold">
              Build
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">Products & Systems We Are Building</h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex flex-col h-full p-8 rounded-2xl bg-[#0A0F18] border border-white/10 transition-all duration-300 group ${product.border}`}
            >
              {/* Icon */}
              <div className={`w-14 h-14 ${product.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <product.icon className={`w-7 h-7 ${product.color}`} />
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-bold mb-4 text-gray-100 min-h-[56px]">{product.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {product.desc}
              </p>

              {/* Bullet Points */}
              <ul className="space-y-3 mb-6 flex-grow">
                {product.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${product.color}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Quote or Footer Text */}
              {product.quote ? (
                <div className="mt-auto pt-6 border-t border-white/5">
                  <div className="flex gap-2 mb-2">
                    <Quote className={`w-4 h-4 ${product.color} opacity-50`} />
                    <span className={`text-xs font-bold uppercase tracking-wider ${product.color}`}>
                      {product.quote.label}
                    </span>
                  </div>
                  <p className="text-white italic text-sm">"{product.quote.text}"</p>
                </div>
              ) : (
                <div className="mt-auto pt-6 border-t border-white/5">
                  <p className={`text-sm italic font-medium ${product.isHighlight ? 'text-pink-400' : 'text-gray-400'}`}>
                    {product.footerText}
                  </p>
                </div>
              )}

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductsSystems;