import React, { useState } from "react";
import { motion } from "framer-motion";
import { BeamsBackground } from "@/components/ui/beams-background";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { Building2, TrendingUp, DollarSign, Users, Play, ChevronRight } from "lucide-react";

export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const stats = [
    { icon: Building2, value: "6", label: "Power Modules" },
    { icon: TrendingUp, value: "2-4hrs", label: "Self-Paced" },
    { icon: DollarSign, value: "FREE", label: "Enrollment" },
    { icon: Users, value: "5+", label: "Career Paths" },
  ];

  return (
    <BeamsBackground intensity="medium">
      {/* Main Hero Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-16 pt-24 sm:pt-28">
        <div className="mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00ff57]/10 border border-[#00ff57]/30 text-[#00ff57] text-sm font-medium"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff57] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff57]"></span>
              </span>
              100% Free Course
            </motion.div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight px-2">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00ff57] via-[#00ff57] to-[#00ff57]">
                Commercial Real Estate
              </span>{' '}
              <br className="hidden sm:block" />
              Unlocked
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl font-light px-2 text-white/80 max-w-3xl mx-auto">
              Your Fast-Track Blueprint to{' '}
              <span className="text-[#00ff57] font-medium">Breaking Into CRE</span>{' '}
              — whether as an investor, broker, or newcomer
            </p>

            <p className="text-base sm:text-lg md:text-xl text-white/70 pt-2 px-2 font-medium">
              Learn how to confidently understand deals, discover your ideal career path, and land your first opportunity
            </p>
          </motion.div>

          {/* Video Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 mb-10 md:mb-12 max-w-4xl mx-auto w-full px-2"
          >
            <div 
              className="relative overflow-hidden rounded-2xl border-2 border-[#00ff57]/30 shadow-2xl shadow-[#00ff57]/20 bg-gradient-to-br from-black to-neutral-900 aspect-video cursor-pointer group"
              onClick={() => setIsVideoPlaying(true)}
            >
              {!isVideoPlaying ? (
                <>
                  {/* Video Thumbnail Placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00ff57]/20 via-black/50 to-black/80" />
                  <img 
                    src="/hero-thumbnail.png" 
                    alt="Commercial Launch Course Preview"
                    className="w-full h-full object-cover opacity-60"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#00ff57] flex items-center justify-center shadow-lg shadow-[#00ff57]/50 group-hover:shadow-[#00ff57]/70 transition-all"
                    >
                      <Play className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-1" fill="white" />
                    </motion.div>
                  </div>
                  
                  {/* Overlay Text */}
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <p className="text-white/80 text-sm sm:text-base font-medium">Watch the Free Training</p>
                    <p className="text-[#00ff57] text-xs sm:text-sm">Discover how to break into CRE without experience</p>
                  </div>
                </>
              ) : (
                <wistia-player media-id="w4p6cr6l8l" aspect="1.7777777777777777" style={{ transform: 'scale(1.02)' }}></wistia-player>
              )}
            </div>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10 max-w-4xl mx-auto px-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(16, 185, 129, 0.5)' }}
                className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#00ff57]/30 transition-all cursor-default"
              >
                <stat.icon className="w-6 h-6 text-[#00ff57] mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs sm:text-sm text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5 px-4"
          >
            <RainbowButton
              onClick={() => {
                if (window.fbq) {
                  window.fbq('track', 'Lead', {
                    content_name: 'Main Hero CTA Click',
                    content_category: 'CTA Button'
                  });
                }
                window.open('#', '_blank');
              }}
              className="text-base sm:text-lg font-bold w-full sm:w-auto"
              style={{ maxWidth: '397.2px', height: '62.4px', minWidth: '280px' }}
            >
              Get Free Access Now
            </RainbowButton>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-6 py-3 text-white/80 hover:text-white transition-colors group"
              onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>View Curriculum</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Trust Badge */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-xs sm:text-sm text-white/40 mt-6"
          >
            Self-Paced Learning • Lifetime Access • Downloadable Resources
          </motion.p>
        </div>
      </div>
    </BeamsBackground>
  );
}
