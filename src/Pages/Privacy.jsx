import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Mail } from 'lucide-react';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 pt-24 pb-20 font-sans selection:bg-cyan-500/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 border-b border-white/10 pb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-cyan-400" />
            <h1 className="text-3xl md:text-5xl font-bold text-white">Privacy Policy</h1>
          </div>
          <p className="text-gray-500">Last Updated: <span className="text-gray-300">February 11, 2026</span></p>
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-12"
        >
          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4">1. Introduction</h2>
            <p className="leading-relaxed">
              MASURAK SOLUTIONS (OPC) PRIVATE LIMITED ("we," "our," "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and safeguard your information when you interact with our website or products.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-2 marker:text-cyan-500">
              <li><strong className="text-white">Personal Information:</strong> Name, email, contact details supplied by you.</li>
              <li><strong className="text-white">Usage Data:</strong> Pages visited, actions performed, session duration.</li>
              <li><strong className="text-white">Device Information:</strong> Browser, OS, device type, IP address.</li>
              <li><strong className="text-white">Cookies:</strong> Used for improving user experience and performance.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4">3. How We Use Your Data</h2>
            <ul className="list-disc pl-5 space-y-2 marker:text-cyan-500">
              <li>To provide and maintain our services</li>
              <li>To respond to your inquiries</li>
              <li>To analyze and improve our website and products</li>
              <li>To send service-related notifications</li>
              <li>To ensure security and prevent misuse</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4">4. Data Sharing</h2>
            <p className="leading-relaxed mb-2">We do not sell user data.</p>
            <p className="leading-relaxed">We may share information with trusted service providers under confidentiality obligations.</p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4">5. Data Security</h2>
            <div className="flex items-center gap-3 p-4 bg-white/5 rounded-lg border border-white/10">
              <Lock className="w-5 h-5 text-cyan-400" />
              <p>We use technical and organizational measures to secure your data from unauthorized access.</p>
            </div>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-xl font-bold text-white mb-4">6. Your Rights</h2>
            <p className="mb-4">You may request:</p>
            <ul className="list-disc pl-5 space-y-2 marker:text-cyan-500">
              <li>Access to your data</li>
              <li>Correction of inaccurate information</li>
              <li>Deletion of your data</li>
              <li>Restriction or objection to processing</li>
              <li>Data portability</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="pt-8 border-t border-white/10">
            <h2 className="text-xl font-bold text-white mb-4">7. Contact Us</h2>
            <p className="mb-2">For privacy concerns, email:</p>
            <a href="mailto:support@masurakopc.in" className="flex items-center gap-2 text-cyan-400 hover:text-white transition-colors">
              <Mail className="w-4 h-4" /> support@masurakopc.in
            </a>
          </section>

        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;