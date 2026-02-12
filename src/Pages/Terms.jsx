import React from 'react';
import { motion } from 'framer-motion';
import { FileText, AlertTriangle, Scale } from 'lucide-react';

const Terms = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 pt-24 pb-20 font-sans selection:bg-purple-500/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 border-b border-white/10 pb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-8 h-8 text-purple-400" />
            <h1 className="text-3xl md:text-5xl font-bold text-white">Terms of Service</h1>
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
          <section>
            <h2 className="text-xl font-bold text-white mb-4">1. Agreement</h2>
            <p>By accessing or using our website or services, you agree to comply with these Terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">2. Acceptable Use</h2>
            <p className="mb-3">You agree <strong className="text-red-400">NOT</strong> to:</p>
            <ul className="list-disc pl-5 space-y-2 marker:text-purple-500">
              <li>Violate laws or regulations</li>
              <li>Infringe intellectual property</li>
              <li>Upload malicious code</li>
              <li>Attempt unauthorized system access</li>
              <li>Engage in fraudulent activity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">3. Intellectual Property</h2>
            <p className="mb-2">All trademarks, content, and materials belong to <strong className="text-white">MASURAK SOLUTIONS (OPC) PRIVATE LIMITED</strong>.</p>
            <p>You may not copy or distribute without permission.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">4. Product Usage</h2>
            <p className="mb-2">Our products are licensed, not sold.</p>
            <p>Individual products may include additional usage terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">5. Warranties Disclaimer</h2>
            <div className="p-4 bg-white/5 rounded-lg border border-white/10">
               <p className="italic">Services are provided “as is,” without guarantees of uninterrupted or error-free performance.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">6. Limitation of Liability</h2>
            <p>We are not liable for indirect, incidental, or consequential damages arising from service usage.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">7. Governing Law</h2>
            <div className="flex items-center gap-2">
               <Scale className="w-5 h-5 text-purple-400" />
               <p>These Terms are governed by Indian law.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">8. Updates</h2>
            <p>We may update these terms at any time.</p>
          </section>

          <section className="pt-8 border-t border-white/10">
            <h2 className="text-xl font-bold text-white mb-4">9. Contact</h2>
            <a href="mailto:support@masurakopc.in" className="text-purple-400 hover:text-white transition-colors">
              support@masurakopc.in
            </a>
          </section>

        </motion.div>
      </div>
    </div>
  );
};

export default Terms;