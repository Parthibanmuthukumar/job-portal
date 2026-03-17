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
          
          return matchesCategory && matchesLocation && matchesTitle && matchesSearchLoc;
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
  }, [jobs, selectedCategory, selectedLocation, searchFilter]);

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
    });
  };

  return (
    <div className="container mx-auto flex flex-col lg:flex-row gap-8 py-12 px-4 lg:px-8 bg-[#fcfcfd]">
      
      {/* FILTER SIDEBAR */}
      <motion.div 
        className="w-full lg:w-1/4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
          <div className="flex items-center justify-between mb-6 lg:mb-8">
            <h3 className="font-bold text-xl text-gray-900 flex items-center gap-2">
              <FiFilter className="text-blue-600" /> Filters
            </h3>
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="lg:hidden p-2 bg-gray-50 rounded-lg text-gray-600"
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
                  <div className="mb-8 p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">Active Search</span>
                      <button onClick={clearAllFilters} className="text-xs text-blue-600 hover:underline font-medium">Reset</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {searchFilter.title && (
                        <span className="flex items-center gap-1 bg-white px-2 py-1 rounded-md text-xs font-medium text-blue-700 border border-blue-100">
                          "{searchFilter.title}"
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Categories */}
                <div className="mb-8">
                  <h4 className="font-bold text-sm text-gray-900 uppercase tracking-widest mb-4">Job Function</h4>
                  <div className="space-y-3">
                    {JobCategories.map((category, index) => (
                      <label key={index} className="flex items-center group cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          onChange={() => handleCategoryChange(category)}
                          checked={selectedCategory.includes(category)}
                        />
                        <span className="ml-3 text-sm text-gray-600 group-hover:text-blue-600 transition-colors">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Locations */}
                <div className="mb-2">
                  <h4 className="font-bold text-sm text-gray-900 uppercase tracking-widest mb-4">Preferred Location</h4>
                  <div className="space-y-3">
                    {JobLocations.slice(0, showAllLocations ? JobLocations.length : 5).map((location, index) => (
                      <label key={index} className="flex items-center group cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          onChange={() => handleLocationChange(location)}
                          checked={selectedLocation.includes(location)}
                        />
                        <span className="ml-3 text-sm text-gray-600 group-hover:text-blue-600 transition-colors">
                          {location}
                        </span>
                      </label>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowAllLocations(!showAllLocations)}
                    className="mt-4 text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-tighter"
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
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            Featured Tech Opportunities
          </h2>
          <p className="text-gray-500 font-medium">
            Discover your next career milestone on <span className="text-blue-600">TechRozgaar</span>.
          </p>
        </div>

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-lg border border-gray-100 shadow-sm">
            Showing <span className="font-bold text-gray-900">{filterJobs.length}</span> verified positions
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sort By</span>
            <select className="bg-white border border-gray-200 text-sm rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/20">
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
              className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-gray-200"
            >
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <FiInbox className="text-3xl text-gray-300" />
              </div>
              <h4 className="text-xl font-bold text-gray-800">No matching roles found</h4>
              <p className="text-gray-500 mt-1 mb-6 text-center max-w-xs">
                We couldn't find any jobs matching your current filters. Try expanding your search.
              </p>
              <button 
                onClick={clearAllFilters}
                className="px-6 py-2 bg-gray-900 text-white rounded-full font-bold text-sm hover:bg-blue-600 transition-colors"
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
              className="p-2.5 rounded-xl border border-gray-200 hover:bg-white disabled:opacity-30 transition-all"
            >
              <FiChevronLeft />
            </button>
            
            {[...Array(Math.ceil(filterJobs.length / 6))].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${
                  currentPage === index + 1
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "bg-white text-gray-500 border border-gray-100 hover:border-blue-400"
                }`}
              >
                {index + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(filterJobs.length / 6)))}
              disabled={currentPage === Math.ceil(filterJobs.length / 6)}
              className="p-2.5 rounded-xl border border-gray-200 hover:bg-white disabled:opacity-30 transition-all"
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