import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import HeroImage from "../assets/image-gall.jpg"; 
import {
  FiSearch,
  FiDollarSign,
  FiBarChart2,
  FiArrowRight,
  FiZap
} from "react-icons/fi";

const AppDownload = () => {
  return (
    <section className="relative bg-[#0a0a0c] overflow-hidden">
      {/* Decorative Brand elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#d4af37]/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-400/5 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Content Side */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold tracking-widest text-[#ffd700] bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-full mb-6 uppercase"
            >
              <FiZap className="fill-[#ffd700]" /> Accelerate Your Journey
            </motion.div>

            <motion.h2
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8 tracking-tighter"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
            >
              <span className="text-white">Your Next Chapter Starts with </span>
              <br className="hidden lg:block" />
              <span className="text-white">LEO</span>
              <span className="text-[#d4af37]">Careers</span>
            </motion.h2>

            <motion.p
              className="text-lg text-gray-400 mb-10 leading-relaxed max-w-xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Bridging the gap between ambitious tech talent and industry-leading innovators. 
              Get verified job matches, market-standard salary insights, and 
              unbiased company analytics—all in one place.
            </motion.p>

            {/* Features List */}
            <div className="space-y-6 mb-12">
              {[
                {
                  icon: FiSearch,
                  title: "AI-Driven Curation",
                  desc: "Hyper-personalized job recommendations mapped to your unique tech stack.",
                  color: "bg-[#d4af37]/15 text-[#ffd700] border border-[#d4af37]/20"
                },
                {
                  icon: FiDollarSign,
                  title: "Transparent Compensation",
                  desc: "Real-time salary benchmarking and insights for tech roles across India.",
                  color: "bg-white/5 text-white border border-white/10"
                },
                {
                  icon: FiBarChart2,
                  title: "Verified Ecosystems",
                  desc: "In-depth reviews and cultural insights from verified employees at top firms.",
                  color: "bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/10"
                }
              ].map((item, idx) => (
                <motion.div 
                   key={idx}
                   initial={{ opacity: 0, x: -10 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.3 + (idx * 0.1) }}
                   className="flex items-start group"
                >
                  <div className={`flex-shrink-0 p-3 rounded-xl transition-transform group-hover:scale-110 ${item.color}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="ml-5">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#ffd700] transition-colors">{item.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Link
                to="/jobs"
                className="px-10 py-4 bg-[#d4af37] hover:bg-[#ffd700] text-black font-bold rounded-2xl shadow-lg shadow-yellow-500/10 transition-all flex items-center justify-center"
              >
                Explore Roles
              </Link>

              <Link
                to="/recruiter-login"
                className="px-10 py-4 bg-[#0e0e13] hover:bg-white/5 text-white font-bold rounded-2xl border border-white/10 transition-all flex items-center justify-center gap-2"
              >
                Partner with Us
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Image/Visual Side */}
          <motion.div
            className="relative lg:ml-10"
            initial={{ opacity: 0, rotateY: 15, rotateX: 10, scale: 0.95 }}
            whileInView={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 50, damping: 15 }}
            viewport={{ once: false, amount: 0.3 }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
          >
            {/* Main Image Container */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8)] border-4 border-white/10">
              <img
                src={HeroImage}
                alt="Career Growth"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

              {/* Dynamic Job Overlay Card */}
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute bottom-8 left-8 right-8 bg-[#0e0e13]/95 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-white/10"
              >
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#ffd700] to-[#d4af37] rounded-xl flex items-center justify-center mr-4 text-black font-bold">
                    L
                  </div>
                  <div>
                    <h4 className="font-bold text-white leading-tight">Sr. Software Engineer</h4>
                    <p className="text-xs text-gray-400 font-medium">Remote • Google Cloud Platform</p>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <span className="text-[#ffd700] font-black tracking-tight text-lg">
                    ₹24L - ₹36L
                  </span>
                  <button className="text-[10px] font-black uppercase tracking-widest bg-[#d4af37] text-black px-4 py-2 rounded-lg hover:bg-[#ffd700] transition-colors">
                    Quick Apply
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AppDownload;