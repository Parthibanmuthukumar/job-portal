import React, { useContext, useEffect, useState, useRef } from "react";
import { AppContext } from "../context/AppContext";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import JobCard from "./JobCard";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiX, FiSearch, FiChevronLeft, FiChevronRight, FiInbox } from "react-icons/fi";

const JobListing = () => {
  const { isSearched, searchFilter, setSearchFilter, jobs } = useContext(AppContext);

  const initialLoad = useRef(true);
  const [showFilter, setShowFilter] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState([]);
  const [showAllLocations, setShowAllLocations] = useState(false);
  const [filterJobs, setFilterJobs] = useState(jobs);
  const [fade, setFade] = useState(true);
  const [minSalary, setMinSalary] = useState(0);
  const [skillsFilter, setSkillsFilter] = useState("");

  const triggerTransition = (callback, shouldScroll = true) => {
    setFade(false);
    setTimeout(() => {
      callback();
      setFade(true);
      if (shouldScroll && !initialLoad.current) {
        document.getElementById("job-list-top")?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    }, 300);
  };

  useEffect(() => {
    const filterJobsLogic = () => {
      const newFilteredJobs = jobs
        .slice()
        .reverse()
        .filter((job) => {
          const matchesCategory = selectedCategory.length === 0 || selectedCategory.includes(job.category);
          const matchesLocation = selectedLocation.length === 0 || selectedLocation.includes(job.location);
          const matchesTitle = searchFilter.title === "" || job.title.toLowerCase().includes(searchFilter.title.toLowerCase());
          const matchesSearchLoc = searchFilter.location === "" || job.location.toLowerCase().includes(searchFilter.location.toLowerCase());
          
          const matchesSalary = !job.salary || job.salary >= minSalary;

          const matchesSkills = skillsFilter.trim() === "" || (() => {
            const query = skillsFilter.toLowerCase().trim();
            const hasSkillInArray = job.skills?.some(s => s.toLowerCase().includes(query));
            const hasSkillInDesc = job.description?.toLowerCase().includes(query);
            const hasSkillInTitle = job.title?.toLowerCase().includes(query);
            return hasSkillInArray || hasSkillInDesc || hasSkillInTitle;
          })();

          return matchesCategory && matchesLocation && matchesTitle && matchesSearchLoc && matchesSalary && matchesSkills;
        });

      setFilterJobs(newFilteredJobs);
      setCurrentPage(1);
    };

    if (initialLoad.current) {
      filterJobsLogic();
      initialLoad.current = false;
    } else {
      filterJobsLogic();
    }
  }, [jobs, selectedCategory, selectedLocation, searchFilter, minSalary, skillsFilter]);

  const handleCategoryChange = (category) => {
    triggerTransition(() => {
      setSelectedCategory((prev) =>
        prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
      );
    });
  };

  const handleLocationChange = (location) => {
    triggerTransition(() => {
      setSelectedLocation((prev) =>
        prev.includes(location) ? prev.filter((c) => c !== location) : [...prev, location]
      );
    });
  };

  const clearAllFilters = () => {
    triggerTransition(() => {
      setSelectedCategory([]);
      setSelectedLocation([]);
      setSearchFilter({ title: "", location: "" });
      setMinSalary(0);
      setSkillsFilter("");
    });
  };

  return (
    <div className="container mx-auto flex flex-col lg:flex-row gap-8 py-12 px-4 lg:px-8 bg-[#0a0a0c]">
      
      {/* FILTER SIDEBAR */}
      <motion.div 
        className="w-full lg:w-1/4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="bg-[#0e0e13] rounded-2xl shadow-xl border border-white/5 p-6 sticky top-24">
          <div className="flex items-center justify-between mb-6 lg:mb-8">
            <h3 className="font-bold text-xl text-white flex items-center gap-2">
              <FiFilter className="text-[#d4af37]" /> Filters
            </h3>
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="lg:hidden p-2 bg-[#1c1c22] rounded-lg text-gray-400 border border-white/5"
            >
              {showFilter ? <FiX /> : <FiFilter />}
            </button>
          </div>

          <AnimatePresence>
            {showFilter && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                {/* Active Search Tags */}
                {isSearched && (searchFilter.title || searchFilter.location) && (
                  <div className="mb-8 p-4 bg-[#d4af37]/5 rounded-xl border border-[#d4af37]/20">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-bold text-[#ffd700] uppercase tracking-wider">Active Search</span>
                      <button onClick={clearAllFilters} className="text-xs text-[#d4af37] hover:underline font-medium">Reset</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {searchFilter.title && (
                        <span className="flex items-center gap-1 bg-[#1c1c22] px-2 py-1 rounded-md text-xs font-medium text-[#ffd700] border border-[#d4af37]/20">
                          "{searchFilter.title}"
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Technical Skills Search */}
                <div className="mb-8">
                  <h4 className="font-bold text-sm text-white uppercase tracking-widest mb-3">Required Stack</h4>
                  <div className="relative">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                    <input
                      type="text"
                      placeholder="e.g. React, Node, Python..."
                      value={skillsFilter}
                      onChange={(e) => setSkillsFilter(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-[#0a0a0c] border border-white/10 text-white rounded-xl outline-none focus:ring-1 focus:ring-[#d4af37]/30 text-xs font-medium"
                    />
                  </div>
                </div>

                {/* Salary Range Slider */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold text-sm text-white uppercase tracking-widest">Min Compensation</h4>
                    <span className="text-xs font-black text-[#ffd700]">₹{(minSalary / 100000).toFixed(0)}L+</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5000000"
                    step="100000"
                    value={minSalary}
                    onChange={(e) => setMinSalary(parseInt(e.target.value))}
                    className="w-full accent-[#d4af37] bg-white/10 h-1 rounded-lg cursor-pointer appearance-none"
                  />
                  <div className="flex justify-between text-[9px] font-bold text-gray-500 mt-1 uppercase tracking-widest">
                    <span>₹0L</span>
                    <span>₹25L</span>
                    <span>₹50L</span>
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-8">
                  <h4 className="font-bold text-sm text-white uppercase tracking-widest mb-4">Job Function</h4>
                  <div className="space-y-3">
                    {JobCategories.map((category, index) => (
                      <label key={index} className="flex items-center group cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-white/10 bg-[#0a0a0c] text-[#d4af37] focus:ring-[#d4af37]"
                          onChange={() => handleCategoryChange(category)}
                          checked={selectedCategory.includes(category)}
                        />
                        <span className="ml-3 text-sm text-gray-400 group-hover:text-[#ffd700] transition-colors">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Locations */}
                <div className="mb-2">
                  <h4 className="font-bold text-sm text-white uppercase tracking-widest mb-4">Preferred Location</h4>
                  <div className="space-y-3">
                    {JobLocations.slice(0, showAllLocations ? JobLocations.length : 5).map((location, index) => (
                      <label key={index} className="flex items-center group cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-white/10 bg-[#0a0a0c] text-[#d4af37] focus:ring-[#d4af37]"
                          onChange={() => handleLocationChange(location)}
                          checked={selectedLocation.includes(location)}
                        />
                        <span className="ml-3 text-sm text-gray-400 group-hover:text-[#ffd700] transition-colors">
                          {location}
                        </span>
                      </label>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowAllLocations(!showAllLocations)}
                    className="mt-4 text-xs font-bold text-[#d4af37] hover:text-[#ffd700] uppercase tracking-tighter"
                  >
                    {showAllLocations ? '- Show Less' : `+ View All (${JobLocations.length})`}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* JOB LISTING SECTION */}
      <section className="w-full lg:w-3/4">
        <div className="mb-8" id="job-list-top">
          <h2 className="text-3xl font-extrabold text-white mb-2">
            Featured Tech Opportunities
          </h2>
          <p className="text-gray-400 font-medium">
            Discover your next career milestone on <span className="text-[#d4af37]">LEO Careers</span>.
          </p>
        </div>

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div className="text-sm text-gray-400 bg-[#0e0e13] px-4 py-2 rounded-lg border border-white/5 shadow-sm">
            Showing <span className="font-bold text-white">{filterJobs.length}</span> verified positions
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sort By</span>
            <select className="bg-[#0e0e13] border border-white/10 text-white text-sm rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-[#d4af37]/20">
              <option>Newest First</option>
              <option>Highest Compensation</option>
              <option>Relevance</option>
            </select>
          </div>
        </div>

        {/* Job Grid */}
        <div className="min-h-[500px]">
          {filterJobs.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 bg-[#0e0e13] rounded-3xl border border-dashed border-white/10"
            >
              <div className="w-20 h-20 bg-[#1c1c22] rounded-full flex items-center justify-center mb-4">
                <FiInbox className="text-3xl text-gray-600" />
              </div>
              <h4 className="text-xl font-bold text-white">No matching roles found</h4>
              <p className="text-gray-400 mt-1 mb-6 text-center max-w-xs">
                We couldn't find any jobs matching your current filters. Try expanding your search.
              </p>
              <button 
                onClick={clearAllFilters}
                className="px-6 py-2 bg-[#d4af37] text-black rounded-full font-bold text-sm hover:bg-[#ffd700] transition-colors"
              >
                Reset All Preferences
              </button>
            </motion.div>
          ) : (
            <motion.div 
              className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6 transition-opacity duration-300 ${fade ? 'opacity-100' : 'opacity-0'}`}
            >
              <AnimatePresence mode="popLayout">
                {filterJobs
                  .slice((currentPage - 1) * 6, currentPage * 6)
                  .map((job) => (
                    <JobCard key={job._id || job.id} job={job} />
                  ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        {/* Professional Pagination */}
        {filterJobs.length > 6 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2.5 rounded-xl border border-white/10 hover:bg-white/5 text-white disabled:opacity-30 transition-all"
            >
              <FiChevronLeft />
            </button>
            
            {[...Array(Math.ceil(filterJobs.length / 6))].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${
                  currentPage === index + 1
                    ? "bg-[#d4af37] text-black shadow-lg shadow-yellow-500/10"
                    : "bg-[#0e0e13] text-gray-400 border border-white/5 hover:border-[#d4af37]"
                }`}
              >
                {index + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filterJobs.length / 6)))}
              disabled={currentPage === Math.ceil(filterJobs.length / 6)}
              className="p-2.5 rounded-xl border border-white/10 hover:bg-white/5 text-white disabled:opacity-30 transition-all"
            >
              <FiChevronRight />
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default JobListing;