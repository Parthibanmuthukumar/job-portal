import React from "react";
import { motion } from "framer-motion";
import { FiSearch, FiArrowRight } from "react-icons/fi";
import CtaBackground from "../assets/calltoaction.jpg";

const CallToAction = () => {
  return (
    <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24" style={{ perspective: 1000 }}>
      {/* Background with optimized brand gradient overlay */}
      <div className="absolute inset-0 overflow-hidden rounded-[3rem] mx-4 my-2 bg-[#0a0a0c]">
        <img
          src={CtaBackground}
          alt="Tech professionals collaborating"
          className="object-cover w-full h-full opacity-10"
        />
        {/* LEO Careers Signature Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] via-black/80 to-[#d4af37]/10"></div>
      </div>

      {/* Content container */}
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, rotateX: 10, scale: 0.95 }}
          whileInView={{ opacity: 1, rotateX: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }}
          style={{ transformStyle: "preserve-3d" }}
          className="px-8 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 rounded-3xl backdrop-blur-md bg-[#0e0e13]/60 border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Decorative glow elements */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#d4af37] rounded-full mix-blend-screen filter blur-[100px] opacity-10"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-yellow-400 rounded-full mix-blend-screen filter blur-[100px] opacity-10"></div>

          {/* Main content */}
          <div className="relative text-center">
            {/* Headline with the specific TechRozgaar style */}
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              <span className="block mb-2 font-primary">Ready to Level Up?</span>
              <span className="block italic">
                with <span className="text-white uppercase font-light">LEO</span> <span className="text-[#d4af37] font-bold">Careers</span>
              </span>
            </motion.h2>

            {/* Professional Subheading */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-2xl mx-auto mt-8 text-lg md:text-xl text-gray-400 font-light leading-relaxed"
            >
              Connecting the world's finest technical minds with premium enterprises. 
              Your future is one click away.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col justify-center gap-4 mt-12 sm:flex-row sm:gap-6"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center px-10 py-4 text-base font-bold text-black transition-all bg-[#d4af37] rounded-2xl hover:bg-[#ffd700] shadow-xl shadow-yellow-500/10 group"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <FiSearch className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Find Opportunities
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center px-10 py-4 text-base font-bold text-white transition-all border border-white/10 backdrop-blur-sm rounded-2xl hover:border-[#d4af37]"
                onClick={() => window.location.href = '/'}
              >
                <span>Hire Talent</span>
                <FiArrowRight className="ml-2 w-5 h-5" />
              </motion.button>
            </motion.div>

            {/* Social Proof / Trust Line */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-16 flex flex-col items-center gap-4"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0a0c] bg-[#1c1c22] overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-[#0a0a0c] bg-[#d4af37] flex items-center justify-center text-[10px] font-bold text-black">
                  +10k
                </div>
              </div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-[0.2em]">
                Join 10,000+ Developers Growing with Us
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;