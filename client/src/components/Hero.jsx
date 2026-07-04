import React, { useContext, useRef, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import bgimage from "../assets/hero_light_bg.png";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiSearch, FiMapPin, FiArrowRight } from "react-icons/fi";
import { FiBriefcase, FiUsers, FiTrendingUp } from "react-icons/fi";

const Hero = () => {
  const { setSearchFilter, setIsSearched } = useContext(AppContext);
  const navigate = useNavigate();
  const titleRef = useRef(null);
  const locationRef = useRef(null);
  const [activeTag, setActiveTag] = useState(null);

  const { scrollY } = useScroll();
  const yTransform = useTransform(scrollY, [0, 500], [0, 80]);
  const rotateXTransform = useTransform(scrollY, [0, 500], [0, 10]);
  const opacityTransform = useTransform(scrollY, [0, 500], [1, 0.2]);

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
    const title = titleRef.current.value;
    const location = locationRef.current.value;
    
    setSearchFilter({
      title: title,
      location: location,
    });
    setIsSearched(true);
    navigate(`/jobs?title=${encodeURIComponent(title)}&location=${encodeURIComponent(location)}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ perspective: 1000 }}
    >
      {/* Main Hero Section */}
      <section 
        className="relative overflow-hidden mx-4 my-6 lg:mx-8 lg:my-10 rounded-3xl shadow-2xl border border-slate-100"
      >
        {/* Background with image and no white overlay */}
        <div className="absolute inset-0 bg-[#f8fafc]">
          <img
            src={bgimage}
            alt="LEO Careers Premium"
            className="w-full h-full object-cover object-center scale-105"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-36">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#0a66c2]/8 backdrop-blur-md border border-[#0a66c2]/15 text-[#0a66c2] text-sm font-semibold tracking-wide"
            >
              Empowering Premium Technical Careers
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-7xl font-light text-slate-800 leading-tight mb-6 tracking-wide uppercase font-primary"
            >
              Future-Proof Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0a66c2] to-[#007bbf] font-bold">Career</span>
              <br />
              with LEO Careers
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-12 font-light leading-relaxed"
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
                  className="flex items-center space-x-3 text-slate-800"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="p-2 bg-[#0a66c2]/10 border border-[#0a66c2]/20 rounded-lg">
                    <stat.icon className="text-[#0a66c2] text-2xl" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-2xl leading-none text-slate-900">{stat.number}</div>
                    <div className="text-xs uppercase tracking-wider text-slate-400">{stat.label}</div>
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
                <div className="absolute -inset-1 bg-gradient-to-r from-[#0a66c2] to-[#007bbf] rounded-2xl blur opacity-15 group-hover:opacity-25 transition duration-1000"></div>
                
                <div className="relative bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
                  <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-100">
                    <div className="flex-1 flex items-center px-6 py-5 group/input">
                      <FiSearch className="text-slate-400 group-hover/input:text-[#0a66c2] text-xl mr-4 transition-colors" />
                      <input
                        type="text"
                        ref={titleRef}
                        placeholder="Search roles like 'React Developer'..."
                        className="w-full text-lg outline-none placeholder-slate-400 text-slate-700 bg-transparent font-medium"
                        defaultValue={activeTag || ""}
                      />
                    </div>
                    
                    <div className="flex-1 flex items-center px-6 py-5 group/input">
                      <FiMapPin className="text-slate-400 group-hover/input:text-[#0a66c2] text-xl mr-4 transition-colors" />
                      <input
                        type="text"
                        ref={locationRef}
                        placeholder="Remote or City"
                        className="w-full text-lg outline-none placeholder-slate-400 text-slate-700 bg-transparent font-medium"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-[#0a66c2] to-[#007bbf] text-white hover:opacity-95 px-10 py-5 font-bold text-lg flex items-center justify-center transition-all group/btn"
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
                <span className="text-slate-400 text-sm font-medium">Trending:</span>
                {popularTags.map((tag, i) => (
                  <button
                    key={i}
                    onClick={() => handleTagClick(tag)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                      activeTag === tag
                        ? "bg-[#0a66c2] border-[#0a66c2] text-white font-bold shadow-lg shadow-blue-500/15"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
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
          <h4 className="text-slate-400 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Helping Talent Get Hired At
          </h4>
          <div className="h-0.5 w-12 bg-[#0a66c2] mx-auto"></div>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-60 hover:opacity-90 transition-opacity duration-500">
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