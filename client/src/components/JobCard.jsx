import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiBookmark, FiMapPin, FiBriefcase, FiDollarSign, FiClock, FiZap } from "react-icons/fi";
import { AppContext } from "../context/AppContext";

const JobCard = ({ job }) => {
  const navigate = useNavigate();
  const { savedJobs, saveJob, removeSavedJob } = useContext(AppContext);
  const isSaved = savedJobs.some(sj => sj.jobId?._id === job._id || sj.jobId === job._id);
  const [isExpanded, setIsExpanded] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - (box.width / 2);
    const y = e.clientY - box.top - (box.height / 2);
    const rotX = -(y / (box.height / 2)) * 10;
    const rotY = (x / (box.width / 2)) * 10;
    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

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
      className="perspective-1000"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: "preserve-3d",
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: "transform 0.1s ease-out"
        }}
        className="relative group p-[1px] rounded-2xl bg-gradient-to-br from-slate-200 to-transparent hover:from-[#0a66c2] hover:to-[#007bbf] transition-all duration-500 shadow-sm hover:shadow-blue-500/10 cursor-pointer"
      >
        <div className="bg-white border border-slate-200/80 rounded-[15px] overflow-hidden h-full">
          {/* Status Badge */}
          {getTimePassed(job.postedAt) === "Active Now" && (
            <span className="absolute top-4 right-4 bg-[#0a66c2] text-white text-[10px] px-2.5 py-1 rounded-full font-bold shadow-lg z-10 flex items-center gap-1">
              <FiZap className="animate-pulse" /> NEW ROLE
            </span>
          )}

          {/* Header Section */}
          <div className="p-6 pb-3 flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl border border-slate-100 overflow-hidden bg-slate-50 flex items-center justify-center shadow-inner group-hover:border-[#0a66c2]/35 transition-colors">
                {job.companyId?.image ? (
                  <img
                    src={job.companyId.image}
                    alt={job.companyId.name}
                    className="w-full h-full object-contain p-2"
                  />
                ) : (
                  <span className="text-[#0a66c2] font-bold text-xl">L</span>
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-[#0a66c2] transition-colors line-clamp-1">
                  {job.title || "Software Engineer"}
                </h3>
                <p className="text-sm font-medium text-slate-500">
                  {job.companyId?.name || "Premium Partner"}
                </p>
              </div>
            </div>
            <button
              onClick={async (e) => {
                e.stopPropagation();
                if (isSaved) {
                  await removeSavedJob(job._id);
                } else {
                  await saveJob(job._id);
                }
              }}
              className={`p-2.5 rounded-xl transition-all ${
                isSaved 
                ? "bg-[#0a66c2]/10 text-[#0a66c2] shadow-sm" 
                : "text-slate-400 hover:bg-slate-50 hover:text-[#0a66c2]"
              }`}
            >
              <FiBookmark fill={isSaved ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Metadata Tags */}
          <div className="px-6 pb-4 flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 border border-slate-200/60 text-xs font-semibold text-slate-500">
              <FiMapPin className="text-[#0a66c2]" /> {job.location || "Remote / India"}
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 border border-slate-200/60 text-xs font-semibold text-slate-500">
              <FiBriefcase className="text-amber-600" /> {job.level || "Professional"}
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0a66c2]/8 border border-[#0a66c2]/15 text-xs font-bold text-[#0a66c2]">
              <FiDollarSign className="text-[#0a66c2]" /> {formatSalary(job.salary)}
            </div>
          </div>

          {/* Description Snippet */}
          <div className="px-6 pb-4">
            <p
              className={`text-sm text-slate-600 leading-relaxed transition-all ${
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
                    className="px-2.5 py-1 text-[11px] rounded-md bg-slate-50 text-slate-500 border border-slate-200/60 font-bold uppercase tracking-wider"
                  >
                    {skill}
                  </span>
                ))}
                {job.skills.length > 3 && (
                  <span className="text-[11px] px-2.5 py-1 text-slate-400 font-medium">
                    +{job.skills.length - 3} others
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center group-hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 uppercase tracking-widest">
              <FiClock /> {getTimePassed(job.postedAt)}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  navigate(`/apply-job/${job._id}`);
                  window.scrollTo(0, 0);
                }}
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-[#0a66c2] transition-colors"
              >
                View Details
              </button>
              <button
                onClick={() => {
                  navigate(`/apply-job/${job._id}`);
                  window.scrollTo(0, 0);
                }}
                className="px-5 py-2 text-xs font-bold text-white bg-[#0a66c2] hover:bg-[#004182] rounded-lg transition-all shadow-md shadow-blue-500/10 active:scale-95"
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