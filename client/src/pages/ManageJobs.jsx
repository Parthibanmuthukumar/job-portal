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

  const brandBlue = "#0056b3";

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
      toast.error("Failed to sync with TechRozgaar servers.");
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
        <h1 className="text-3xl font-black tracking-tighter text-gray-900">
          Job Management <span className="text-gray-900">Console</span>
        </h1>
        <p className="text-gray-500 font-medium mt-1">
          Overview of your active and historical postings on <span className="text-[#0056b3]">TechRozgaar</span>.
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[50vh] bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200">
          <FiLayers size={48} className="text-gray-300 mb-4" />
          <p className="text-xl font-bold text-gray-400">No postings found in your console.</p>
          <button
            onClick={() => navigate("/dashboard/add-job")}
            className="mt-6 px-6 py-3 bg-[#0056b3] text-white rounded-xl font-bold flex items-center gap-2"
          >
            <FiPlus /> Post Your First Job
          </button>
        </div>
      ) : (
        <>
          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { label: "Total Postings", value: jobs.length, icon: FiLayers, color: "text-[#0056b3] border-blue-500" },
              { label: "Active Roles", value: jobs.filter(j => j.visible).length, icon: FiBriefcase, color: "text-emerald-600 border-emerald-500" },
              { label: "Total Talent Pool", value: jobs.reduce((sum, j) => sum + j.applicants, 0), icon: FiUsers, color: "text-purple-600 border-purple-500" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className={`bg-white p-6 rounded-3xl shadow-sm border-l-4 ${stat.color} shadow-gray-100 flex items-center justify-between`}
              >
                <div>
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                  <p className={`text-3xl font-black mt-1 ${stat.color.split(' ')[0]}`}>{stat.value}</p>
                </div>
                <stat.icon size={24} className="opacity-20" />
              </motion.div>
            ))}
          </div>

          {/* Jobs Table */}
          <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-100 border border-gray-50 overflow-hidden mb-10">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50 border-b border-gray-100">
                  <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                    <th className="py-5 px-8 text-left">#</th>
                    <th className="py-5 px-8 text-left">Position Title</th>
                    <th className="py-5 px-8 text-left">Posted Date</th>
                    <th className="py-5 px-8 text-left">Location</th>
                    <th className="py-5 px-8 text-center">Applicants</th>
                    <th className="py-5 px-8 text-center">Visibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {jobs.map((job, index) => (
                    <tr key={index} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="py-5 px-8 text-sm font-bold text-gray-300">{index + 1}</td>
                      <td className="py-5 px-8">
                        <p className="text-sm font-bold text-gray-900 group-hover:text-[#0056b3] transition-colors">{job.title}</p>
                      </td>
                      <td className="py-5 px-8 text-xs font-medium text-gray-500">{moment(job.date).format("MMM DD, YYYY")}</td>
                      <td className="py-5 px-8">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-tighter">
                          <FiMapPin className="text-[#0056b3]" /> {job.location}
                        </div>
                      </td>
                      <td className="py-5 px-8">
                        <div className="flex justify-center">
                          <span className={`px-3 py-1 rounded-lg text-xs font-black tracking-widest ${
                            job.applicants > 0 ? 'bg-blue-50 text-[#0056b3]' : 'bg-gray-100 text-gray-400'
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
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0056b3]"></div>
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
              className="px-8 py-4 bg-[#0056b3] hover:bg-[#004494] text-white font-black rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center gap-2 active:scale-95"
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