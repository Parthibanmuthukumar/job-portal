import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import JobListing from '../components/JobListing'
import AppDownload from '../components/AppDownload'
import Footer from '../components/Footer'
import Calltoaction from '../components/Calltoaction'

const Home = () => {
  
  // Set the dynamic page title for TechRozgaar
  useEffect(() => {
    document.title = "TechRozgaar | Home - Find Your Dream Tech Job";
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.6 }}
      className="bg-white overflow-x-hidden"
    >
      <Navbar />
      
      {/* Hero Section: The main search and branding */}
      <Hero />
      
      {/* Subtle Horizontal Divider */}
      <div className="max-w-7xl mx-auto px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-gray-100 to-transparent"></div>
      </div>

      {/* Main Job Search and Filters */}
      <JobListing /> 

      {/* Feature Showcase: AI Matching and Salary Insights */}
      <AppDownload />

      {/* Final Call to Action before the footer */}
      <Calltoaction />

      <Footer />
    </motion.div>
  )
}

export default Home