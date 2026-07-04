import React, { useContext, useEffect } from "react";
import { useUser, RedirectToSignIn } from "@clerk/clerk-react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import JobListing from "../components/JobListing";
import Footer from "../components/Footer";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";

const Jobs = () => {
  const { user, isLoaded } = useUser();
  const [searchParams] = useSearchParams();
  const { setSearchFilter, setIsSearched } = useContext(AppContext);

  // Set the dynamic page title and read search parameters
  useEffect(() => {
    document.title = "LEO Careers | Find Premium Jobs";
    window.scrollTo(0, 0);

    const title = searchParams.get("title") || "";
    const location = searchParams.get("location") || "";
    
    if (title || location) {
      setSearchFilter({ title, location });
      setIsSearched(true);
    }
  }, [searchParams, setSearchFilter, setIsSearched]);

  // Wait until user loaded state is resolved
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0a0a0c] text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-t-[#d4af37] border-white/10 animate-spin"></div>
          <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Loading LEO Careers...</p>
        </div>
      </div>
    );
  }

  // If not signed in, redirect to the Clerk Sign In modal
  if (!user) {
    return <RedirectToSignIn />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.6 }}
      className="bg-[#0a0a0c] text-white overflow-x-hidden min-h-screen"
    >
      <Navbar />

      {/* Hero-like Title Spacer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#ffd700] text-xs font-bold uppercase tracking-widest mb-4">
          Verified Positions
        </div>
        <h1 className="text-3xl md:text-4xl font-light text-white uppercase tracking-wider font-primary">
          Explore <span className="text-[#d4af37] font-bold">Featured Opportunities</span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm max-w-xl">
          Apply to verified technical and executive positions matching your filters.
        </p>
      </div>

      {/* Main Job Search and Filters */}
      <JobListing /> 

      <Footer />
    </motion.div>
  );
};

export default Jobs;
