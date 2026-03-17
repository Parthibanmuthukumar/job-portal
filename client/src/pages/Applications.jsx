import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";
import moment from "moment";
import Footer from "../components/Footer";
import { AppContext } from "../context/AppContext";
import { useAuth, useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Edit, Download, Briefcase, CheckCircle, XCircle, AlertCircle, BarChart3, Eye, MapPin, Calendar, ArrowRight,Search } from "lucide-react";

const Applications = () => {
  const { user } = useUser();
  const { getToken } = useAuth();
  const navigate = useNavigate();

  const [isEdit, setIsEdit] = useState(false);
  const [resume, setResume] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('all');

  const context = useContext(AppContext);
  const { backendUrl, userData, userApplications, fetchUserData } = context;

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
    switch(status) {
      case "Accepted":
        return { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20", icon: CheckCircle };
      case "Rejected":
        return { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20", icon: XCircle };
      default:
        return { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20", icon: AlertCircle };
    }
  };

  const stats = {
    total: userApplications?.length || 0,
    accepted: userApplications?.filter(app => app.status === 'Accepted').length || 0,
    pending: userApplications?.filter(app => !app.status || app.status === 'Pending').length || 0
  };

  const filteredApps = userApplications?.filter(app => 
    selectedStatus === 'all' || 
    (app.status?.toLowerCase() === selectedStatus.toLowerCase()) || 
    (selectedStatus === 'pending' && (!app.status || app.status === 'Pending'))
  ) || [];

  return (
    <div className="min-h-screen bg-[#0f172a] relative overflow-hidden text-slate-200">
      <Navbar />
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={cardVariants} className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
            <BarChart3 size={14} /> Candidate Dashboard
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
            Your <span className="text-white">tech</span><span className="text-[#3b82f6]">Rozgaar</span> Pipeline
          </h1>
          <p className="text-slate-400 mt-3 text-lg">Manage your technical career trajectory in real-time.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Active Applications", value: stats.total, color: "from-blue-600 to-blue-700", icon: Briefcase },
            { label: "Shortlisted", value: stats.accepted, color: "from-emerald-600 to-emerald-700", icon: CheckCircle },
            { label: "In Review", value: stats.pending, color: "from-blue-400 to-blue-500", icon: AlertCircle }
          ].map((item, idx) => (
            <motion.div key={idx} variants={cardVariants} className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl flex items-center justify-between group hover:border-blue-500/50 transition-all">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{item.label}</p>
                <h4 className="text-3xl font-black text-white mt-1">{item.value}</h4>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                <item.icon className="text-white" size={20} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Resume Management */}
        <motion.div variants={cardVariants} className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 rounded-3xl p-8 mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-[#0056b3] rounded-2xl flex items-center justify-center shadow-xl shadow-blue-900/20">
                <FileText className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Verified Tech Resume</h3>
                <p className="text-sm text-slate-400">Keep your latest technical stack updated for recruiters.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <AnimatePresence mode="wait">
                {isEdit || (userData && !userData.resume) ? (
                  <motion.div key="edit" className="flex items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <label className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-xl cursor-pointer transition-all border border-slate-600">
                      <Download size={14} />
                      <span className="text-xs font-bold">{resume ? resume.name.slice(0,12) : "Select PDF"}</span>
                      <input type="file" hidden accept="application/pdf" onChange={(e) => setResume(e.target.files[0])} />
                    </label>
                    <button onClick={updateResume} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs transition-all">Upload</button>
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
            </div>
          </div>
        </motion.div>

        {/* Application Tracker */}
        <motion.div variants={cardVariants} className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 rounded-3xl overflow-hidden">
          <div className="p-8 border-b border-slate-700/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <Briefcase className="text-blue-500" size={20} /> Application History
            </h3>
            <div className="flex bg-slate-900/50 p-1 rounded-xl border border-slate-700">
              {['all', 'accepted', 'pending', 'rejected'].map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-tighter transition-all ${
                    selectedStatus === status ? "bg-blue-600 text-white" : "text-slate-500 hover:text-slate-300"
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
                <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 bg-slate-900/20">
                  <th className="px-8 py-4">Company & Position</th>
                  <th className="px-8 py-4">Location</th>
                  <th className="px-8 py-4">Applied Date</th>
                  <th className="px-8 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {filteredApps.length > 0 ? (
                  filteredApps.map((job, idx) => {
                    const config = getStatusConfig(job.status);
                    const StatusIcon = config.icon;
                    return (
                      <tr key={idx} className="group hover:bg-white/[0.02] transition-colors">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-white p-1.5 flex items-center justify-center border border-slate-700">
                              <img src={job.companyId?.image || assets.company_icon} alt="" className="max-h-full max-w-full object-contain" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{job.jobId?.title}</p>
                              <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">{job.companyId?.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                            <MapPin size={12} className="text-blue-500" /> {job.jobId?.location}
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                            <Calendar size={12} className="text-purple-500" /> {moment(job.date).format("MMM DD, YYYY")}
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
                        <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4 border border-slate-700">
                          <Search className="text-slate-600" size={24} />
                        </div>
                        <h4 className="text-white font-bold">No Applications Found</h4>
                        <p className="text-slate-500 text-sm mt-1 max-w-xs">You haven't applied to any roles matching this status yet.</p>
                        <button onClick={() => navigate('/jobs')} className="mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-500 hover:text-blue-400">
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
      </motion.div>
      <Footer />
    </div>
  );
};

export default Applications;