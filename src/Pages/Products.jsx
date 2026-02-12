import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, BrainCircuit, BarChart3, CloudLightning, FlaskConical, Check, Quote, Microscope } from 'lucide-react';

const Products = () => {

  const products = [
    {
      icon: Monitor,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      title: "1. Web Systems: The Architecture of Clarity",
      desc: "We are developing web-based systems that act more like thinking tools than traditional dashboards. Each platform solves one specific disorder:",
      points: ["Disjointed workflows", "Information scattering", "Task ambiguity", "Operational blind spots"],
      quote: { label: "Internal Insight", text: "A dashboard is not a place to look at data. It’s a place to understand it." },
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" // Dashboard/Data
    },
    {
      icon: Smartphone,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      title: "2. Mobile Apps: Tools for the Hands",
      desc: "Most mobile apps assume users have endless time. We design for immediacy. Our apps follow three principles:",
      points: ["One-screen purpose: Every screen must have a clear job", "Sensor intelligence: Use device capabilities, not just UI", "Low mental load: No action should need explanation"],
      footerText: "Our goal is to build mobile utilities that feel like extensions of the phone — not additional chores.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop" // Mobile Dark UI
    },
    {
      icon: BrainCircuit,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      title: "3. AI Systems: Intelligence with Boundaries",
      desc: "We treat AI as a tool for sharpening decision-making, not replacing it. Our focus areas include:",
      points: ["Contextual reasoning", "Pattern detection", "Summarization", "Anomaly spotting", "Understanding incomplete information"],
      quote: { label: "AI Philosophy", text: "AI should clarify, not confuse." },
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop" // AI/Brain
    },
    {
      icon: BarChart3,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      title: "4. Data Interpretation Tools",
      desc: "Data is only useful when it can tell a story. We work on systems that:",
      points: ["Visualize without overwhelming", "Highlight what changed", "Connect cause and effect", "Reduce mental arithmetic", "Let users draw conclusions faster"],
      footerText: "Most analytics tools show charts. We build tools that help interpret them.",
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop" // Charts/Analysis
    },
    {
      icon: CloudLightning,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      title: "5. Cloud Platforms: Systems That Survive Chaos",
      desc: "Real-world usage is unpredictable. We build cloud-native systems that adapt automatically:",
      points: ["Elastic scaling", "Self-healing clusters", "Smart routing", "Distributed state handling"],
      footerText: "We design for stress conditions first, normal use second.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" // Server/Cloud
    },
    {
      icon: FlaskConical,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
      title: "6. Experimental Lab: Breaking Things on Purpose",
      desc: "This is our playground for ideas that may never become products. Current explorations:",
      points: ["Object-level blockchain indexing", "Low-power IoT synchronization", "Conversational interfaces without screens", "Handling fragmented data", "Predictive caching techniques"],
      footerText: "Failure is expected. Learning is the real output.",
      isHighlight: true,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" // Lab/Hardware
    }
  ];

  const whyUsReasons = [
    "Slow, thoughtful engineering",
    "Written reasoning behind decisions",
    "Long-term architecture",
    "Deep research",
    "Systems built with care, not haste"
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20 font-sans overflow-x-hidden">
      
      {/* 1. HERO HEADER */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm mb-4 block">
            What We Build
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Products & Systems
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We don't just build software. We build systems that understand context, respect time, and survive chaos.
          </p>
        </motion.div>
      </section>

      {/* 2. ZIG-ZAG PRODUCTS LIST */}
      <section className="max-w-7xl mx-auto px-6 mb-32 space-y-32">
        {products.map((product, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Text Content */}
            <div className="flex-1 space-y-8">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${product.bg}`}>
                   <product.icon className={`w-8 h-8 ${product.color}`} />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">{product.title}</h2>
              </div>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                {product.desc}
              </p>

              <ul className="space-y-3">
                {product.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-400">
                    <Check className={`w-5 h-5 mt-0.5 ${product.color}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Quote/Footer Box */}
              {product.quote ? (
                <div className="p-6 border-l-4 border-white/10 bg-white/5 rounded-r-xl">
                  <div className="flex items-center gap-2 mb-2">
                     <Quote className={`w-4 h-4 ${product.color}`} />
                     <span className={`text-xs font-bold uppercase tracking-widest ${product.color}`}>
                        {product.quote.label}
                     </span>
                  </div>
                  <p className="text-white italic text-lg">"{product.quote.text}"</p>
                </div>
              ) : (
                <div className="p-6 border-l-4 border-white/10 bg-white/5 rounded-r-xl">
                   <p className={`text-lg italic font-medium ${product.isHighlight ? 'text-pink-400' : 'text-gray-300'}`}>
                    {product.footerText}
                  </p>
                </div>
              )}
            </div>

            {/* Image Side */}
            <div className="flex-1 w-full">
              <div className="relative group rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60 z-10" />
                
                {/* Hover Effect: Scale Image */}
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />

                {/* Decorative Elements on Image */}
                <div className="absolute bottom-6 left-6 z-20">
                   <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md bg-white/10 border border-white/20 text-white text-sm font-medium`}>
                      <product.icon className="w-4 h-4" />
                      <span>Masurak Systems</span>
                   </div>
                </div>
              </div>
            </div>

          </motion.div>
        ))}
      </section>

      {/* 3. WHY PEOPLE WORK WITH US (Bottom Section) */}
      <section className="relative py-32 bg-gradient-to-b from-[#050505] to-[#020408] border-t border-white/5">
        
        {/* Abstract Background Blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-6 text-center z-10">
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
            >
                <div className="inline-block mb-6 p-4 bg-white/5 rounded-full border border-white/10">
                    <Microscope className="w-8 h-8 text-cyan-400" />
                </div>
                
                <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                  Because we treat software like a <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    field of study
                  </span>, not an industry.
                </h2>

                <p className="text-xl text-gray-400 mb-12">
                  Most companies sell software. <strong className="text-white">We investigate it.</strong>
                </p>

                {/* Values List */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
                    {whyUsReasons.map((reason, index) => (
                        <div key={index} className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-gray-300 hover:bg-white/10 transition-colors cursor-default">
                            <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
                            {reason}
                        </div>
                    ))}
                </div>

                {/* Final Punchline Box */}
                <div className="inline-block p-8 md:p-12 rounded-3xl bg-[#080c14] border border-cyan-500/20 shadow-2xl shadow-cyan-900/10 max-w-2xl">
                    <p className="text-lg md:text-xl text-white font-medium mb-2">
                        "Masurak is small, but not limited."
                    </p>
                    <p className="text-gray-400 italic">
                        We operate like a <span className="text-cyan-400 underline underline-offset-4 decoration-cyan-500/30">research lab disguised as a startup</span>.
                    </p>
                </div>
            </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Products;