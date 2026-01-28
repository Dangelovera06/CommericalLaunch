import React from "react";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  Building2, 
  Calculator, 
  FileSpreadsheet, 
  PiggyBank, 
  Target, 
  TrendingUp, 
  Users,
  Sparkles
} from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "6 Property Types",
    description: "Learn all commercial property types: office, retail, industrial, multifamily, hospitality & more."
  },
  {
    icon: Target,
    title: "5 Career Paths",
    description: "Discover your ideal role: Broker, Investor, Developer, Agent, or Analyst — with salary insights."
  },
  {
    icon: Calculator,
    title: "Deal Mechanics",
    description: "Understand NOI, Cap Rates, LOIs, and the full deal lifecycle from sourcing to closing."
  },
  {
    icon: PiggyBank,
    title: "Break In Strategies",
    description: "Build your CRE resume, master cold outreach, and find entry points into top firms."
  },
  {
    icon: BarChart3,
    title: "Essential Tools",
    description: "Get hands-on with LoopNet, Crexi, MLS, and learn basic property underwriting."
  },
  {
    icon: TrendingUp,
    title: "30-Day Action Plan",
    description: "Leave with a clear roadmap, daily structure, and resources to launch your CRE career."
  }
];

export default function Features() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-black to-neutral-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.1)_0%,_transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#00ff57]/20 shadow-2xl shadow-[#00ff57]/10">
              <img 
                src="/course-preview.png" 
                alt="Commercial Launch Course Platform"
                className="w-full h-auto"
              />
              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute -bottom-4 -right-4 md:bottom-4 md:right-4 bg-[#00ff57] text-white px-4 py-2 rounded-xl shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-bold text-sm">2-4 Hours Content</span>
                </div>
              </motion.div>
            </div>
            
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#00ff57]/20 via-transparent to-[#00ff57]/20 blur-3xl -z-10" />
          </motion.div>

          {/* Right Side - Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block mb-6">
              <span className="px-4 py-2 rounded-full text-xs sm:text-sm bg-[#00ff57]/10 text-[#00ff57] border border-[#00ff57]/30 uppercase tracking-wider">
                Platform Features
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white">
              Everything You Need in{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00ff57] to-[#00ff57]">
                One Platform
              </span>
            </h2>

            <p className="text-lg text-white/60 mb-10">
              Everything you need to confidently break into commercial real estate — completely free.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, borderColor: 'rgba(16, 185, 129, 0.5)' }}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#00ff57]/30 transition-all cursor-default group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#00ff57]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00ff57]/20 transition-colors">
                      <feature.icon className="w-5 h-5 text-[#00ff57]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1">{feature.title}</h3>
                      <p className="text-sm text-white/60 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
