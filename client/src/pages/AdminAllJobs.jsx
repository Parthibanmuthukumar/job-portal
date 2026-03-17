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
        <div className="p-4">
            <h2 className="text-2xl font-black mb-6">Global techRozgaar Postings</h2>
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                            <th className="p-5">Company</th>
                            <th className="p-5">Position</th>
                            <th className="p-5">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allJobs.map((job) => (
                            <tr key={job._id} className="border-b border-gray-50 hover:bg-gray-50/50">
                                <td className="p-5 font-bold text-gray-600">{job.companyId?.name}</td>
                                <td className="p-5 font-medium text-gray-900">{job.title}</td>
                                <td className="p-5 flex gap-4">
                                    <button className="text-blue-600"><Edit3 size={18}/></button>
                                    <button onClick={() => deleteJob(job._id)} className="text-red-500"><Trash2 size={18}/></button>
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