import React from "react";
import { motion } from "framer-motion";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns";
import { Star } from "lucide-react";

const testimonials = [
  {
    text: "I had zero CRE experience and didn't know where to start. This course gave me the exact roadmap I needed. Landed my first CRE analyst role within 60 days!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Marcus Johnson",
    role: "Now CRE Analyst at CBRE",
  },
  {
    text: "The career path quiz helped me realize brokerage was my calling. The cold outreach templates got me interviews at 3 top firms. Game changer.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Sarah Chen",
    role: "Commercial Broker Trainee",
  },
  {
    text: "Finally understand what NOI, Cap Rate, and LOI mean. The deal mechanics module alone was worth it. Now I can actually follow conversations with investors.",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    name: "Michael Thompson",
    role: "Aspiring CRE Investor",
  },
  {
    text: "Went from residential agent to commercial in 3 months. The 6 property types breakdown helped me find my niche in industrial. Best decision I made.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    name: "Elena Rodriguez",
    role: "Industrial Property Specialist",
  },
  {
    text: "The LinkedIn strategy and resume templates were exactly what I needed. Got callbacks from Marcus & Millichap and Cushman & Wakefield within 2 weeks.",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    name: "David Kim",
    role: "CRE Job Seeker",
  },
  {
    text: "I was intimidated by commercial real estate. This course broke everything down so simply. Now I'm confidently analyzing deals on LoopNet and Crexi.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Lisa Martinez",
    role: "Real Estate Enthusiast",
  },
  {
    text: "The 30-day action plan kept me accountable. Day 1 to landing my first CRE internship in exactly 28 days. The system works if you follow it.",
    image: "https://randomuser.me/api/portraits/men/58.jpg",
    name: "Jason Park",
    role: "CRE Intern",
  },
  {
    text: "Coming from finance, I knew numbers but not CRE. This filled all the gaps. The CRE glossary alone saved me from embarrassing myself in meetings.",
    image: "https://randomuser.me/api/portraits/women/72.jpg",
    name: "Amanda Foster",
    role: "Finance → CRE Career Changer",
  },
  {
    text: "Module 4 on breaking in without experience was exactly what I needed. Used the cold email templates and got responses from 5 different brokerages.",
    image: "https://randomuser.me/api/portraits/women/79.jpg",
    name: "Jennifer Blake",
    role: "College Senior",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function Testimonials() {
  return (
    <section className="bg-black py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00ff57]/[0.03] via-transparent to-[#009934]/[0.03]" />

      <div className="container z-10 mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[640px] mx-auto"
        >
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 border border-[#00ff57]/30 bg-[#00ff57]/10 py-2 px-4 rounded-full backdrop-blur-sm">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#00ff57] fill-[#00ff57]" />
                ))}
              </div>
              <span className="text-sm text-[#00ff57] tracking-wide">Student Success Stories</span>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80">
              Real Investors.
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00ff57] via-[#00ff57] to-[#00ff57]">
              Real Results.
            </span>
          </h2>
          
          <p className="text-center text-base md:text-lg text-white/50 leading-relaxed">
            See what students are saying about breaking into commercial real estate
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 mt-16 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[740px] overflow-hidden"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn 
            testimonials={secondColumn} 
            className="hidden md:block" 
            duration={19} 
          />
          <TestimonialsColumn 
            testimonials={thirdColumn} 
            className="hidden lg:block" 
            duration={17} 
          />
        </motion.div>
      </div>
    </section>
  );
}
