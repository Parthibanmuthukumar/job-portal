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
  Users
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
    setCompanyData(null);
    navigate("/");
  };

  // Base Navigation Items for Recruiters
  const navItems = [
    { path: "manage-job", label: "Job Console", icon: <LayoutDashboard size={18} /> },
    { path: "add-job", label: "Post New Role", icon: <PlusCircle size={18} /> },
    { path: "view-applications", label: "Talent Pipeline", icon: <Inbox size={18} /> },
  ];

  // ADMIN ONLY NAVIGATION ITEMS
  if (companyData?.role === "admin") {
    navItems.push(
      { path: "all-listings", label: "Master Board", icon: <Globe size={18} /> },
      { path: "manage-partners", label: "Partner Network", icon: <Users size={18} /> }
    );
  }

  return (
    <div className="flex h-screen bg-[#f8fafc] font-[Poppins] overflow-hidden">
      
      {/* Dynamic Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed lg:static left-0 top-0 w-72 h-full bg-white border-r border-gray-100 z-50 flex flex-col shadow-2xl lg:shadow-none"
          >
            {/* Sidebar Branding */}
            <div className="p-8">
              <div 
                onClick={() => navigate("/")} 
                className="flex items-center gap-2 cursor-pointer group mb-10"
              >
                <div className="bg-[#0056b3] p-1.5 rounded-lg shadow-lg shadow-blue-200">
                  <Zap size={18} className="text-white fill-white/20" />
                </div>
                <span className="text-xl tracking-tighter">
                  <span className="font-black text-gray-900">Tech</span>
                  <span className="font-medium text-[#0056b3]">Rozgaar</span>
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 px-4">
                  {companyData?.role === 'admin' ? "Master Control" : "Menu"}
                </p>
                {navItems.map(({ path, label, icon }, i) => (
                  <NavLink
                    key={i}
                    to={`/dashboard/${path}`}
                    className={({ isActive }) => `
                      flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 text-sm font-bold tracking-tight
                      ${isActive 
                        ? "bg-[#0056b3] text-white shadow-xl shadow-blue-100 scale-[1.02]" 
                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"}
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
              <div className={`rounded-[2rem] p-4 border transition-colors ${companyData?.role === 'admin' ? 'bg-indigo-50 border-indigo-100' : 'bg-gray-50 border-gray-100'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-black shadow-md ${companyData?.role === 'admin' ? 'bg-indigo-600' : 'bg-[#0056b3]'}`}>
                    {companyData?.name?.[0] || "T"}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-gray-900 truncate">{companyData?.name}</p>
                    <p className={`text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 ${companyData?.role === 'admin' ? 'text-indigo-600' : 'text-blue-600'}`}>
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
      <div className="flex-1 flex flex-col min-w-0 bg-[#f8fafc]">
        
        {/* Futuristic Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="h-24 bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 flex justify-between items-center z-40"
        >
          <div className="flex items-center gap-4">
             <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 bg-gray-50 rounded-xl text-gray-400 hover:text-[#0056b3] transition-colors"
             >
               {isSidebarOpen ? <ChevronLeft size={20}/> : <ChevronRight size={20}/>}
             </button>
             <div>
                <h1 className="text-xl font-black text-gray-900 tracking-tight">
                  {activeTab.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase()) || "Dashboard"}
                </h1>
                <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  <span className="flex items-center gap-1"><Calendar size={12}/> {currentTime.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span className="flex items-center gap-1"><Clock size={12}/> {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
             </div>
          </div>

          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{getGreeting()}</span>
            <span className="text-sm font-black text-gray-900 flex items-center gap-2">
              {companyData?.role === 'admin' && <ShieldCheck size={16} className="text-indigo-600"/>}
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
            className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8 min-h-full"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}} />
    </div>
  );
};

export default Dashboard;