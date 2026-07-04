import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { Users, ShieldCheck, ShieldAlert, Mail, Calendar, Search, Filter, CheckCircle2, XCircle } from "lucide-react";
import moment from "moment";
import Loading from "../components/Loading";

const ManagePartners = () => {
    const [partners, setPartners] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const { backendUrl, companyToken } = useContext(AppContext);

    const fetchPartners = async () => {
        setIsLoading(true);
        try {
            const { data } = await axios.get(backendUrl + "/api/admin/all-companies", {
                headers: { token: companyToken }
            });
            if (data.success) {
                setPartners(data.companies.reverse());
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("Failed to retrieve partner network data.");
        } finally {
            setIsLoading(false);
        }
    };

    const toggleVerification = async (id) => {
        try {
            const { data } = await axios.post(
                backendUrl + "/api/admin/toggle-verification",
                { id },
                { headers: { token: companyToken } }
            );
            if (data.success) {
                toast.success(data.message);
                fetchPartners();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("Error updating partner verification status.");
        }
    };

    useEffect(() => {
        if (companyToken) {
            fetchPartners();
        }
    }, [companyToken]);

    const filteredPartners = partners.filter(partner => {
        const matchesSearch = searchTerm === "" ||
            partner.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            partner.email?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilter = filterStatus === "all" ||
            (filterStatus === "verified" && partner.isVerified) ||
            (filterStatus === "unverified" && !partner.isVerified);

        return matchesSearch && matchesFilter;
    });

    if (isLoading) return <Loading />;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="container mx-auto"
        >
            {/* Header */}
            <div className="mb-10">
                <h1 className="text-3xl font-black tracking-tighter text-white">
                    Partner Network <span className="text-[#d4af37]">Console</span>
                </h1>
                <p className="text-gray-400 font-medium mt-1">
                    Master dashboard to oversee, audit, and verify registered employers across <span className="text-[#d4af37]">LEO Careers</span>.
                </p>
            </div>

            {/* Dashboard Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {[
                    { label: "Registered Partners", value: partners.length, icon: Users, color: "text-[#d4af37] border-[#d4af37]" },
                    { label: "Verified Partners", value: partners.filter(p => p.isVerified).length, icon: ShieldCheck, color: "text-emerald-500 border-emerald-500" },
                    { label: "Pending Audit", value: partners.filter(p => !p.isVerified).length, icon: ShieldAlert, color: "text-amber-500 border-amber-500" }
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

            {/* Search & Filters */}
            <div className="bg-[#0a0a0c] rounded-[2rem] border border-white/5 p-6 mb-8 shadow-2xl">
                <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full lg:max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search hiring partners by name or email..."
                            className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/5 rounded-2xl text-white placeholder-gray-500 focus:ring-2 focus:ring-[#d4af37]/20 focus:bg-white/10 outline-none transition-all font-medium text-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                        {['all', 'verified', 'unverified'].map((status) => (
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

            {/* Table */}
            <div className="bg-[#0a0a0c] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl mb-10">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                                <th className="py-5 px-8 text-left">#</th>
                                <th className="py-5 px-8 text-left">Identity</th>
                                <th className="py-5 px-8 text-left">Joined Date</th>
                                <th className="py-5 px-8 text-center">Status</th>
                                <th className="py-5 px-8 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredPartners.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="py-24 text-center">
                                        <div className="flex flex-col items-center">
                                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                                                <Filter className="text-gray-600" size={30} />
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-300">No Partners Found</h3>
                                            <p className="text-sm text-gray-500 mt-1">No employers match your search filter.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredPartners.map((partner, index) => (
                                    <tr key={partner._id} className="hover:bg-white/5 transition-colors group">
                                        <td className="py-6 px-8 text-sm font-bold text-gray-600">{index + 1}</td>
                                        <td className="py-6 px-8">
                                            <div className="flex items-center gap-4">
                                                <img
                                                    className="w-11 h-11 rounded-xl object-contain border border-white/5 bg-[#1c1c22] p-1 shadow-sm"
                                                    src={partner.image}
                                                    alt={partner.name}
                                                />
                                                <div>
                                                    <div className="font-bold text-white group-hover:text-[#d4af37] transition-colors flex items-center gap-1.5">
                                                        {partner.name}
                                                        {partner.isVerified && <CheckCircle2 size={14} className="text-emerald-500 fill-emerald-500/10" />}
                                                    </div>
                                                    <div className="text-[11px] font-bold text-gray-500 flex items-center gap-1 mt-0.5">
                                                        <Mail size={12} className="text-[#d4af37]"/> {partner.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6 px-8">
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-tighter">
                                                <Calendar size={12} className="text-[#d4af37]" /> {moment(partner.createdAt).format("MMM DD, YYYY")}
                                            </div>
                                        </td>
                                        <td className="py-6 px-8">
                                            <div className="flex justify-center">
                                                {partner.isVerified ? (
                                                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-[10px] font-black uppercase tracking-widest">Verified</span>
                                                ) : (
                                                    <span className="px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-lg text-[10px] font-black uppercase tracking-widest">Pending Audit</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-6 px-8">
                                            <div className="flex justify-center">
                                                <button
                                                    onClick={() => toggleVerification(partner._id)}
                                                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${
                                                        partner.isVerified 
                                                        ? "bg-red-500/15 border-red-500/25 text-red-400 hover:bg-red-500 hover:text-black" 
                                                        : "bg-[#d4af37]/20 border-[#d4af37]/25 text-[#ffd700] hover:bg-[#d4af37] hover:text-black"
                                                    }`}
                                                >
                                                    {partner.isVerified ? "Revoke" : "Verify Partner"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
};

export default ManagePartners;
