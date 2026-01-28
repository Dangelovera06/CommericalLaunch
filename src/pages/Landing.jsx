import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { X, Clock, Users } from "lucide-react";

import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import WhatYouGet from "../components/landing/WhatYouGet";
import Testimonials from "../components/landing/Testimonials";
import Blueprint from "../components/landing/Blueprint";
import FinalClose from "../components/landing/FinalClose";

// Countdown Timer Hook
function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +new Date(targetDate) - +new Date();
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}

export default function Landing() {
  const [showBanner, setShowBanner] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  
  // Set countdown to 7 days from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 7);
  const timeLeft = useCountdown(targetDate);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden w-full bg-black">
      {/* Announcement Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gradient-to-r from-[#00ff57] to-[#00cc46] text-white overflow-hidden relative z-[60]"
          >
            <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span className="font-semibold">Limited Time Offer:</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <span>Enrollment closes in</span>
                <div className="flex items-center gap-1 font-mono font-bold">
                  <span className="bg-black/20 px-2 py-0.5 rounded">{timeLeft.days}d</span>
                  <span className="bg-black/20 px-2 py-0.5 rounded">{timeLeft.hours}h</span>
                  <span className="bg-black/20 px-2 py-0.5 rounded">{timeLeft.minutes}m</span>
                  <span className="bg-black/20 px-2 py-0.5 rounded">{timeLeft.seconds}s</span>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:hidden">
                <span className="font-mono font-bold">{timeLeft.days}d {timeLeft.hours}h left</span>
              </div>
              <button
                onClick={() => setShowBanner(false)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Navigation Header - Visible Throughout Site */}
      <header className={`fixed ${showBanner ? 'top-[36px]' : 'top-0'} left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300 ${scrolled ? 'bg-black/90 border-b border-[#00ff57]/20 shadow-lg shadow-black/50' : 'bg-black/70 border-b border-[#00ff57]/20'}`}>
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 md:px-8 py-3 sm:py-4 gap-4">
          {/* Logo - Left */}
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
          >
            <img 
              src="/commercial-launch-logo.png" 
              alt="Commercial Launch" 
              className="h-8 sm:h-10 w-auto"
            />
          </motion.div>

          {/* Live Students Counter - Center */}
          <div className="hidden md:flex items-center gap-2 text-xs sm:text-sm font-medium text-white/80">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff57] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff57]"></span>
              </span>
              <Users className="w-4 h-4 text-[#00ff57]" />
              <span><span className="text-[#00ff57] font-bold">127</span> people viewing</span>
            </div>
          </div>

          {/* CTA Button - Right */}
          <RainbowButton
            onClick={(e) => {
              if (window.fbq) {
                window.fbq('track', 'Lead', {
                  content_name: 'Header CTA Click',
                  content_category: 'CTA Button'
                });
              }
              window.open('#', '_blank');
            }}
            className="text-sm sm:text-base"
          >
            Enroll Now
          </RainbowButton>
        </div>
      </header>

      <Hero />
      <Features />
      <WhatYouGet />
      <Testimonials />
      <Blueprint />
      <FinalClose />

      {/* Footer */}
      <footer className="py-8 sm:py-12 w-full border-t border-[#00ff57]/20 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img 
            src="/commercial-launch-logo.png" 
            alt="Commercial Launch" 
            className="h-12 sm:h-14 w-auto mx-auto mb-4"
          />
          <p className="text-xs sm:text-sm mb-6 sm:mb-8 text-white/60">
            Master Commercial Real Estate Investing
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-6 sm:mb-8">
            <a href="#" className="text-xs sm:text-sm text-white/60 transition-colors hover:text-[#00ff57]">Privacy Policy</a>
            <a href="#" className="text-xs sm:text-sm text-white/60 transition-colors hover:text-[#00ff57]">Terms of Service</a>
            <a href="#" className="text-xs sm:text-sm text-white/60 transition-colors hover:text-[#00ff57]">Contact</a>
          </div>
          <div className="text-xs uppercase tracking-wider text-white/40">
            © 2026 Commercial Launch. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}