import React from 'react';
import { motion } from 'framer-motion';
import { ScrollText, Ban, CheckCircle } from 'lucide-react';

const License = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 pt-24 pb-20 font-sans selection:bg-green-500/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 border-b border-white/10 pb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <ScrollText className="w-8 h-8 text-green-400" />
            <h1 className="text-3xl md:text-5xl font-bold text-white">License Agreement</h1>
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
            <h2 className="text-xl font-bold text-white mb-4">1. License Grant</h2>
            <div className="flex items-start gap-3">
               <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
               <p>We grant a non-exclusive, non-transferable license to use our software according to this agreement.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">2. Restrictions</h2>
            <p className="mb-3">You may <strong className="text-red-400">NOT</strong>:</p>
            <ul className="list-disc pl-5 space-y-2 marker:text-green-500">
              <li>Copy, modify, or distribute the software</li>
              <li>Reverse engineer or decompile</li>
              <li>Remove proprietary notices</li>
              <li>Use for illegal purposes</li>
              <li>Transfer license without consent</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">3. Ownership</h2>
            <p>Software remains the property of <strong className="text-white">MASURAK SOLUTIONS (OPC) PRIVATE LIMITED</strong>.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">4. Updates</h2>
            <p>Updates may be provided at our discretion.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">5. Termination</h2>
            <div className="flex items-center gap-3 p-4 bg-red-500/10 rounded-lg border border-red-500/20">
               <Ban className="w-5 h-5 text-red-400" />
               <p className="text-red-200">This license terminates if you violate any terms.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">6. Disclaimer</h2>
            <p className="italic">Software is provided “as is,” with no warranties.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">7. Liability</h2>
            <p>We are not responsible for indirect or consequential damages.</p>
          </section>

          <section className="pt-8 border-t border-white/10">
            <h2 className="text-xl font-bold text-white mb-4">8. Contact</h2>
            <a href="mailto:support@masurakopc.in" className="text-green-400 hover:text-white transition-colors">
              support@masurakopc.in
            </a>
          </section>

        </motion.div>
      </div>
    </div>
  );
};

export default License;