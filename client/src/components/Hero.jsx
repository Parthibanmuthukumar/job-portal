import React, { useContext, useRef, useState } from "react";
import { AppContext } from "../context/AppContext";
import bgimage from "../assets/bg-image-main.jpg";
import { motion } from "framer-motion";
import { FiSearch, FiMapPin, FiArrowRight } from "react-icons/fi";
import { FiBriefcase, FiUsers, FiTrendingUp } from "react-icons/fi";

const Hero = () => {
  const { setSearchFilter, setIsSearched } = useContext(AppContext);
  const titleRef = useRef(null);
  const locationRef = useRef(null);
  const [activeTag, setActiveTag] = useState(null);

  const companyLogos = [
    'https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg',
    'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png',
    'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg',
    'https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg',
    'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
    'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg'
  ];

  const popularTags = [
    "Full Stack",
    "Data Science",
    "UI/UX Design",
    "Remote",
    "AI/ML",
  ];

  const stats = [
    { icon: FiBriefcase, number: "45K+", label: "Verified Jobs" },
    { icon: FiUsers, number: "800K+", label: "Talent Pool" },
    { icon: FiTrendingUp, number: "98%", label: "Placement Rate" }
  ];

  const handleTagClick = (tag) => {
    setActiveTag(tag);
    titleRef.current.value = tag;
  };

  const onSearch = (e) => {
    e.preventDefault();
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value,
    });
    setIsSearched(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Main Hero Section */}
      <section className="relative overflow-hidden mx-4 my-6 lg:mx-8 lg:my-10 rounded-3xl shadow-2xl">
        {/* Background with optimized overlay */}
        <div className="absolute inset-0">
          <img
            src={bgimage}
            alt="TechRozgaar Workspace"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/95 via-blue-900/80 to-cyan-800/70 mix-blend-multiply"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-36">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-200 text-sm font-medium tracking-wide"
            >
              Empowering India's Next-Gen Tech Talent
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight"
            >
              Future-Proof Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">Career</span>
              <br />
              with TechRozgaar
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-xl text-blue-50/90 max-w-3xl mx-auto mb-12 font-light leading-relaxed"
            >
              Connecting the brightest minds with industry-leading companies. 
              Search from over 45,000+ premium tech roles across the globe.
            </motion.p>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap justify-center gap-6 md:gap-12 mb-12"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3 text-white/90"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="p-2 bg-yellow-400/20 rounded-lg">
                    <stat.icon className="text-yellow-400 text-2xl" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-2xl leading-none">{stat.number}</div>
                    <div className="text-xs uppercase tracking-wider text-blue-200">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Search form */}
            <motion.form
              onSubmit={onSearch}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <div className="relative group">
                {/* Dynamic border glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                
                <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
                  <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-100">
                    <div className="flex-1 flex items-center px-6 py-5 group/input">
                      <FiSearch className="text-gray-400 group-hover/input:text-blue-600 text-xl mr-4 transition-colors" />
                      <input
                        type="text"
                        ref={titleRef}
                        placeholder="Search roles like 'React Developer'..."
                        className="w-full text-lg outline-none placeholder-gray-400 text-gray-700 font-medium"
                        defaultValue={activeTag || ""}
                      />
                    </div>
                    
                    <div className="flex-1 flex items-center px-6 py-5 group/input">
                      <FiMapPin className="text-gray-400 group-hover/input:text-blue-600 text-xl mr-4 transition-colors" />
                      <input
                        type="text"
                        ref={locationRef}
                        placeholder="Remote or City"
                        className="w-full text-lg outline-none placeholder-gray-400 text-gray-700 font-medium"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 font-bold text-lg flex items-center justify-center transition-all group/btn"
                    >
                      <span>Find Jobs</span>
                      <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.form>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-10"
            >
              <div className="flex flex-wrap justify-center items-center gap-3">
                <span className="text-blue-100/70 text-sm font-medium">Trending:</span>
                {popularTags.map((tag, i) => (
                  <button
                    key={i}
                    onClick={() => handleTagClick(tag)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                      activeTag === tag
                        ? "bg-blue-500 border-blue-400 text-white shadow-lg shadow-blue-500/30"
                        : "bg-white/10 border-white/10 text-blue-100 hover:bg-white/20"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted Companies Section */}
      <div className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h4 className="text-gray-500 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Helping Talent Get Hired At
          </h4>
          <div className="h-0.5 w-12 bg-blue-500 mx-auto"></div>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-50 hover:opacity-100 transition-opacity duration-500">
          {companyLogos.map((logo, index) => (
            <motion.img
              key={index}
              src={logo}
              alt="Partner Company"
              className="h-8 md:h-10 grayscale hover:grayscale-0 transition-all cursor-pointer"
              whileHover={{ scale: 1.1 }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;