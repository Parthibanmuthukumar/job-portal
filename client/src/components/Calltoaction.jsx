import React from "react";
import { motion } from "framer-motion";
import { FiSearch, FiArrowRight } from "react-icons/fi";
import CtaBackground from "../assets/calltoaction.jpg";

const CallToAction = () => {
  return (
    <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      {/* Background with optimized brand gradient overlay */}
      <div className="absolute inset-0 overflow-hidden rounded-[3rem] mx-4 my-2">
        <img
          src={CtaBackground}
          alt="Tech professionals collaborating"
          className="object-cover w-full h-full"
        />
        {/* techRozgaar Signature Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#001f3f]/90 via-[#0056b3]/80 to-indigo-900/70"></div>
      </div>

      {/* Content container */}
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="px-8 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 shadow-2xl overflow-hidden"
        >
          {/* Decorative glow elements */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20"></div>

          {/* Main content */}
          <div className="relative text-center">
            {/* Headline with the specific TechRozgaar style */}
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              <span className="block mb-2">Ready to Level Up?</span>
              <span className="block italic">
                with <span className="text-white">Tech</span><span className="text-blue-400">Rozgaar</span>
              </span>
            </motion.h2>

            {/* Professional Subheading */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-2xl mx-auto mt-8 text-lg md:text-xl text-blue-100 font-light leading-relaxed"
            >
              Connecting India's brightest tech minds with world-class opportunities. 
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
                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center px-10 py-4 text-base font-bold text-white transition-all bg-[#0056b3] rounded-2xl hover:bg-[#004494] shadow-xl group"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <FiSearch className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Find Opportunities
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center px-10 py-4 text-base font-bold text-white transition-all border-2 border-white/30 backdrop-blur-sm rounded-2xl hover:border-white"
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
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#001f3f] bg-gray-300 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-[#001f3f] bg-[#0056b3] flex items-center justify-center text-[10px] font-bold text-white">
                  +10k
                </div>
              </div>
              <p className="text-sm font-medium text-blue-200 uppercase tracking-[0.2em]">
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