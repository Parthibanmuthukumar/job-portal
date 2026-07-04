// techRozgaar Futuristic Enterprise & Admin Dashboard
import React, { useContext, useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  PlusCircle, 
  LayoutDashboard, 
  Inbox, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Zap,
  Clock,
  Calendar,
  Globe,
  ShieldCheck,
  Users,
  BarChart2
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState("");
  const { companyData, setCompanyData, setCompanyToken } = useContext(AppContext);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const path = location.pathname.split("/").pop();
    setActiveTab(path);
  }, [location]);

  useEffect(() => {
    if (companyData && location.pathname === "/dashboard") {
       navigate("/dashboard/manage-job");
    }
  }, [companyData, location.pathname]);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const logout = () => {
    setCompanyToken(null);
    localStorage.removeItem("companyToken");
    localStorage.removeItem("companyData");
    setCompanyData(null);
    navigate("/");
  };

  // Base Navigation Items for Recruiters
  const navItems = [
    { path: "manage-job", label: "Job Console", icon: <LayoutDashboard size={18} /> },
    { path: "add-job", label: "Post New Role", icon: <PlusCircle size={18} /> },
    { path: "view-applications", label: "Talent Pipeline", icon: <Inbox size={18} /> },
    { path: "analytics", label: "Analytics", icon: <BarChart2 size={18} /> },
  ];

  // ADMIN ONLY NAVIGATION ITEMS
  if (companyData?.role === "admin") {
    navItems.push(
      { path: "all-listings", label: "Master Board", icon: <Globe size={18} /> },
      { path: "manage-partners", label: "Partner Network", icon: <Users size={18} /> }
    );
  }

  return (
    <div className="flex h-screen bg-[#0a0a0c] font-primary overflow-hidden text-white">
      
      {/* Dynamic Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed lg:static left-0 top-0 w-72 h-full bg-[#0e0e13] border-r border-white/5 z-50 flex flex-col shadow-2xl lg:shadow-none"
          >
            {/* Sidebar Branding */}
            <div className="p-8">
              <div 
                onClick={() => navigate("/")} 
                className="flex items-center gap-2 cursor-pointer group mb-10"
              >
                <span className="text-xl font-light tracking-widest text-white uppercase font-primary transition-colors group-hover:text-[#d4af37]">
                  LEO <span className="bg-gradient-to-r from-[#ffd700] to-[#d4af37] bg-clip-text text-transparent font-bold">Careers</span>
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4 px-4">
                  {companyData?.role === 'admin' ? "Master Control" : "Menu"}
                </p>
                {navItems.map(({ path, label, icon }, i) => (
                  <NavLink
                    key={i}
                    to={`/dashboard/${path}`}
                    className={({ isActive }) => `
                      flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-bold tracking-tight
                      ${isActive 
                        ? "bg-[#d4af37] text-black shadow-xl shadow-yellow-500/10 scale-[1.02]" 
                        : "text-gray-400 hover:bg-white/5 hover:text-white"}
                    `}
                  >
                    {icon}
                    <span>{label}</span>
                  </NavLink>
                ))}
              </div>
            </div>

            {/* Sidebar Footer / Profile */}
            <div className="mt-auto p-6">
              <div className="rounded-[2rem] p-4 border border-white/5 transition-colors bg-[#0a0a0c]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#d4af37] text-black font-black shadow-md">
                    {companyData?.name?.[0] || "L"}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-white truncate">{companyData?.name}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 text-[#d4af37]">
                       {companyData?.role === 'admin' ? <><ShieldCheck size={10}/> Master Admin</> : "Partner Portal"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="mt-4 flex items-center gap-2 text-xs font-black text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest px-1"
                >
                  <LogOut size={14} /> Log out
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0a0a0c]">
        
        {/* Futuristic Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="h-24 bg-[#0e0e13]/85 backdrop-blur-md border-b border-white/5 px-8 flex justify-between items-center z-40"
        >
          <div className="flex items-center gap-4">
             <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 bg-[#1c1c22] border border-white/5 rounded-xl text-gray-400 hover:text-[#d4af37] transition-colors"
             >
               {isSidebarOpen ? <ChevronLeft size={20}/> : <ChevronRight size={20}/>}
             </button>
             <div>
                <h1 className="text-xl font-black text-white tracking-tight">
                  {activeTab.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase()) || "Dashboard"}
                </h1>
                <div className="flex items-center gap-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">
                  <span className="flex items-center gap-1"><Calendar size={12}/> {currentTime.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  <span className="w-1 h-1 bg-white/10 rounded-full"></span>
                  <span className="flex items-center gap-1"><Clock size={12}/> {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
             </div>
          </div>

          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{getGreeting()}</span>
            <span className="text-sm font-black text-white flex items-center gap-2">
              {companyData?.role === 'admin' && <ShieldCheck size={16} className="text-[#d4af37]"/>}
              {companyData?.name}
            </span>
          </div>
        </motion.header>

        {/* Dynamic Main View */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-[#0e0e13] rounded-[2.5rem] border border-white/5 p-8 min-h-full"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(212, 175, 55, 0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #d4af37; }
      `}} />
    </div>
  );
};

export default Dashboard;