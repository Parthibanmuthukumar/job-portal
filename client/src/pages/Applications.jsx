import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";
import moment from "moment";
import Footer from "../components/Footer";
import { AppContext } from "../context/AppContext";
import { useAuth, useUser, useClerk } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Edit, Download, Briefcase, CheckCircle, XCircle, AlertCircle, BarChart3, Eye, MapPin, Calendar, ArrowRight, Search, Bookmark, X } from "lucide-react";
import kConvert from "k-convert";

const Applications = () => {
  const { user } = useUser();
  const { getToken } = useAuth();
  const { openSignIn } = useClerk();
  const navigate = useNavigate();

  const [isEdit, setIsEdit] = useState(false);
  const [resume, setResume] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [activeTab, setActiveTab] = useState("applications");

  const context = useContext(AppContext);
  const { backendUrl, userData, userApplications, fetchUserData, savedJobs = [], removeSavedJob } = context;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  const updateResume = async () => {
    try {
      if (!resume) {
        toast.error("Please select a valid PDF file.");
        return;
      }
      const formData = new FormData();
      formData.append("resume", resume);
      const token = await getToken();

      const response = await fetch(`${backendUrl}/api/users/update-resume`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });
      const data = await response.json();

      if (data.success) {
        toast.success("Profile updated successfully!");
        await fetchUserData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Network error. Try again.");
    }
    setIsEdit(false);
    setResume(null);
  };

  const getStatusConfig = (status) => {
    const s = status?.toLowerCase();
    switch(s) {
      case "accepted":
        return { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20", icon: CheckCircle };
      case "rejected":
        return { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20", icon: XCircle };
      default:
        return { bg: "bg-yellow-500/10", text: "text-yellow-400", border: "border-yellow-500/20", icon: AlertCircle };
    }
  };

  const stats = {
    total: userApplications?.length || 0,
    accepted: userApplications?.filter(app => app.status?.toLowerCase() === 'accepted').length || 0,
    pending: userApplications?.filter(app => !app.status || app.status?.toLowerCase() === 'pending').length || 0
  };

  const filteredApps = userApplications?.filter(app => 
    selectedStatus === 'all' || 
    (app.status?.toLowerCase() === selectedStatus.toLowerCase()) || 
    (selectedStatus === 'pending' && (!app.status || app.status === 'Pending'))
  ) || [];

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col justify-between selection:bg-[#d4af37]/30 selection:text-[#d4af37]">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center py-24 px-4 relative">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none"></div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-md w-full bg-[#0e0e13] border border-white/5 p-10 rounded-3xl text-center shadow-2xl relative z-10"
          >
            <div className="w-16 h-16 bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#ffd700]">
              <Briefcase size={28} />
            </div>
            <h2 className="text-2xl font-bold text-white uppercase tracking-wide">LEO <span className="text-[#d4af37]">Pipeline</span></h2>
            <p className="text-slate-400 text-sm mt-3 mb-8">
              Sign in to manage your technical profile, track your ongoing job applications, and sync your developer resume.
            </p>
            <button 
              onClick={() => openSignIn()}
              className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#ffd700] hover:from-[#ffd700] hover:to-[#ffd700] text-black font-black uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-yellow-500/10 active:scale-[0.98]"
            >
              Sign In to Account
            </button>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] relative overflow-hidden text-slate-200">
      <Navbar />
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={cardVariants} className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#ffd700] text-xs font-bold uppercase tracking-widest mb-4">
            <BarChart3 size={14} /> Candidate Dashboard
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-white tracking-wide uppercase font-primary">
            Your LEO <span className="text-[#d4af37] font-bold">Careers</span> Pipeline
          </h1>
          <p className="text-slate-400 mt-3 text-lg">Manage your technical career trajectory in real-time.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Active Applications", value: stats.total, color: "from-[#d4af37] to-[#ffd700]", icon: Briefcase, textDark: true },
            { label: "Shortlisted", value: stats.accepted, color: "from-emerald-600 to-emerald-700", icon: CheckCircle, textDark: false },
            { label: "In Review", value: stats.pending, color: "from-gray-700 to-gray-800", icon: AlertCircle, textDark: false }
          ].map((item, idx) => (
            <motion.div key={idx} variants={cardVariants} className="bg-[#0e0e13] border border-white/5 p-6 rounded-2xl flex items-center justify-between group hover:border-[#d4af37]/30 transition-all">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{item.label}</p>
                <h4 className="text-3xl font-black text-white mt-1">{item.value}</h4>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                <item.icon className={item.textDark ? "text-black" : "text-white"} size={20} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Resume Management */}
        <motion.div variants={cardVariants} className="bg-[#0e0e13] border border-white/5 rounded-3xl p-8 mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-[#d4af37] rounded-2xl flex items-center justify-center shadow-xl shadow-yellow-500/5">
                <FileText className="text-black" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Verified Tech Resume</h3>
                <p className="text-sm text-slate-400">Keep your latest technical stack updated for recruiters.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {!userData ? (
                <div className="text-xs text-gray-500 font-bold uppercase tracking-widest animate-pulse">Syncing...</div>
              ) : (
                <AnimatePresence mode="wait">
                  {isEdit || !userData.resume ? (
                    <motion.div key="edit" className="flex items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <label className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-xl cursor-pointer transition-all border border-slate-600">
                        <Download size={14} />
                        <span className="text-xs font-bold">{resume ? resume.name.slice(0,12) : "Select PDF"}</span>
                        <input type="file" hidden accept="application/pdf" onChange={(e) => setResume(e.target.files[0])} />
                      </label>
                      <button onClick={updateResume} className="px-5 py-2 bg-[#d4af37] hover:bg-[#ffd700] text-black rounded-xl font-bold text-xs transition-all">Upload</button>
                    </motion.div>
                  ) : (
                    <motion.div key="view" className="flex items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <a href={userData?.resume} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2 bg-emerald-600/20 text-emerald-400 border border-emerald-500/20 rounded-xl font-bold text-xs hover:bg-emerald-600 hover:text-white transition-all">
                        <Eye size={14} /> View Resume
                      </a>
                      <button onClick={() => setIsEdit(true)} className="p-2 bg-slate-700 text-slate-300 rounded-xl hover:text-white transition-all"><Edit size={16} /></button>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          </div>
        </motion.div>

        {/* Tab Selection */}
        <div className="flex gap-4 mb-8 border-b border-white/5 pb-4">
          <button
            onClick={() => setActiveTab("applications")}
            className={`pb-2 text-sm font-black uppercase tracking-widest transition-all border-b-2 ${
              activeTab === "applications"
                ? "border-[#d4af37] text-[#ffd700]"
                : "border-transparent text-gray-500 hover:text-white"
            }`}
          >
            My Applications
          </button>
          <button
            onClick={() => setActiveTab("bookmarks")}
            className={`pb-2 text-sm font-black uppercase tracking-widest transition-all border-b-2 ${
              activeTab === "bookmarks"
                ? "border-[#d4af37] text-[#ffd700]"
                : "border-transparent text-gray-500 hover:text-white"
            }`}
          >
            Bookmarked Roles ({savedJobs.length})
          </button>
        </div>

        {activeTab === "bookmarks" ? (
          <motion.div 
            key="bookmarks" 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="bg-[#0e0e13] border border-white/5 rounded-3xl overflow-hidden p-8"
          >
            <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-6">
              <Bookmark className="text-[#d4af37]" size={20} /> Career Watchlist
            </h3>

            {savedJobs.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-[#0a0a0c] rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                  <Bookmark className="text-slate-600" size={24} />
                </div>
                <h4 className="text-white font-bold">No Bookmarked Roles</h4>
                <p className="text-slate-500 text-sm mt-1 max-w-xs">Browse our active tech opportunities and bookmark jobs you'd like to save.</p>
                <button onClick={() => navigate('/jobs')} className="mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#d4af37] hover:text-[#ffd700]">
                  Browse Tech Roles <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedJobs.map((item) => {
                  const job = item.jobId;
                  if (!job) return null;
                  return (
                    <div key={item._id} className="bg-[#0a0a0c] p-6 rounded-2xl border border-white/5 hover:border-[#d4af37]/35 transition-all flex flex-col justify-between group">
                      <div>
                        <div className="flex justify-between items-start mb-4 gap-4">
                          <h4 className="font-bold text-lg text-white group-hover:text-[#ffd700] transition-colors">{job.title}</h4>
                          <button
                            onClick={() => removeSavedJob(job._id)}
                            className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-black rounded-xl transition-all"
                            title="Remove Bookmark"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">{job.companyId?.name || "LEO Partner"}</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          <span className="px-2.5 py-1 text-[10px] bg-white/5 text-gray-400 rounded-md font-bold uppercase tracking-wider">{job.location}</span>
                          <span className="px-2.5 py-1 text-[10px] bg-[#d4af37]/5 text-[#ffd700] border border-[#d4af37]/25 rounded-md font-bold uppercase tracking-wider">{job.level}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center border-t border-white/5 pt-4 mt-auto">
                        <span className="text-xs font-bold text-[#ffd700]">
                          {job.salary ? `₹${kConvert.convertTo(job.salary)}` : "Industry Standard"}
                        </span>
                        <button
                          onClick={() => {
                            navigate(`/apply-job/${job._id}`);
                            window.scrollTo(0, 0);
                          }}
                          className="px-4 py-2 bg-[#d4af37] hover:bg-[#ffd700] text-black text-xs font-black uppercase tracking-widest rounded-xl transition-all"
                        >
                          View Vacancy
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div variants={cardVariants} className="bg-[#0e0e13] border border-white/5 rounded-3xl overflow-hidden">
          <div className="p-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <Briefcase className="text-[#d4af37]" size={20} /> Application History
            </h3>
            <div className="flex bg-[#0a0a0c] p-1 rounded-xl border border-white/5">
              {['all', 'accepted', 'pending', 'rejected'].map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-tighter transition-all ${
                    selectedStatus === status ? "bg-[#d4af37] text-black" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 bg-[#0a0a0c]">
                  <th className="px-8 py-4">Company & Position</th>
                  <th className="px-8 py-4">Location</th>
                  <th className="px-8 py-4">Applied Date</th>
                  <th className="px-8 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredApps.length > 0 ? (
                  filteredApps.map((job, idx) => {
                    const config = getStatusConfig(job.status);
                    const StatusIcon = config.icon;
                    return (
                      <tr key={idx} className="group hover:bg-white/[0.02] transition-colors">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-[#1c1c22] p-1.5 flex items-center justify-center border border-white/5">
                              <img src={job.companyId?.image || assets.company_icon} alt="" className="max-h-full max-w-full object-contain" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white group-hover:text-[#ffd700] transition-colors">{job.jobId?.title}</p>
                              <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">{job.companyId?.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                            <MapPin size={12} className="text-[#d4af37]" /> {job.jobId?.location}
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                            <Calendar size={12} className="text-amber-500" /> {moment(job.date).format("MMM DD, YYYY")}
                          </div>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${config.bg} ${config.text} ${config.border}`}>
                            <StatusIcon size={10} className="mr-1.5" /> {job.status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="4" className="py-20 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-[#0e0e13] rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                          <Search className="text-slate-600" size={24} />
                        </div>
                        <h4 className="text-white font-bold">No Applications Found</h4>
                        <p className="text-slate-500 text-sm mt-1 max-w-xs">You haven't applied to any roles matching this status yet.</p>
                        <button onClick={() => navigate('/jobs')} className="mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#d4af37] hover:text-[#ffd700]">
                          Browse Tech Roles <ArrowRight size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
        )}
      </motion.div>
      <Footer />
    </div>
  );
};

export default Applications;