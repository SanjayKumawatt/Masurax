import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulating API Call (2 seconds delay)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20 font-sans selection:bg-cyan-500/30">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

        {/* 1. HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm mb-4 block">
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Start a Conversation
          </h1>
          <p className="text-xl text-gray-400">
            We don’t have a sales team. When you write to us, you are talking directly to the engineers and researchers building the product.
          </p>
        </motion.div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* 2. LEFT COLUMN: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            {/* Email Block */}
            <div className="p-8 rounded-3xl bg-[#0A0F18] border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-6">
                <Mail className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-4">Email Us</h3>
              <div className="space-y-2">
                <a href="mailto:business@masurakopc.in" className="block text-xl text-gray-300 hover:text-cyan-400 transition-colors">
                  business@masurakopc.in
                </a>
                <a href="mailto:support@masurakopc.in" className="block text-xl text-gray-300 hover:text-cyan-400 transition-colors">
                  support@masurakopc.in
                </a>
              </div>
            </div>

            {/* Address Block */}
            <div className="p-8 rounded-3xl bg-[#0A0F18] border border-white/5 hover:border-purple-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-4">Visit HQ</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                G Tower, 1701, Microtek G, <br />
                Sector 86, Gurugram, Narsinghpur, <br />
                Gurgaon, Haryana, India, 122004.
              </p>
            </div>
          </motion.div>


          {/* 3. RIGHT COLUMN: Form or Success Message */}
          <div className="relative">
            <AnimatePresence mode="wait">
              
              {!isSuccess ? (
                // FORM STATE
                <motion.form 
                  key="contact-form"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: 0.4 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 bg-[#0A0F18] p-8 md:p-10 rounded-3xl border border-white/5"
                >
                  <h3 className="text-2xl font-bold mb-6">Send a Message</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400 ml-1">Your Name</label>
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400 ml-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 ml-1">Subject</label>
                    <input 
                      required
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="Collaboration / Inquiry"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 ml-1">Message</label>
                    <textarea 
                      required
                      rows="5"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                      placeholder="Tell us about your project or idea..."
                    ></textarea>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                // SUCCESS STATE (No Browser Alert)
                <motion.div 
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full min-h-[500px] flex flex-col items-center justify-center text-center bg-[#0A0F18] p-10 rounded-3xl border border-green-500/20"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </motion.div>
                  
                  <h3 className="text-3xl font-bold text-white mb-4">Message Sent!</h3>
                  <p className="text-gray-400 text-lg mb-8 max-w-sm">
                    Thank you for reaching out. Our research team has received your message and will get back to you shortly.
                  </p>
                  
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 text-white transition-colors flex items-center gap-2"
                  >
                    Send Another <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;