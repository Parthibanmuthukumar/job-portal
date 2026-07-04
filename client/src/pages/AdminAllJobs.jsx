import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import { Trash2, Edit3 } from "lucide-react";

const AdminAllJobs = () => {
    const [allJobs, setAllJobs] = useState([]);
    const { backendUrl, companyToken } = useContext(AppContext);

    const fetchAllJobs = async () => {
        const { data } = await axios.get(backendUrl + "/api/admin/all-jobs", {
            headers: { token: companyToken }
        });
        if (data.success) setAllJobs(data.jobs);
    };

    const deleteJob = async (id) => {
        if(window.confirm("Are you sure you want to delete this job globally?")) {
            const { data } = await axios.post(backendUrl + "/api/admin/delete-job", { id }, {
                headers: { token: companyToken }
            });
            if (data.success) {
                toast.success(data.message);
                fetchAllJobs();
            }
        }
    };

    useEffect(() => { fetchAllJobs(); }, []);

    return (
        <div className="container mx-auto">
            <div className="mb-10">
                <h1 className="text-3xl font-black tracking-tighter text-white">
                    Global <span className="text-[#d4af37]">LEO Careers</span> Postings
                </h1>
                <p className="text-gray-400 font-medium mt-1">Master dashboard to oversee and manage all active vacancies across the network.</p>
            </div>
            <div className="bg-[#0a0a0c] rounded-[2rem] border border-white/5 overflow-hidden shadow-2xl">
                <table className="w-full text-left">
                    <thead className="bg-white/5 border-b border-white/5">
                        <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                            <th className="p-5 pl-8">Company</th>
                            <th className="p-5">Position</th>
                            <th className="p-5 pr-8">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {allJobs.map((job) => (
                            <tr key={job._id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-5 pl-8 font-bold text-gray-400">{job.companyId?.name}</td>
                                <td className="p-5 font-bold text-white group-hover:text-[#d4af37] transition-colors">{job.title}</td>
                                <td className="p-5 pr-8 flex gap-4">
                                    <button className="text-[#d4af37] hover:text-[#ffd700] transition-colors"><Edit3 size={18}/></button>
                                    <button onClick={() => deleteJob(job._id)} className="text-red-400 hover:text-red-500 transition-colors"><Trash2 size={18}/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminAllJobs;