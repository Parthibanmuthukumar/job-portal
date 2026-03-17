import React, { useContext, useEffect, useState } from "react";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Zap, Briefcase, Laptop, Globe } from "lucide-react"; // Fixed Capitalization

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const navigate = useNavigate();
  const { setShowRecruiterLogin } = useContext(AppContext);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll event for sticky glass effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="w-full">
      {/* Subtle top accent line */}
      <div className="h-1.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600 w-full"></div>
      
      {/* Navbar Container */}
      <div 
        className={`${
          scrolled 
            ? "fixed top-0 left-0 right-0 z-50 animate-slideDown px-4 py-3" 
            : "relative bg-white border-b border-gray-100 py-5 px-8"
        } transition-all duration-300 w-full`}
      >
        <nav className={`flex justify-between items-center transition-all duration-500 ${
          scrolled 
            ? "max-w-7xl mx-auto bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 py-3 px-6" 
            : "max-w-7xl mx-auto"
        }`}>
          
          {/* Brand Logo: TechRozgaar */}
          <div 
            onClick={() => { navigate("/"); window.scrollTo(0, 0); }} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 p-2 rounded-xl transition-all duration-500 group-hover:rotate-12 group-hover:shadow-lg group-hover:shadow-blue-500/20">
              <Zap size={22} className="text-white fill-white/20" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-gray-900">
              Tech<span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Rozgaar</span>
            </span>
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-2 md:gap-6">
            {user ? (
              <>
                <Link 
                  to="/applications" 
                  className="hidden sm:flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors px-4 py-2 rounded-xl hover:bg-blue-50"
                >
                  <Briefcase size={16} />
                  Applications
                </Link>
                
                <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>

                <div className="flex items-center gap-3 pl-2">
                  <div className="hidden lg:block text-right">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Candidate</p>
                    <p className="text-sm font-bold text-gray-900">{user.firstName}</p>
                  </div>
                  <UserButton 
                    appearance={{
                      elements: {
                        userButtonAvatarBox: "h-10 w-10 rounded-xl border-2 border-white shadow-sm ring-1 ring-gray-100",
                        userButtonPopoverCard: "shadow-2xl rounded-2xl border border-gray-100 p-2",
                      }
                    }} 
                  />
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowRecruiterLogin(true)}
                  className="hidden md:flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-all px-4 py-2 rounded-xl hover:bg-gray-50"
                >
                  <Laptop size={16} />
                  For Companies
                </button>
                
                <button
                  onClick={() => openSignIn()}
                  className="relative group overflow-hidden bg-gray-900 text-white px-7 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-gray-200"
                >
                  <span className="relative z-10">Sign In</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </>
            )}
          </div>
        </nav>
      </div>

      {/* Animation Styles */}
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