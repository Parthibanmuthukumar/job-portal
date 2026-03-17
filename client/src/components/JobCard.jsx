import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiBookmark, FiMapPin, FiBriefcase, FiDollarSign, FiClock, FiZap } from "react-icons/fi";

const JobCard = ({ job }) => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const stripHtmlTags = (html) => {
    return html ? html.replace(/<[^>]*>?/gm, '') : 'Detailed description is available upon viewing the full listing.';
  };

  const getTimePassed = (date) => {
    if (!date) return "Posted recently";
    const diff = Date.now() - new Date(date);
    const mins = Math.floor(diff / 60000);
    const hrs = Math.floor(mins / 60);
    const days = Math.floor(hrs / 24);
    if (days > 0) return `${days}d ago`;
    if (hrs > 0) return `${hrs}h ago`;
    if (mins > 0) return `${mins}m ago`;
    return "Active Now";
  };

  const formatSalary = (salary) => {
    if (!salary) return "Market Standard";
    if (typeof salary === "string") return salary;
    if (salary.min && salary.max) return `₹${salary.min} - ₹${salary.max}`;
    return `₹${salary.amount}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <motion.div
        whileHover={{ y: -5 }}
        className="relative group p-[1px] rounded-2xl bg-gradient-to-br from-gray-200 to-transparent hover:from-blue-400 hover:to-cyan-400 transition-all duration-500 shadow-lg hover:shadow-blue-500/10"
      >
        <div className="bg-white rounded-[15px] overflow-hidden h-full">
          {/* Status Badge */}
          {getTimePassed(job.postedAt) === "Active Now" && (
            <span className="absolute top-4 right-4 bg-blue-600 text-white text-[10px] px-2.5 py-1 rounded-full font-bold shadow-lg z-10 flex items-center gap-1">
              <FiZap className="animate-pulse" /> NEW ROLE
            </span>
          )}

          {/* Header Section */}
          <div className="p-6 pb-3 flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl border border-gray-100 overflow-hidden bg-gray-50 flex items-center justify-center shadow-inner group-hover:border-blue-100 transition-colors">
                {job.companyId?.image ? (
                  <img
                    src={job.companyId.image}
                    alt={job.companyId.name}
                    className="w-full h-full object-contain p-2"
                  />
                ) : (
                  <span className="text-blue-600 font-bold text-xl">T</span>
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                  {job.title || "Software Engineer"}
                </h3>
                <p className="text-sm font-medium text-gray-500">
                  {job.companyId?.name || "Premium Tech Partner"}
                </p>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsSaved(!isSaved);
              }}
              className={`p-2.5 rounded-xl transition-all ${
                isSaved 
                ? "bg-blue-50 text-blue-600 shadow-sm" 
                : "text-gray-400 hover:bg-gray-100 hover:text-blue-500"
              }`}
            >
              <FiBookmark fill={isSaved ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Metadata Tags */}
          <div className="px-6 pb-4 flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gray-50 border border-gray-100 text-xs font-semibold text-gray-600">
              <FiMapPin className="text-blue-500" /> {job.location || "Remote / India"}
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gray-50 border border-gray-100 text-xs font-semibold text-gray-600">
              <FiBriefcase className="text-purple-500" /> {job.level || "Professional"}
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50/50 border border-blue-100 text-xs font-bold text-blue-700">
              <FiDollarSign className="text-blue-600" /> {formatSalary(job.salary)}
            </div>
          </div>

          {/* Description Snippet */}
          <div className="px-6 pb-4">
            <p
              className={`text-sm text-gray-600 leading-relaxed transition-all ${
                isExpanded ? "" : "line-clamp-2"
              }`}
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {stripHtmlTags(job.description)}
            </p>
          </div>

          {/* Top Skills Required */}
          {job.skills?.length > 0 && (
            <div className="px-6 pb-6">
              <div className="flex flex-wrap gap-1.5">
                {job.skills.slice(0, 3).map((skill, index) => (
                  <span
                    key={index}
                    className="px-2.5 py-1 text-[11px] rounded-md bg-slate-100 text-slate-700 font-bold uppercase tracking-wider"
                  >
                    {skill}
                  </span>
                ))}
                {job.skills.length > 3 && (
                  <span className="text-[11px] px-2.5 py-1 text-gray-400 font-medium">
                    +{job.skills.length - 3} others
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center group-hover:bg-white transition-colors">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400 uppercase tracking-widest">
              <FiClock /> {getTimePassed(job.postedAt)}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  navigate(`/apply-job/${job._id}`);
                  window.scrollTo(0, 0);
                }}
                className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-blue-600 transition-colors"
              >
                View Details
              </button>
              <button
                onClick={() => {
                  navigate(`/apply-job/${job._id}`);
                  window.scrollTo(0, 0);
                }}
                className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all shadow-md shadow-blue-200 hover:shadow-blue-300 active:scale-95"
              >
                Quick Apply
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

JobCard.defaultProps = {
  job: {
    title: "",
    companyId: { name: "", image: "" },
    location: "",
    level: "",
    salary: null,
    type: "",
    description: "",
    skills: [],
    postedAt: null,
    _id: "",
  },
};

export default JobCard;