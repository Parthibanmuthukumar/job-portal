import React, { useContext, useEffect, useState, useRef } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import Loading from "../components/Loading";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, FileText, User, MapPin, Briefcase, MoreHorizontal, Search, Zap, Filter, Calendar } from "lucide-react";
import InterviewScheduler from "../components/InterviewScheduler";

const ViewApplications = () => {
  const { backendUrl, companyToken } = useContext(AppContext);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [schedulingApplicant, setSchedulingApplicant] = useState(null);
  const menuRef = useRef(null);

  // TechRozgaar Signature Color
  const brandBlue = "#0056b3";

  const fetchCompanyJobApplications = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/company/applicants`, {
        headers: { token: companyToken },
      });

      if (data.success) {
        setApplicants(data.applications.reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to fetch talent data.");
    } finally {
      setLoading(false);
    }
  };

  const changeJobApplicationStatus = async (id, status) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/company/change-status`,
        { id, status },
        { headers: { token: companyToken } }
      );

      if (data.success) {
        fetchCompanyJobApplications();
        toast.success(`Candidate marked as ${status.toLowerCase()}`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Error updating candidate status.");
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (companyToken) fetchCompanyJobApplications();
  }, [companyToken]);

  const filteredApplicants = applicants
    .filter(item => item.jobId && item.userId)
    .filter(applicant => {
      const matchesSearch = searchTerm === "" || 
        (applicant.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (applicant.jobId?.title?.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = filterStatus === "all" || 
        (filterStatus === "pending" && (applicant.status === "pending" || !applicant.status)) ||
        (applicant.status?.toLowerCase() === filterStatus.toLowerCase());
      
      return matchesSearch && matchesStatus;
    });

  const getStatusBadge = (status) => {
    const s = status?.toLowerCase();
    if (s === "accepted") return <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-500/30 flex items-center gap-1"><Check size={10}/> Shortlisted</span>;
    if (s === "rejected") return <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg text-[10px] font-black uppercase tracking-widest border border-red-500/30 flex items-center gap-1"><X size={10}/> Declined</span>;
    return <span className="px-3 py-1 bg-[#d4af37]/20 text-[#d4af37] rounded-lg text-[10px] font-black uppercase tracking-widest border border-[#d4af37]/30 flex items-center gap-1"><Zap size={10} className="fill-[#d4af37]"/> In Review</span>;
  };

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto">
      {/* Interview Scheduler Modal */}
      <AnimatePresence>
        {schedulingApplicant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-lg bg-[#0e0e13] border border-white/10 rounded-3xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <InterviewScheduler
                applicationId={schedulingApplicant._id}
                jobTitle={schedulingApplicant.jobId?.title}
                companyName={schedulingApplicant.userId?.name}
                onClose={() => setSchedulingApplicant(null)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl font-black tracking-tighter text-white">
          Talent Pipeline <span className="text-[#d4af37]">Console</span>
        </h1>
        <p className="text-gray-400 font-medium mt-1">Screen, review and manage candidates on <span className="text-[#d4af37]">LEO Careers</span>.</p>
      </motion.div>

      {/* Search & Filters */}
      <div className="bg-[#0a0a0c] rounded-[2rem] border border-white/5 p-6 mb-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Search technical candidates or roles..."
              className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-white placeholder-gray-500 focus:ring-2 focus:ring-[#d4af37]/20 focus:bg-white/10 outline-none transition-all font-medium text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
            {['all', 'pending', 'accepted', 'rejected'].map((status) => (
              <button 
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  filterStatus === status ? "bg-[#d4af37] text-black shadow-lg shadow-yellow-500/10" : "text-gray-400 hover:text-white"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Applicants Table */}
      <div className="bg-[#0a0a0c] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white/5 border-b border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                <th className="py-5 px-8 text-left">#</th>
                <th className="py-5 px-8 text-left">Candidate Profile</th>
                <th className="py-5 px-8 text-left hidden md:table-cell">Applied Position</th>
                <th className="py-5 px-8 text-left hidden md:table-cell">Region</th>
                <th className="py-5 px-8 text-center">Technical Assets</th>
                <th className="py-5 px-8 text-center">Actions</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-white/5">
              {filteredApplicants.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-24 text-center">
                     <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                           <Filter className="text-gray-600" size={30} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-300">Pipeline is empty</h3>
                        <p className="text-sm text-gray-500 mt-1">No candidates match your current search criteria.</p>
                     </div>
                  </td>
                </tr>
              ) : (
                filteredApplicants.map((applicant, index) => (
                  <motion.tr 
                    key={applicant._id || index}
                    className="hover:bg-white/5 transition-all group"
                  >
                    <td className="py-6 px-8 text-sm font-bold text-gray-600">{index + 1}</td>
                    <td className="py-6 px-8">
                      <div className="flex items-center gap-4">
                        <img
                          className="w-11 h-11 rounded-xl object-cover border-2 border-white/5 shadow-sm ring-1 ring-white/5"
                          src={applicant.userId?.image || assets.default_avatar}
                          alt="Candidate"
                        />
                        <div>
                          <div className="font-bold text-white group-hover:text-[#d4af37] transition-colors">{applicant.userId?.name || 'User'}</div>
                          <div className="text-[10px] font-bold text-[#d4af37] uppercase tracking-widest md:hidden">{applicant.jobId?.title}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-8 hidden md:table-cell">
                      <span className="text-sm font-bold text-gray-300">{applicant.jobId?.title}</span>
                    </td>
                    <td className="py-6 px-8 hidden md:table-cell">
                      <div className="flex items-center gap-1 text-xs font-bold text-gray-400 uppercase tracking-tighter">
                        <MapPin size={12} className="text-[#d4af37]" /> {applicant.jobId?.location || 'Remote'}
                      </div>
                    </td>
                    <td className="py-6 px-8">
                      <div className="flex justify-center">
                        <a
                          href={applicant.userId?.resume}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-[#d4af37]/20 text-[#d4af37] border border-[#d4af37]/10 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#d4af37] hover:text-black transition-all shadow-sm"
                        >
                          <FileText size={14} /> Profile
                        </a>
                      </div>
                    </td>
                    <td className="py-6 px-8 relative">
                      <div className="flex justify-center items-center gap-2">
                        {applicant.status?.toLowerCase() === "pending" || !applicant.status ? (
                          <div className="relative">
                            <button 
                              onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
                              className="p-2 bg-white/5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/5"
                            >
                              <MoreHorizontal size={20} />
                            </button>
                            
                            <AnimatePresence>
                              {activeDropdown === index && (
                                <motion.div 
                                  ref={menuRef}
                                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                  className="absolute right-0 top-full mt-2 z-50 w-44 bg-[#0a0a0c] border border-white/10 rounded-2xl shadow-2xl p-2"
                                >
                                  <button
                                    onClick={() => changeJobApplicationStatus(applicant._id, "Accepted")}
                                    className="w-full px-4 py-3 text-left text-xs font-bold text-emerald-400 hover:bg-emerald-500/10 rounded-xl flex items-center gap-3 transition-colors"
                                  >
                                    <div className="p-1.5 bg-emerald-500/20 rounded-lg text-emerald-400"><Check size={14} /></div>
                                    Shortlist
                                  </button>
                                  <button
                                    onClick={() => changeJobApplicationStatus(applicant._id, "Rejected")}
                                    className="w-full px-4 py-3 text-left text-xs font-bold text-red-400 hover:bg-red-500/10 rounded-xl flex items-center gap-3 transition-colors"
                                  >
                                    <div className="p-1.5 bg-red-500/20 rounded-lg text-red-400"><X size={14} /></div>
                                    Decline
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            {getStatusBadge(applicant.status)}
                            {applicant.status?.toLowerCase() === "accepted" && (
                              <button
                                onClick={() => setSchedulingApplicant(applicant)}
                                title="Schedule Interview"
                                className="p-2 bg-[#d4af37]/10 text-[#d4af37] hover:bg-[#d4af37]/20 rounded-xl transition-all border border-[#d4af37]/20"
                              >
                                <Calendar size={14} />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewApplications;