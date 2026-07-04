import React, { useContext, useEffect, useState } from "react";
import { useClerk, UserButton, useUser, SignInButton } from "@clerk/clerk-react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Briefcase, Laptop, Brain, Bell, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const navigate = useNavigate();
  const { setShowRecruiterLogin } = useContext(AppContext);
  const [scrolled, setScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Your application for Senior React Dev was reviewed", time: "2h ago", read: false },
    { id: 2, text: "New role matching your profile: ML Engineer at Google", time: "5h ago", read: false },
    { id: 3, text: "LEO Careers: Weekly digest — 12 new opportunities", time: "1d ago", read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close notification panel when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest("#notif-panel") && !e.target.closest("#notif-btn")) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="w-full">
      {/* Blue accent top line */}
      <div className="h-[2px] bg-gradient-to-r from-[#0a66c2] via-[#007bbf] to-[#0a66c2] w-full shadow-[0_0_15px_rgba(10,102,194,0.3)]" />

      <div
        className={`${
          scrolled
            ? "fixed top-0 left-0 right-0 z-50 animate-slideDown px-4 py-3"
            : "relative bg-white border-b border-slate-200 py-4 px-8"
        } transition-all duration-300 w-full`}
      >
        <nav
          className={`flex justify-between items-center transition-all duration-500 ${
            scrolled
              ? "max-w-7xl mx-auto bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.06)] border border-slate-200/60 py-3 px-6"
              : "max-w-7xl mx-auto"
          }`}
        >
          {/* Brand Logo */}
          <div
            onClick={() => { navigate("/"); window.scrollTo(0, 0); }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="text-2xl font-light tracking-widest text-slate-800 uppercase transition-colors group-hover:text-[#0a66c2]">
              LEO{" "}
              <span className="text-[#0a66c2] font-bold">
                Careers
              </span>
            </span>
          </div>

          {/* Nav Links + Actions */}
          <div className="flex items-center gap-2 md:gap-5">
            {user ? (
              <>
                <Link
                  to="/jobs"
                  className="hidden sm:flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#0a66c2] transition-colors px-4 py-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100"
                >
                  <Briefcase size={15} /> Find Jobs
                </Link>

                <Link
                  to="/ai-matcher"
                  className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#0a66c2] transition-colors px-4 py-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100"
                >
                  <Brain size={15} /> AI Match
                </Link>

                <Link
                  to="/applications"
                  className="hidden sm:flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-[#0a66c2] transition-colors px-4 py-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100"
                >
                  <Briefcase size={15} /> Applications
                </Link>

                {/* Notification Bell */}
                <div className="relative">
                  <button
                    id="notif-btn"
                    onClick={() => setShowNotifications(s => !s)}
                    className="relative p-2.5 rounded-xl text-slate-500 hover:text-[#0a66c2] hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all"
                  >
                    <Bell size={18} />
                    {unreadCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#0a66c2] text-white text-[9px] font-black rounded-full flex items-center justify-center shadow-lg shadow-blue-500/20">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  <AnimatePresence>
                    {showNotifications && (
                      <motion.div
                        id="notif-panel"
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-3 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden"
                      >
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                          <span className="text-sm font-black text-slate-800 uppercase tracking-wide">Notifications</span>
                          <div className="flex items-center gap-3">
                            {unreadCount > 0 && (
                              <button onClick={markAllRead} className="text-[10px] font-bold text-[#0a66c2] hover:underline uppercase tracking-widest">
                                Mark all read
                              </button>
                            )}
                          </div>
                        </div>
                        <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                          {notifications.map((notif) => (
                            <div
                              key={notif.id}
                              onClick={() => markRead(notif.id)}
                              className={`px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors ${!notif.read ? "bg-[#0a66c2]/[0.04]" : ""}`}
                            >
                              <div className="flex items-start gap-3">
                                {!notif.read && (
                                  <span className="w-2 h-2 bg-[#0a66c2] rounded-full flex-shrink-0 mt-1.5" />
                                )}
                                <div className={!notif.read ? "" : "pl-5"}>
                                  <p className={`text-xs leading-relaxed ${!notif.read ? "text-slate-800 font-bold" : "text-slate-600"}`}>
                                    {notif.text}
                                  </p>
                                  <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">{notif.time}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="px-5 py-3 border-t border-slate-100">
                          <button
                            onClick={() => { navigate("/applications"); setShowNotifications(false); }}
                            className="text-[10px] font-bold text-[#0a66c2] hover:underline uppercase tracking-widest w-full text-center"
                          >
                            View All Activity →
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="h-6 w-px bg-slate-200 hidden sm:block" />

                <div className="flex items-center gap-3 pl-2">
                  <div className="hidden lg:block text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Candidate</p>
                    <p className="text-sm font-bold text-slate-800">{user.firstName}</p>
                  </div>
                  <UserButton
                    appearance={{
                      elements: {
                        userButtonAvatarBox: "h-10 w-10 rounded-xl border-2 border-[#0a66c2] shadow-sm ring-1 ring-slate-100",
                        userButtonPopoverCard: "shadow-2xl rounded-2xl border border-slate-200 bg-white p-2 text-slate-800",
                      }
                    }}
                  />
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowRecruiterLogin(true)}
                  className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#0a66c2] transition-all px-4 py-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100"
                >
                  <Laptop size={15} /> For Companies
                </button>

                <Link
                  to="/ai-matcher"
                  className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#0a66c2] transition-all px-4 py-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100"
                >
                  <Brain size={15} /> AI Matcher
                </Link>

                <SignInButton mode="modal">
                  <button className="relative group overflow-hidden bg-slate-100 border border-slate-200 text-slate-700 px-7 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95 hover:border-[#0a66c2]/50 hover:text-white">
                    <span className="relative z-10 transition-colors">Sign In</span>
                    <div className="absolute inset-0 bg-[#0a66c2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </button>
                </SignInButton>
              </>
            )}
          </div>
        </nav>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideDown {
          animation: slideDown 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </header>
  );
};

export default Navbar;