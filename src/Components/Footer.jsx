import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowRight, Code2 } from 'lucide-react';

import logo from "../assets/logo.png"

const Footer = () => {
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'How We Work', path: '/howwework' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-[#020408] text-white pt-20 pb-10 border-t border-white/5 font-sans relative overflow-hidden">
        
        {/* Background Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-900/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            
            {/* Top Section: Branding (Logo + Name + Desc) */}
             <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-16 max-w-2xl"
             >
                {/* Logo & Name */}
                <Link to="/" className="flex items-center gap-3 mb-6 group w-fit">
                                <img src={logo} className='h-10' alt="" />
                    
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Masurak
                        </span>
                        <span className="text-xs text-cyan-400 tracking-[0.2em] uppercase font-semibold">
                            Solutions
                        </span>
                    </div>
                </Link>

                {/* Description */}
                <p className="text-gray-400 text-lg leading-relaxed border-l-2 border-white/10 pl-4">
                    A research-led product studio. We build technology to answer questions, not just check boxes. Operating like a research lab disguised as a startup.
                </p>
             </motion.div>

             {/* Middle Section: Grid Layout */}
             <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 border-t border-white/10 pt-12">
                
                {/* Column 1: Contact Details (Span 7 cols) */}
                <div className="md:col-span-7 space-y-10">
                    {/* Emails */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-white font-semibold mb-4 flex items-center gap-3 text-sm uppercase tracking-wider text-cyan-400">
                            <Mail className="w-4 h-4" />
                            Email Us
                        </h3>
                        <div className="space-y-2">
                            <a href="mailto:business@masurakopc.in" className="block text-xl md:text-2xl text-gray-300 hover:text-white transition-colors font-light">
                                business@masurakopc.in
                            </a>
                            <a href="mailto:support@masurakopc.in" className="block text-xl md:text-2xl text-gray-300 hover:text-white transition-colors font-light">
                                support@masurakopc.in
                            </a>
                        </div>
                    </motion.div>

                    {/* Address */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-white font-semibold mb-4 flex items-center gap-3 text-sm uppercase tracking-wider text-purple-400">
                            <MapPin className="w-4 h-4" />
                            Visit Us
                        </h3>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                            G Tower, 1701, Microtek G, Sector 86, Gurugram, Narsinghpur, Gurgaon, Haryana, India, 122004.
                        </p>
                    </motion.div>
                </div>

                {/* Column 2: Quick Links (Span 5 cols) */}
                <div className="md:col-span-5 md:pl-12 md:border-l border-white/10">
                    <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Navigate</h3>
                    <ul className="space-y-3">
                        {navLinks.map((link, index) => (
                            <motion.li 
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link 
                                    to={link.path} 
                                    className="group flex items-center justify-between text-gray-400 hover:text-cyan-400 text-lg transition-all py-3 border-b border-white/5 hover:pl-2"
                                >
                                    {link.name}
                                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                </Link>
                            </motion.li>
                        ))}
                    </ul>
                </div>
             </div>

             {/* Bottom Section: Copyright & Legal Buttons */}
             <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm pt-8 border-t border-white/10">
                <p className="text-gray-600">
                    © {new Date().getFullYear()} Masurak Solutions (OPC) Private Limited.
                </p>

                <div className="flex items-center gap-4">
                    <Link to="/privacy">
                        <button className="px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all text-xs font-semibold uppercase tracking-wide border border-white/5 hover:border-white/20">
                            Privacy Policy
                        </button>
                    </Link>
                    <Link to="/terms">
                        <button className="px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all text-xs font-semibold uppercase tracking-wide border border-white/5 hover:border-white/20">
                            Terms of Service
                        </button>
                    </Link>
                    <Link to="/license">
                        <button className="px-5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all text-xs font-semibold uppercase tracking-wide border border-white/5 hover:border-white/20">
                             License Agreement
                        </button>
                    </Link>
                </div>
             </div>
        </div>
    </footer>
  );
};

export default Footer;