import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Area, AreaChart, Legend
} from "recharts";
import {
  TrendingUp, Users, Briefcase, Eye, Target, Award, Zap, ArrowUpRight, ArrowDownRight
} from "lucide-react";

const GOLD = "#d4af37";
const GOLD_BRIGHT = "#ffd700";
const CHART_COLORS = ["#d4af37", "#6366f1", "#10b981", "#f59e0b", "#ec4899"];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0e0e13] border border-white/10 rounded-xl px-4 py-3 shadow-2xl">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} className="text-sm font-black" style={{ color: entry.color }}>
            {entry.name}: <span className="text-white">{entry.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const AnalyticsDashboard = () => {
  const { backendUrl, companyToken } = useContext(AppContext);
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!companyToken) return;
      try {
        setLoading(true);
        const [jobsRes, appsRes] = await Promise.all([
          axios.get(`${backendUrl}/api/company/list-jobs`, { headers: { token: companyToken } }),
          axios.get(`${backendUrl}/api/company/applicants`, { headers: { token: companyToken } })
        ]);
        if (jobsRes.data.success) setJobs(jobsRes.data.jobsData);
        if (appsRes.data.success) setApplicants(appsRes.data.applications);
      } catch (err) {
        toast.error("Failed to load analytics.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [companyToken, backendUrl]);

  // Derived metrics
  const totalApplicants = applicants.length;
  const accepted = applicants.filter(a => a.status?.toLowerCase() === "accepted").length;
  const pending = applicants.filter(a => !a.status || a.status?.toLowerCase() === "pending").length;
  const rejected = applicants.filter(a => a.status?.toLowerCase() === "rejected").length;
  const conversionRate = totalApplicants > 0 ? Math.round((accepted / totalApplicants) * 100) : 0;
  const activeJobs = jobs.filter(j => j.visible).length;

  // Build per-job application data for bar chart
  const jobApplicantData = jobs
    .map(job => ({
      name: job.title?.length > 15 ? job.title.slice(0, 15) + "…" : job.title,
      applicants: job.applicants || 0,
    }))
    .sort((a, b) => b.applicants - a.applicants)
    .slice(0, 8);

  // Pie chart for application status
  const statusData = [
    { name: "In Review", value: pending, color: GOLD },
    { name: "Accepted", value: accepted, color: "#10b981" },
    { name: "Rejected", value: rejected, color: "#ef4444" },
  ].filter(d => d.value > 0);

  // Monthly trend (synthetic based on jobs posted dates)
  const monthlyData = (() => {
    const months = {};
    jobs.forEach(job => {
      const d = new Date(job.date || Date.now());
      const key = d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
      months[key] = (months[key] || 0) + (job.applicants || 0);
    });
    return Object.entries(months)
      .slice(-6)
      .map(([month, count]) => ({ month, Applications: count }));
  })();

  const KPICard = ({ title, value, icon: Icon, color, trend, trendLabel }) => (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className="bg-[#0e0e13] border border-white/5 rounded-2xl p-6 flex flex-col justify-between group hover:border-[#d4af37]/20 transition-all shadow-lg"
    >
      <div className="flex justify-between items-start">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-bold ${trend >= 0 ? "text-emerald-400" : "text-red-400"}`}>
            {trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{title}</p>
        <p className="text-3xl font-black text-white mt-1">{value}</p>
        {trendLabel && <p className="text-xs text-gray-600 mt-1">{trendLabel}</p>}
      </div>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-[#d4af37]/30 border-t-[#d4af37] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tighter text-white">
          Talent Analytics <span className="text-[#d4af37]">Command Centre</span>
        </h1>
        <p className="text-gray-400 mt-1 font-medium">
          Real-time insights on your hiring performance and talent pipeline.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <KPICard title="Total Applicants" value={totalApplicants} icon={Users} color="bg-gradient-to-br from-[#d4af37] to-[#ffd700]" trend={12} trendLabel="vs last month" />
        <KPICard title="Active Roles" value={activeJobs} icon={Briefcase} color="bg-gradient-to-br from-indigo-500 to-indigo-700" trendLabel={`${jobs.length} total posted`} />
        <KPICard title="Acceptance Rate" value={`${conversionRate}%`} icon={Target} color="bg-gradient-to-br from-emerald-500 to-emerald-700" trend={conversionRate > 20 ? 5 : -2} />
        <KPICard title="Shortlisted" value={accepted} icon={Award} color="bg-gradient-to-br from-purple-500 to-purple-700" trendLabel={`${rejected} declined`} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

        {/* Applications per Role Bar Chart */}
        <div className="xl:col-span-3 bg-[#0e0e13] border border-white/5 rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-black text-white">Applications per Role</h2>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">Top 8</span>
          </div>
          {jobApplicantData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={jobApplicantData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="applicants" fill={GOLD} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-600 font-bold">No job data yet</div>
          )}
        </div>

        {/* Status Pie Chart */}
        <div className="xl:col-span-2 bg-[#0e0e13] border border-white/5 rounded-2xl p-6 shadow-lg">
          <h2 className="text-lg font-black text-white mb-6">Pipeline Status</h2>
          {statusData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {statusData.map((item, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                      <span className="text-xs font-bold text-gray-400">{item.name}</span>
                    </div>
                    <span className="text-xs font-black text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-600 font-bold text-sm">No applications yet</div>
          )}
        </div>
      </div>

      {/* Monthly Trend Chart */}
      {monthlyData.length > 1 && (
        <div className="bg-[#0e0e13] border border-white/5 rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-black text-white">Application Trend</h2>
            <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
              <Zap size={12} /> Live
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={GOLD} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={GOLD} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="Applications" stroke={GOLD} strokeWidth={2.5} fill="url(#goldGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Top Performing Jobs Table */}
      {jobs.length > 0 && (
        <div className="bg-[#0e0e13] border border-white/5 rounded-2xl overflow-hidden shadow-lg">
          <div className="p-6 border-b border-white/5">
            <h2 className="text-lg font-black text-white">Top Performing Roles</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/[0.02]">
                <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                  <th className="py-4 px-6 text-left">Role</th>
                  <th className="py-4 px-6 text-center">Applicants</th>
                  <th className="py-4 px-6 text-center">Status</th>
                  <th className="py-4 px-6 text-center">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[...jobs]
                  .sort((a, b) => (b.applicants || 0) - (a.applicants || 0))
                  .slice(0, 5)
                  .map((job, i) => {
                    const pct = Math.min(100, ((job.applicants || 0) / Math.max(...jobs.map(j => j.applicants || 0))) * 100);
                    return (
                      <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-4 px-6">
                          <p className="text-sm font-bold text-white">{job.title}</p>
                          <p className="text-xs text-gray-500">{job.location}</p>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className="text-sm font-black text-[#d4af37]">{job.applicants || 0}</span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            job.visible ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-gray-500"
                          }`}>
                            {job.visible ? "Active" : "Hidden"}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="w-full bg-white/5 rounded-full h-1.5">
                            <div
                              className="h-1.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#ffd700] transition-all duration-700"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default AnalyticsDashboard;
