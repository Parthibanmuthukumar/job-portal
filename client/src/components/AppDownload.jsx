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
    <section className="relative bg-gradient-to-br from-white to-blue-50/50 overflow-hidden">
      {/* Decorative Brand elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl"></div>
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
              className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold tracking-widest text-[#0056b3] bg-blue-50 rounded-full mb-6 uppercase"
            >
              <FiZap className="fill-[#0056b3]" /> Accelerate Your Journey
            </motion.div>

            <motion.h2
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8 tracking-tighter"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
            >
              <span className="text-gray-900">Your Next Chapter Starts with </span>
              <br className="hidden lg:block" />
              <span className="text-gray-900">Tech</span>
              <span className="text-[#0056b3]">Rozgaar</span>
            </motion.h2>

            <motion.p
              className="text-lg text-gray-600 mb-10 leading-relaxed max-w-xl"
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
                  color: "bg-blue-100 text-[#0056b3]"
                },
                {
                  icon: FiDollarSign,
                  title: "Transparent Compensation",
                  desc: "Real-time salary benchmarking and insights for tech roles across India.",
                  color: "bg-cyan-100 text-cyan-700"
                },
                {
                  icon: FiBarChart2,
                  title: "Verified Ecosystems",
                  desc: "In-depth reviews and cultural insights from verified employees at top firms.",
                  color: "bg-indigo-100 text-indigo-700"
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
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#0056b3] transition-colors">{item.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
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
                className="px-10 py-4 bg-[#0056b3] hover:bg-[#004494] text-white font-bold rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center"
              >
                Explore Roles
              </Link>

              <Link
                to="/recruiter-login"
                className="px-10 py-4 bg-white hover:bg-gray-50 text-[#0056b3] font-bold rounded-2xl border-2 border-blue-100 transition-all flex items-center justify-center gap-2"
              >
                Partner with Us
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Image/Visual Side */}
          <motion.div
            className="relative lg:ml-10"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            {/* Main Image Container */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-8 border-white">
              <img
                src={HeroImage}
                alt="  Career Growth"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

              {/* Dynamic Job Overlay Card */}
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-white/50"
              >
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0056b3] to-cyan-500 rounded-xl flex items-center justify-center mr-4 text-white font-bold">
                    T
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 leading-tight">Sr. Software Engineer</h4>
                    <p className="text-xs text-gray-500 font-medium">Remote • Google Cloud Platform</p>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                  <span className="text-[#0056b3] font-black tracking-tight text-lg">
                    ₹24L - ₹36L
                  </span>
                  <button className="text-[10px] font-black uppercase tracking-widest bg-[#0056b3] text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors">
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