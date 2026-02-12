import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Smartphone, Database, Globe, Lightbulb, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    // 1. Custom Cursor Logic
    useEffect(() => {
        const updateMousePosition = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', updateMousePosition);
        return () => window.removeEventListener('mousemove', updateMousePosition);
    }, []);

    // Floating Icons Configuration
    const floatingIcons = [
        { Icon: Cpu, color: 'text-cyan-400', top: '20%', left: '10%', delay: 0 },
        { Icon: Smartphone, color: 'text-purple-400', top: '60%', left: '5%', delay: 1.5 },
        { Icon: Database, color: 'text-green-400', top: '15%', left: '85%', delay: 0.5 },
        { Icon: Lightbulb, color: 'text-yellow-400', top: '70%', left: '80%', delay: 2 },
        { Icon: Globe, color: 'text-blue-400', top: '40%', left: '90%', delay: 1 },
        { Icon: Code2, color: 'text-pink-400', top: '30%', left: '20%', delay: 2.5 },
    ];

    return (
        <div className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex flex-col justify-center items-center cursor-none pt-25 pb-14">

            {/* 2. Custom Cursor Implementation */}
            <motion.div
                className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference"
                animate={{
                    x: mousePosition.x - 8, // Centering the dot
                    y: mousePosition.y - 8,
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
            />

            {/* Background Gradient Spotlights */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />

            {/* 3. Floating Icons (Niche se Upar Animation) */}
            {floatingIcons.map((item, index) => (
                <motion.div
                    key={index}
                    className={`absolute p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-lg ${item.color}`}
                    style={{ top: item.top, left: item.left }}
                    initial={{ y: 50, opacity: 0 }} // Start slightly lower
                    animate={{
                        y: [-20, 20, -20], // Continuous floating up and down
                        opacity: 1,
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        repeatType: 'reverse', // Makes it bounce back and forth
                        delay: item.delay,
                        ease: "easeInOut"
                    }}
                >
                    <item.Icon size={32} />
                </motion.div>
            ))}

            {/* Main Content */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8">

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 text-lg sm:text-xl tracking-wide uppercase font-medium"
                >
                    Our work begins where instructions end.        </motion.p>

                {/* Main Title - Masurak Solutions */}
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="text-6xl sm:text-7xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]"
                >
                    Masurak
                    <br />
                    <span className="text-4xl sm:text-5xl md:text-7xl text-white">Solutions</span>
                </motion.h1>

                {/* Description Paragraph */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
                >
                    Most technology is built to check boxes.
                    We build technology to answer questions.
                    At Masurak Solutions, we develop digital systems by diving deep into how people actually interact with information, tools, and environments. Our work is less about “innovation” and more about understanding the invisible mechanics that make a product genuinely useful.

                </motion.p>

                {/* Call to Action Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    <Link to={"/about"} className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,0.5)]">
                        Start Reading              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />

                        {/* Glow Effect behind button */}
                        <div className="absolute inset-0 rounded-full bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                </motion.div>
            </div>

            {/* 4. Mouse Scroll Indicator at Bottom */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <div className="w-[30px] h-[50px] rounded-full border-2 border-white/30 flex justify-center p-2">
                    <motion.div
                        className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
                        animate={{
                            y: [0, 20, 0], // Moving dot inside mouse
                            opacity: [1, 0, 1]
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
            </motion.div>

        </div>
    );
};

export default Hero;