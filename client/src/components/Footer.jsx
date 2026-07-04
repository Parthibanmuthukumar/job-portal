import React, { useState } from "react";
import { motion } from "framer-motion";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail("");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#050507] border-t border-white/5 pt-20">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#d4af37]/5 opacity-10 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-yellow-500/5 opacity-10 blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="mb-16"
        >
          <motion.div 
            variants={itemVariants}
            className="relative rounded-3xl bg-gradient-to-r from-[#1c1c22] to-black p-1 border border-white/5"
          >
            <div className="backdrop-blur-sm rounded-2xl bg-black/30 p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <h2 className="font-bold text-4xl md:text-5xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-4">
                    Elevate Your Career with LEO Careers
                  </h2>
                  <p className="text-lg text-gray-400 font-light max-w-2xl">
                    Get curated job alerts, industry trends, and exclusive career roadmaps delivered straight to your inbox.
                  </p>
                </div>
                
                <div className="lg:col-span-5">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative overflow-hidden rounded-xl bg-white/5 border border-white/5 backdrop-blur-md p-1">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-black/30 px-6 py-4 text-white placeholder-gray-500 rounded-lg focus:outline-none"
                        placeholder="Enter your professional email"
                        required
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-4 px-6 rounded-xl font-medium text-black ${
                        submitted
                          ? "bg-green-600 text-white"
                          : "bg-gradient-to-r from-[#ffd700] to-[#d4af37]"
                      } transition-all duration-300 shadow-lg shadow-yellow-500/5`}
                    >
                      {submitted ? "You're on the list!" : "Get Early Access"}
                    </motion.button>
                  </form>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Main Footer Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="border-t border-white/5 pt-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {/* Brand Column */}
            <motion.div variants={itemVariants}>
              <div className="mb-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#ffd700] to-[#d4af37] flex items-center justify-center mr-3 shadow-lg shadow-yellow-500/10">
                    <span className="text-black font-bold text-xl">L</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">LEO Careers</h3>
                </div>
                <p className="mt-4 text-gray-400 leading-relaxed">
                  Bridging the gap between top tech talent and the world's most innovative companies.
                </p>
              </div>
              
              <ul className="space-y-3">
                <li>
                  <a href="/" className="text-gray-300 hover:text-[#ffd700] transition-colors duration-300 flex items-center group">
                    <span className="bg-[#1c1c22] p-1 mr-3 rounded-md group-hover:bg-[#d4af37]/20">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#ffd700]" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                    </span>
                    Home
                  </a>
                </li>
                <li>
                  <a href="/jobs" className="text-gray-300 hover:text-[#ffd700] transition-colors duration-300 flex items-center group">
                    <span className="bg-[#1c1c22] p-1 mr-3 rounded-md group-hover:bg-[#d4af37]/20">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#ffd700]" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                      </svg>
                    </span>
                    Explore Jobs
                  </a>
                </li>
              </ul>
            </motion.div>
            
            {/* Opportunities Column */}
            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-semibold text-white mb-6 pb-2 border-b border-white/5">For Talent</h3>
              <ul className="space-y-3">
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>AI Resume Analyzer</a></li>
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>Tech Job Board</a></li>
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>Salary Insights</a></li>
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>Skill Assessments</a></li>
              </ul>
            </motion.div>
            
            {/* Support Column */}
            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-semibold text-white mb-6 pb-2 border-b border-white/5">Support</h3>
              <ul className="space-y-3">
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>Help Center</a></li>
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>Community Forum</a></li>
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>Contact Us</a></li>
              </ul>
            </motion.div>
            
            {/* Legal Column */}
            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-semibold text-white mb-6 pb-2 border-b border-white/5">Legal</h3>
              <ul className="space-y-3">
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>Privacy Policy</a></li>
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>Terms of Service</a></li>
                <li><a href="/" className="text-gray-400 hover:text-[#ffd700] transition-colors duration-300 flex items-center"><span className="text-[#d4af37] mr-2">→</span>Cookie Settings</a></li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Social Media Links */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center mt-16 border-t border-white/5 pt-10"
        >
          <div className="flex space-x-6">
            <a href="https://x.com/manishpxl" className="w-11 h-11 rounded-full bg-gray-800/50 backdrop-blur-sm border border-gray-700 flex items-center justify-center group hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-all duration-300">
              <svg className="w-5 h-5 text-gray-400 group-hover:text-[#ffd700]" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
            </a>
            <a href="https://www.linkedin.com/in/manishpxl/" className="w-11 h-11 rounded-full bg-gray-800/50 backdrop-blur-sm border border-gray-700 flex items-center justify-center group hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-all duration-300">
              <svg className="w-5 h-5 text-gray-400 group-hover:text-[#ffd700]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"></path></svg>
            </a>
            <a href="https://github.com/manishpxl" className="w-11 h-11 rounded-full bg-gray-800/50 backdrop-blur-sm border border-gray-700 flex items-center justify-center group hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-all duration-300">
              <svg className="w-5 h-5 text-gray-400 group-hover:text-[#ffd700]" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
            </a>
          </div>
        </motion.div>
        
        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          viewport={{ once: true }}
          className="pt-8 mt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center"
        >
          <div className="flex items-center mb-4 md:mb-0">
            <div className="mr-3 w-8 h-8 bg-gradient-to-br from-[#ffd700] to-[#d4af37] rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-sm">L</span>
            </div>
            <span className="bg-gradient-to-r from-[#ffd700] to-[#d4af37] bg-clip-text text-transparent font-bold text-xl tracking-tight">LEO Careers</span>
          </div>
          
          <div className="text-sm text-gray-500 font-light">
            © {new Date().getFullYear()} LEO Careers. Empowering professionals globally.
          </div>
          
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="/" className="text-sm text-gray-500 hover:text-[#d4af37] transition-colors">Privacy</a>
            <a href="/" className="text-sm text-gray-500 hover:text-[#d4af37] transition-colors">Terms</a>
            <a href="/" className="text-sm text-gray-500 hover:text-[#d4af37] transition-colors">Sitemap</a>
          </div>
        </motion.div>
      </div>
      
      {/* Bottom Animated Line */}
      <div className="mt-10 h-1.5 w-full bg-gradient-to-r from-[#d4af37] via-[#ffd700] to-[#d4af37] background-animate"></div>
      
      <style jsx>{`
        .background-animate {
          background-size: 200%;
          animation: gradient 5s linear infinite;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;