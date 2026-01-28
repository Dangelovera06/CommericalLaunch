import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Clock, Shield, Zap, CheckCircle2, X } from "lucide-react";

export default function FinalClose() {
  const [showPricing, setShowPricing] = useState(false);

  const guarantees = [
    { icon: Shield, text: "100% Free — No Credit Card Required" },
    { icon: Clock, text: "Lifetime Access to All Content" },
    { icon: Zap, text: "Downloadable Resources & Templates" },
  ];

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-gradient-to-b from-black to-[#0a1f15]">
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00ff57]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00ff57]/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-3 mb-6 md:mb-8">
            <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#00ff57]" />
            <span className="text-xs sm:text-sm uppercase tracking-wider text-[#00ff57]">
              Your Future Starts Now
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 px-2 text-white">
            The Commercial Real Estate Market{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00ff57] to-[#00ff57]">
              Won't Wait
            </span>
          </h2>

          <p className="text-xl sm:text-2xl md:text-3xl font-semibold mb-8 md:mb-12 px-4 text-white">
            Will You Be Ready When Opportunity Knocks?
          </p>

          <div className="space-y-4 md:space-y-6 mb-8 md:mb-12 max-w-2xl mx-auto px-4">
            <p className="text-base sm:text-lg md:text-xl text-white/80">
              Every day you wait, deals are being done by investors who took action.
            </p>
            <p className="text-base sm:text-lg md:text-xl text-white/80">
              They aren't smarter than you. They aren't luckier than you.
            </p>
            <p className="text-base sm:text-lg md:text-xl font-semibold text-white">
              They simply had the roadmap you're looking at right now.
            </p>
          </div>

          {/* Guarantees */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-10 md:mb-12">
            {guarantees.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
              >
                <item.icon className="w-4 h-4 text-[#00ff57]" />
                <span className="text-sm text-white/80">{item.text}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div 
            className="mb-6 md:mb-8 px-4"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <button
              onClick={() => setShowPricing(true)}
              className="relative inline-flex items-center justify-center gap-2 rounded-xl text-white font-bold transition-all hover:scale-105 bg-gradient-to-b from-[#00ff57] via-[#00cc46] to-[#009934] shadow-[0_0_20px_rgba(16,185,129,0.5),0_0_40px_rgba(13,107,75,0.3),0_0_60px_rgba(6,78,59,0.2)] text-base sm:text-lg w-full sm:w-auto overflow-hidden"
              style={{ maxWidth: '397.2px', height: '62.4px', minWidth: '280px' }}
            >
              <span 
                className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-white/20 via-transparent to-transparent"
              />
              <span 
                className="pointer-events-none absolute inset-0 translate-x-[-100%] animate-[shimmer_2.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span>Get Free Access Now</span>
                <ArrowRight className="w-5 h-5 flex-shrink-0" />
              </span>
            </button>
          </motion.div>

          <p className="text-xs sm:text-sm px-4 text-white/50">
            Join others who made the decision to break into CRE
          </p>

          {/* Bonus Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#00ff57]/10 to-transparent border border-[#00ff57]/30"
          >
            <p className="text-[#00ff57] font-semibold mb-2">Included Free Bonuses</p>
            <p className="text-white/80 text-sm">
              CRE Glossary, 30-Day Action Tracker, Cold Email & Resume Templates, and Career Path Quiz
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Pricing Modal */}
      {showPricing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowPricing(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-md w-full p-8 rounded-2xl bg-gradient-to-b from-neutral-900 to-black border border-[#00ff57]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPricing(false)}
              className="absolute top-4 right-4 text-white/60 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-6">
              <span className="text-[#00ff57] text-sm font-medium">COMMERCIAL LAUNCH</span>
              <h3 className="text-3xl font-bold text-white mt-2">Full Access</h3>
              <div className="mt-4">
                <div className="text-5xl font-bold text-[#00ff57]">FREE</div>
                <span className="text-white/60 text-sm">No credit card required</span>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {[
                "6 High-Impact Video Modules",
                "Downloadable CRE Glossary",
                "30-Day Action Tracker",
                "Cold Email & Resume Templates",
                "Career Path Quiz",
                "Lifetime Access & Updates",
                "Self-Paced Learning"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-[#00ff57] flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="block w-full py-4 text-center rounded-xl bg-gradient-to-b from-[#00ff57] to-[#009934] text-white font-bold hover:opacity-90 transition-opacity"
            >
              Get Instant Access
            </a>

            <p className="text-center text-xs text-white/50 mt-4">
              Secure payment powered by Stripe
            </p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
