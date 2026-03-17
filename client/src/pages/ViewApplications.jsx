import React, { useContext, useEffect, useState, useRef } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import Loading from "../components/Loading";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, FileText, User, MapPin, Briefcase, MoreHorizontal, Search, Zap, Filter } from "lucide-react";

const ViewApplications = () => {
  const { backendUrl, companyToken } = useContext(AppContext);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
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
    if (s === "accepted") return <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-1"><Check size={10}/> Shortlisted</span>;
    if (s === "rejected") return <span className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-red-100 flex items-center gap-1"><X size={10}/> Declined</span>;
    return <span className="px-3 py-1 bg-blue-50 text-[#0056b3] rounded-lg text-[10px] font-black uppercase tracking-widest border border-blue-100 flex items-center gap-1"><Zap size={10} className="fill-blue-600"/> In Review</span>;
  };

  if (loading) return <Loading />;

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-black tracking-tighter text-gray-900">
            Talent Pipeline <span className="text-[#0056b3]">Console</span>
          </h1>
          <p className="text-gray-500 font-medium mt-1">Screen, review and manage candidates on <span className="text-[#0056b3]">TechRozgaar</span>.</p>
        </motion.div>

        {/* Search & Filters */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-100 border border-gray-100 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search technical candidates or roles..."
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#0056b3]/20 focus:bg-white outline-none transition-all font-medium text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
              {['all', 'pending', 'accepted', 'rejected'].map((status) => (
                <button 
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    filterStatus === status ? "bg-[#0056b3] text-white shadow-lg shadow-blue-200" : "text-gray-400 hover:text-gray-900"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Applicants Table */}
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-100 border border-gray-50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                  <th className="py-5 px-8 text-left">#</th>
                  <th className="py-5 px-8 text-left">Candidate Profile</th>
                  <th className="py-5 px-8 text-left hidden md:table-cell">Applied Position</th>
                  <th className="py-5 px-8 text-left hidden md:table-cell">Region</th>
                  <th className="py-5 px-8 text-center">Technical Assets</th>
                  <th className="py-5 px-8 text-center">Actions</th>
                </tr>
              </thead>
              
              <tbody className="divide-y divide-gray-50">
                {filteredApplicants.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-24 text-center">
                       <div className="flex flex-col items-center">
                          <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
                             <Filter className="text-gray-300" size={30} />
                          </div>
                          <h3 className="text-lg font-bold text-gray-800">Pipeline is empty</h3>
                          <p className="text-sm text-gray-500 mt-1">No candidates match your current search criteria.</p>
                       </div>
                    </td>
                  </tr>
                ) : (
                  filteredApplicants.map((applicant, index) => (
                    <motion.tr 
                      key={applicant._id || index}
                      className="hover:bg-gray-50/50 transition-all group"
                    >
                      <td className="py-6 px-8 text-sm font-bold text-gray-300">{index + 1}</td>
                      <td className="py-6 px-8">
                        <div className="flex items-center gap-4">
                          <img
                            className="w-11 h-11 rounded-xl object-cover border-2 border-white shadow-sm ring-1 ring-gray-100"
                            src={applicant.userId?.image || assets.default_avatar}
                            alt="Candidate"
                          />
                          <div>
                            <div className="font-bold text-gray-900 group-hover:text-[#0056b3] transition-colors">{applicant.userId?.name || 'User'}</div>
                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest md:hidden">{applicant.jobId?.title}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-6 px-8 hidden md:table-cell">
                        <span className="text-sm font-bold text-gray-700">{applicant.jobId?.title}</span>
                      </td>
                      <td className="py-6 px-8 hidden md:table-cell">
                        <div className="flex items-center gap-1 text-xs font-bold text-gray-400 uppercase tracking-tighter">
                          <MapPin size={12} className="text-[#0056b3]" /> {applicant.jobId?.location || 'Remote'}
                        </div>
                      </td>
                      <td className="py-6 px-8">
                        <div className="flex justify-center">
                          <a
                            href={applicant.userId?.resume}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#0056b3] rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#0056b3] hover:text-white transition-all shadow-sm"
                          >
                            <FileText size={14} /> Profile
                          </a>
                        </div>
                      </td>
                      <td className="py-6 px-8 relative">
                        <div className="flex justify-center">
                          {applicant.status?.toLowerCase() === "pending" || !applicant.status ? (
                            <div className="relative">
                              <button 
                                onClick={() => setActiveDropdown(activeDropdown === index ? null : index)}
                                className="p-2 bg-gray-50 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-all"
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
                                    className="absolute right-0 top-full mt-2 z-50 w-44 bg-white border border-gray-100 rounded-2xl shadow-2xl p-2"
                                  >
                                    <button
                                      onClick={() => changeJobApplicationStatus(applicant._id, "Accepted")}
                                      className="w-full px-4 py-3 text-left text-xs font-bold text-emerald-600 hover:bg-emerald-50 rounded-xl flex items-center gap-3 transition-colors"
                                    >
                                      <div className="p-1.5 bg-emerald-100 rounded-lg"><Check size={14} /></div>
                                      Shortlist
                                    </button>
                                    <button
                                      onClick={() => changeJobApplicationStatus(applicant._id, "Rejected")}
                                      className="w-full px-4 py-3 text-left text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl flex items-center gap-3 transition-colors"
                                    >
                                      <div className="p-1.5 bg-red-100 rounded-lg"><X size={14} /></div>
                                      Decline
                                    </button>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ) : (
                            getStatusBadge(applicant.status)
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
    </div>
  );
};

export default ViewApplications;