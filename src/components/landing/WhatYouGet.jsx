import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, BookOpen, Calculator, FileText, Users, Video, Headphones, Building2, ChevronDown, Sparkles, Lock, Unlock } from "lucide-react";

const courseModules = [
  {
    icon: Building2,
    title: "Module 1: Intro to Commercial Real Estate",
    subtitle: "Foundation & Clarity",
    lessons: 4,
    duration: "20 min",
    description: "Gain a foundational understanding of the CRE industry and clarity on whether it fits your goals.",
    topics: ["What is Commercial Real Estate (CRE)?", "Why Choose CRE vs. Residential?", "The 6 Types of Commercial Properties", "Who This Career Path is Right For"]
  },
  {
    icon: Users,
    title: "Module 2: Career Paths in CRE",
    subtitle: "Find Your Fit",
    lessons: 4,
    duration: "25 min",
    description: "Identify your ideal CRE career path and understand the skills required to succeed.",
    topics: ["5 Key Roles: Broker, Investor, Developer, Agent", "Salary Potential & Career Growth", "Skill Sets & Personality Fit", "Day-in-the-Life Examples"]
  },
  {
    icon: Calculator,
    title: "Module 3: How CRE Deals Work",
    subtitle: "Master the Mechanics",
    lessons: 6,
    duration: "30 min",
    description: "Grasp how CRE deals operate, the key metrics used, and the basics of CRE transactions.",
    topics: ["The CRE Deal Lifecycle (sourcing to closing)", "Key Financial Terms (NOI, Cap Rate, LOI)", "Leasing vs. Sales Fundamentals", "Off-Market vs On-Market & CRE Language"]
  },
  {
    icon: FileText,
    title: "Module 4: Breaking In Without Experience",
    subtitle: "Your Entry Plan",
    lessons: 4,
    duration: "25 min",
    description: "Walk away with a clear, practical entry plan into the CRE industry — even if you're brand new.",
    topics: ["Build a Strong CRE Resume", "LinkedIn Strategy & Cold Outreach", "Entry Points into Top Firms", "How to Get Off-Market Deals"]
  },
  {
    icon: BookOpen,
    title: "Module 5: Tools of the Trade",
    subtitle: "Essential Platforms",
    lessons: 4,
    duration: "25 min",
    description: "Gain confidence using essential CRE tools and software to analyze deals and markets.",
    topics: ["Must-Know Platforms: LoopNet, Crexi, MLS", "How to Read Market Reports (BOV & Proposals)", "Using Public Records & CRE Databases", "Basic Property Underwriting"]
  },
  {
    icon: Sparkles,
    title: "Module 6: Next Steps – Action Plan",
    subtitle: "Your Success Map",
    lessons: 4,
    duration: "20 min",
    description: "Leave with a clear roadmap, resources, and daily structure to keep progressing in your CRE journey.",
    topics: ["30-Day Action Plan to Launch", "Who to Follow (CRE influencers & voices)", "Downloadable Templates: Resume, Deal Analysis", "Books, Podcasts & Learning Communities"]
  }
];

const bonuses = [
  {
    icon: FileText,
    title: "Downloadable CRE Glossary",
    value: "FREE",
    description: "Complete glossary of every term you need to know in commercial real estate."
  },
  {
    icon: Video,
    title: "30-Day Action Tracker",
    value: "FREE",
    description: "Your 'Break Into CRE' daily action tracker to build momentum fast."
  },
  {
    icon: Users,
    title: "Cold Email & Resume Templates",
    value: "FREE",
    description: "Proven templates to land interviews and make the right connections."
  },
  {
    icon: Headphones,
    title: "Career Path Quiz",
    value: "FREE",
    description: "Find your perfect fit in CRE with our interactive career assessment."
  }
];

export default function WhatYouGet() {
  const [expandedModule, setExpandedModule] = useState(null);

  return (
    <section id="curriculum" className="py-24 md:py-32 bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="inline-block mb-6">
            <span className="px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm bg-[#00ff57]/10 text-[#00ff57] border border-[#00ff57]/30 uppercase tracking-wider">
              Complete Curriculum
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 px-4 text-white">
            Everything You Need to{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00ff57] to-[#00ff57]">
              Break Into CRE
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto px-4">
            6 high-impact modules, 2-4 hours of content, and all the tools you need to launch your CRE career
          </p>
        </motion.div>

        {/* Course Modules */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-20"
        >
          <div className="grid gap-4 md:gap-5">
            {courseModules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#00ff57]/30 transition-all overflow-hidden"
              >
                <button
                  onClick={() => setExpandedModule(expandedModule === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00ff57] to-[#009934] flex items-center justify-center flex-shrink-0">
                      <module.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-white">{module.title}</h3>
                      <p className="text-sm text-[#00ff57]">{module.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center gap-4 text-sm text-white/60">
                      <span>{module.lessons} lessons</span>
                      <span>•</span>
                      <span>{module.duration}</span>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedModule === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-white/60" />
                    </motion.div>
                  </div>
                </button>
                
                <AnimatePresence>
                  {expandedModule === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/10">
                        <p className="text-white/70 mb-4">{module.description}</p>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {module.topics.map((topic, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-white/80">
                              <CheckCircle2 className="w-4 h-4 text-[#00ff57] flex-shrink-0" />
                              {topic}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bonuses Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16"
        >
          <div className="text-center mb-10">
            <span className="px-4 py-2 rounded-full text-xs sm:text-sm bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 uppercase tracking-wider">
              Exclusive Bonuses
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-6 text-white">
              Plus These Free Bonuses
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {bonuses.map((bonus, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, borderColor: 'rgba(16, 185, 129, 0.5)' }}
                className="p-6 rounded-xl bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 hover:border-[#00ff57]/30 transition-all cursor-default"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#00ff57]/20 flex items-center justify-center flex-shrink-0">
                    <bonus.icon className="w-5 h-5 text-[#00ff57]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-white">{bonus.title}</h4>
                      <span className="text-xs text-[#00ff57] bg-[#00ff57]/10 px-2 py-1 rounded-full">
                        Value: {bonus.value}
                      </span>
                    </div>
                    <p className="text-sm text-white/60">{bonus.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12 md:mt-16"
        >
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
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
              <span>Get Instant Access</span>
              <ArrowRight className="w-5 h-5 flex-shrink-0" />
            </span>
          </a>
          <p className="text-sm text-white/50 mt-4">Start your CRE journey today — completely free</p>
        </motion.div>
      </div>
    </section>
  );
}


