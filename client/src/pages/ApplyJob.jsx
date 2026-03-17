import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Loading from "../components/Loading";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";
import kConvert from "k-convert";
import moment from "moment";
import JobCard from "../components/JobCard";
import Footer from "../components/Footer";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "@clerk/clerk-react";
import Calltoaction from "../components/Calltoaction";
import { motion } from "framer-motion";
import { FiMapPin, FiBriefcase, FiDollarSign, FiClock, FiCheckCircle, FiExternalLink, FiZap, FiShield } from "react-icons/fi";

const ApplyJob = () => {
  const { id } = useParams();
  const { getToken } = useAuth();
  const [jobData, setJobData] = useState(null);
  const [isAlreadyApplied, setAlreadyApplied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [similarJobs, setSimilarJobs] = useState([]);

  const {
    jobs = [],
    backendUrl,
    userData,
    userApplications = [],
    fetchUserApplications,
  } = useContext(AppContext);

  const fetchJob = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/jobs/${id}`);
      if (data.success) {
        setJobData(data.job);
        findSimilarJobs(data.job);
        setIsLoading(false);
      } else {
        setIsLoading(false);
        toast.error(data.message);
      }
    } catch (error) {
      setIsLoading(false);
      toast.error("Failed to fetch job details.");
    }
  };

  const findSimilarJobs = (currentJob) => {
    const similar = jobs.filter(job => 
      job._id !== currentJob._id && 
      (job.category === currentJob.category)
    ).slice(0, 3);
    setSimilarJobs(similar);
  };

  const applyHandler = async () => {
    try {
      if (!userData) return toast.error("Please login to apply.");
      if (!userData.resume) return toast.error("Please upload your technical resume first.");

      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/users/apply`,
        { jobId: jobData?._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Application transmitted to TechRozgaar partners!");
        fetchUserApplications();
        setAlreadyApplied(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Error processing application.");
    }
  };

  const checkAlreadyApplied = () => {
    if (jobData && userApplications?.length > 0) {
      const hasApplied = userApplications.some(item => item.jobId?._id === jobData._id);
      setAlreadyApplied(hasApplied);
    }
  };

  useEffect(() => { if (id) fetchJob(); }, [id, backendUrl]);
  useEffect(() => { checkAlreadyApplied(); }, [jobData, userApplications]);

  if (isLoading || !jobData) return <Loading />;

  return (
    <div className="bg-white">
      <Navbar />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        
        {/* Premium Header Section */}
        <div className="relative bg-gradient-to-br from-[#001f3f] via-[#0056b3] to-indigo-900 py-16 px-4 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div className="flex flex-col md:flex-row items-start gap-8">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-4 rounded-3xl shadow-2xl border-4 border-white/10"
                >
                  <img
                    className="h-24 w-24 object-contain"
                    src={jobData?.companyId?.image || assets.placeholder}
                    alt="Partner Logo"
                  />
                </motion.div>
                
                <div className="text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-400/20 rounded-full text-cyan-300 text-[10px] font-black uppercase tracking-[0.2em] mb-3">
                    <FiShield /> TechRozgaar Verified Role
                  </div>
                  <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none">
                    {jobData?.title}
                  </h1>
                  <p className="text-xl text-blue-100 font-bold mt-2 opacity-90">{jobData?.companyId?.name}</p>
                  
                  <div className="flex flex-wrap gap-y-4 gap-x-6 mt-8">
                    <div className="flex items-center text-blue-50 text-sm font-medium"><FiMapPin className="mr-2 text-cyan-400" /> {jobData?.location}</div>
                    <div className="flex items-center text-blue-50 text-sm font-medium"><FiBriefcase className="mr-2 text-cyan-400" /> {jobData?.level}</div>
                    <div className="flex items-center text-blue-50 text-sm font-bold bg-white/10 px-3 py-1 rounded-lg"><FiDollarSign className="mr-1 text-yellow-400" /> {jobData?.salary ? kConvert.convertTo(jobData.salary) : "Industry Standard"}</div>
                    <div className="flex items-center text-blue-200 text-sm font-medium"><FiClock className="mr-2" /> Posted {moment(jobData?.date).fromNow()}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center lg:items-end gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={applyHandler}
                  disabled={isAlreadyApplied}
                  className={`px-12 py-4 rounded-2xl font-black text-lg shadow-2xl transition-all tracking-tight ${
                    isAlreadyApplied
                      ? "bg-emerald-500 text-white flex items-center gap-2"
                      : "bg-white text-[#0056b3] hover:bg-blue-50"
                  }`}
                >
                  {isAlreadyApplied ? <><FiCheckCircle /> Application Sent</> : "Quick Apply Now"}
                </motion.button>
                {!isAlreadyApplied && (
                  <p className="text-blue-200 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <FiZap className="text-yellow-400 fill-yellow-400" /> {userData?.resume ? "Profile Ready" : "Resume Required"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Primary Details */}
            <div className="lg:w-2/3 space-y-12">
              <section>
                <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-2 h-8 bg-[#0056b3] rounded-full"></div> Role Overview
                </h2>
                <div 
                  className="prose prose-lg max-w-none text-gray-600 leading-relaxed font-medium"
                  dangerouslySetInnerHTML={{ __html: jobData?.description || "" }}
                ></div>
              </section>

              {/* Dynamic Sections (Requirements/Benefits) */}
              {['requirements', 'benefits'].map((section) => (
                jobData[section] && (
                  <section key={section} className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100">
                    <h2 className="text-2xl font-black text-gray-900 mb-6 capitalize">{section}</h2>
                    <div 
                      className="prose max-w-none text-gray-600 font-medium"
                      dangerouslySetInnerHTML={{ __html: jobData[section] }}
                    ></div>
                  </section>
                )
              ))}
            </div>

            {/* Sidebar Intel */}
            <div className="lg:w-1/3 space-y-8">
              
              {/* Employer Brand */}
              <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 p-8">
                <h3 className="text-lg font-black text-gray-900 mb-4">About the Partner</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-medium mb-6">
                  {jobData?.companyId?.description || "An industry pioneer committed to driving digital transformation and technical excellence."}
                </p>
                <a 
                  href={`/company/${jobData?.companyId?._id}`}
                  className="inline-flex items-center text-sm font-bold text-[#0056b3] hover:underline gap-2"
                >
                  Explore Company Profile <FiExternalLink />
                </a>
              </div>

              {/* Similar Roles */}
              <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 p-8">
                <h3 className="text-lg font-black text-gray-900 mb-6">Trending in {jobData?.category}</h3>
                <div className="space-y-4">
                  {similarJobs.length > 0 ? (
                    similarJobs.map((job) => <JobCard key={job._id} job={job} />)
                  ) : (
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">No similar roles found</p>
                  )}
                </div>
              </div>

              {/* Security Banner */}
              <div className="bg-[#0056b3] rounded-3xl p-8 text-white relative overflow-hidden group">
                <FiZap className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 group-hover:rotate-12 transition-transform duration-700" />
                <h4 className="text-xl font-black mb-2">TechRozgaar Assurance</h4>
                <p className="text-sm text-blue-100 font-medium mb-6">
                  Verified roles. Direct employer links. Zero spam.
                </p>
                <button
                  onClick={applyHandler}
                  className="w-full py-4 bg-white text-[#0056b3] font-black rounded-2xl shadow-lg transition-transform active:scale-95"
                >
                  {isAlreadyApplied ? "Application Confirmed" : "Submit Application"}
                </button>
              </div>
            </div>
          </div>
        </div>

        <Calltoaction />
        <Footer />
      </motion.div>
    </div>
  );
};

export default ApplyJob;