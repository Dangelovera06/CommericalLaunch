import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search, Calculator, Handshake, Key } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Learn the Fundamentals",
    subtitle: "Module 1-2",
    description: "Understand what CRE is, the 6 property types, and identify which of the 5 career paths is the perfect fit for your skills and goals."
  },
  {
    icon: Calculator,
    title: "Master Deal Mechanics",
    subtitle: "Module 3",
    description: "Learn the CRE deal lifecycle, key financial terms like NOI and Cap Rate, and understand how transactions actually work from sourcing to closing."
  },
  {
    icon: Handshake,
    title: "Break In Without Experience",
    subtitle: "Module 4",
    description: "Build your CRE resume, master LinkedIn and cold outreach strategies, and discover entry points into top firms — even if you're starting from zero."
  },
  {
    icon: Key,
    title: "Take Action & Launch",
    subtitle: "Module 5-6",
    description: "Get hands-on with essential CRE tools like LoopNet and Crexi, then execute your 30-day action plan to officially launch your CRE career."
  }
];

export default function Blueprint() {
  return (
    <section id="blueprint" className="py-24 md:py-32 bg-black">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="inline-block mb-6">
            <span className="px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm bg-[#00ff57]/10 text-[#00ff57] border border-[#00ff57]/30 uppercase tracking-wider">
              Your Journey
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 px-4 text-white">
            From Zero to{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00ff57] to-[#00ff57]">
              CRE Career
            </span>{' '}
            in 30 Days
          </h2>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto">
            Our proven roadmap takes you from complete beginner to confident CRE professional
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute left-[60px] top-12 bottom-12 w-0.5 bg-gradient-to-b from-[#00ff57] via-[#00ff57]/50 to-[#00ff57]" />

          <div className="space-y-8 md:space-y-12 mb-12 md:mb-16">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8"
              >
                {/* Large Number with Icon */}
                <div className="flex-shrink-0 relative z-10">
                  <motion.div 
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#00ff57] to-[#009934] flex items-center justify-center shadow-2xl shadow-[#00ff57]/30"
                  >
                    <step.icon className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                  </motion.div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center text-xl font-black shadow-lg">
                    {index + 1}
                  </div>
                </div>

                {/* Content */}
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex-1 text-center md:text-left p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#00ff57]/30 transition-all"
                >
                  <span className="text-[#00ff57] text-sm font-medium">{step.subtitle}</span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 sm:mb-4 text-white">
                    {step.title}
                  </h3>
                  <p className="text-base sm:text-lg md:text-xl text-white/70 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center px-4"
        >
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#00ff57] via-[#00cc46] to-[#009934] text-white font-bold text-base sm:text-lg transition-all hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.5),0_0_40px_rgba(13,107,75,0.3),0_0_60px_rgba(6,78,59,0.2)] w-full sm:w-auto overflow-hidden"
            style={{ maxWidth: '397.2px', height: '62.4px', minWidth: '280px' }}
          >
            <span 
              className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-white/20 via-transparent to-transparent"
            />
            <span 
              className="pointer-events-none absolute inset-0 translate-x-[-100%] animate-[shimmer_2.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>Start Your Free Journey</span>
              <ArrowRight className="w-5 h-5 flex-shrink-0" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
