import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import Loading from "../components/Loading";
import { motion } from "framer-motion";
import { FiPlus, FiBriefcase, FiUsers, FiLayers, FiMapPin } from "react-icons/fi";

const ManageJobs = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]); // Initialized as empty array
  const [isLoading, setIsLoading] = useState(true);
  const { backendUrl, companyToken } = useContext(AppContext);

  const goldColor = "#d4af37";

  // Function to fetch company Job Applications
  const fetchCompanyJobs = async () => {
    setIsLoading(true);
    try {
      const { data } = await axios.get(backendUrl + "/api/company/list-jobs", {
        headers: { token: companyToken },
      });

      if (data.success) {
        setJobs(data.jobsData.reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to sync with LEO Careers servers.");
    } finally {
      setIsLoading(false);
    }
  };

  // Function to change Job Visibility
  const changeJobVisiblity = async (id) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/company/change-visibility",
        { id },
        { headers: { token: companyToken } }
      );
      if (data.success) {
        toast.success("Visibility updated successfully.");
        fetchCompanyJobs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Error updating visibility.");
    }
  };

  useEffect(() => {
    if (companyToken) {
      fetchCompanyJobs();
    }
  }, [companyToken]);

  if (isLoading) return <Loading />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto"
    >
      {/* Console Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-black tracking-tighter text-white">
          Job Management <span className="text-[#d4af37]">Console</span>
        </h1>
        <p className="text-gray-400 font-medium mt-1">
          Overview of your active and historical postings on <span className="text-[#d4af37]">LEO Careers</span>.
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[50vh] bg-white/5 rounded-[2.5rem] border-2 border-dashed border-white/10">
          <FiLayers size={48} className="text-gray-600 mb-4" />
          <p className="text-xl font-bold text-gray-400">No postings found in your console.</p>
          <button
            onClick={() => navigate("/dashboard/add-job")}
            className="mt-6 px-6 py-3 bg-[#d4af37] hover:bg-[#c29d2b] text-black rounded-xl font-bold flex items-center gap-2 transition-all active:scale-95"
          >
            <FiPlus /> Post Your First Job
          </button>
        </div>
      ) : (
        <>
          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { label: "Total Postings", value: jobs.length, icon: FiLayers, color: "text-[#d4af37] border-[#d4af37]" },
              { label: "Active Roles", value: jobs.filter(j => j.visible).length, icon: FiBriefcase, color: "text-emerald-500 border-emerald-500" },
              { label: "Total Talent Pool", value: jobs.reduce((sum, j) => sum + j.applicants, 0), icon: FiUsers, color: "text-purple-400 border-purple-450" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className={`bg-[#0a0a0c] p-6 rounded-3xl border-l-4 ${stat.color} border-t border-r border-b border-white/5 flex items-center justify-between shadow-2xl relative overflow-hidden group`}
              >
                <div>
                  <p className="text-xs font-black text-gray-500 uppercase tracking-widest">{stat.label}</p>
                  <p className={`text-3xl font-black mt-1 ${stat.color.split(' ')[0]}`}>{stat.value}</p>
                </div>
                <stat.icon size={24} className="text-white/20 group-hover:text-white/40 transition-colors" />
              </motion.div>
            ))}
          </div>

          {/* Jobs Table */}
          <div className="bg-[#0a0a0c] rounded-[2rem] border border-white/5 overflow-hidden mb-10 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5 border-b border-white/5">
                  <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                    <th className="py-5 px-8 text-left">#</th>
                    <th className="py-5 px-8 text-left">Position Title</th>
                    <th className="py-5 px-8 text-left">Posted Date</th>
                    <th className="py-5 px-8 text-left">Location</th>
                    <th className="py-5 px-8 text-center">Applicants</th>
                    <th className="py-5 px-8 text-center">Visibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {jobs.map((job, index) => (
                    <tr key={index} className="hover:bg-white/5 transition-colors group">
                      <td className="py-5 px-8 text-sm font-bold text-gray-600">{index + 1}</td>
                      <td className="py-5 px-8">
                        <p className="text-sm font-bold text-white group-hover:text-[#d4af37] transition-colors">{job.title}</p>
                      </td>
                      <td className="py-5 px-8 text-xs font-medium text-gray-400">{moment(job.date).format("MMM DD, YYYY")}</td>
                      <td className="py-5 px-8">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-tighter">
                          <FiMapPin className="text-[#d4af37]" /> {job.location}
                        </div>
                      </td>
                      <td className="py-5 px-8">
                        <div className="flex justify-center">
                          <span className={`px-3 py-1 rounded-lg text-xs font-black tracking-widest ${
                            job.applicants > 0 ? 'bg-[#d4af37]/20 text-[#d4af37]' : 'bg-white/5 text-gray-600'
                          }`}>
                            {job.applicants}
                          </span>
                        </div>
                      </td>
                      <td className="py-5 px-8">
                        <div className="flex justify-center">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                               type="checkbox"
                               className="sr-only peer"
                               checked={job.visible}
                               onChange={() => changeJobVisiblity(job._id)}
                            />
                            <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-white/20 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#d4af37]"></div>
                          </label>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => navigate("/dashboard/add-job")}
              className="px-8 py-4 bg-[#d4af37] hover:bg-[#c29d2b] text-black font-black rounded-2xl shadow-lg shadow-yellow-500/10 transition-all flex items-center gap-2 active:scale-95"
            >
              <FiPlus /> Create New Role
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default ManageJobs;