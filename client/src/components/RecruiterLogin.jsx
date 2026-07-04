import React, { useContext, useEffect, useState, useRef } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Lock, Eye, EyeOff, X, Upload, Github, Linkedin, Briefcase } from "lucide-react";

const RecruiterLogin = () => {
  const navigate = useNavigate();
  const [state, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState(null);
  const [isTextDataSubmited, setIsTextDataSubmited] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const dragAreaRef = useRef(null);

  const { setShowRecruiterLogin, backendUrl, setCompanyToken, setCompanyData } =
    useContext(AppContext);

  // LEO Careers Theme Color
  const brandBlue = "#d4af37";

  const checkPasswordStrength = (pass) => {
    let score = 0;
    if (!pass) return score;
    if (pass.length > 7) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score;
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    setPasswordStrength(checkPasswordStrength(newPassword));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (state === "Sign Up" && !isTextDataSubmited) {
      if (passwordStrength < 2) {
        toast.warning("Please choose a more secure password.");
        return;
      }
      return setIsTextDataSubmited(true);
    }

    if (state === "Sign Up" && isTextDataSubmited && !image) {
      toast.warning("Please upload your company logo to complete onboarding.");
      return;
    }

    setIsLoading(true);
    try {
      if (state === "Login") {
        const { data } = await axios.post(backendUrl + "/api/company/login", { email, password });
        if (data.success) {
          setCompanyData(data.company);
          setCompanyToken(data.token);
          localStorage.setItem("companyToken", data.token);
          toast.success("Welcome back to LEO Careers!");
          setShowRecruiterLogin(false);
          navigate("/dashboard");
        } else {
          toast.error(data.message);
        }
      } else {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("password", password);
        formData.append("email", email);
        if (image) formData.append("image", image);

        const { data } = await axios.post(backendUrl + "/api/company/register", formData);
        if (data.success) {
          setCompanyData(data.company);
          setCompanyToken(data.token);
          localStorage.setItem("companyToken", data.token);
          toast.success("LEO Careers account created successfully!");
          setShowRecruiterLogin(false);
          navigate("/dashboard");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error("Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0a0a0c]/90 backdrop-blur-md px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div 
        className="relative w-full max-w-md bg-[#0e0e13] border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
      >
        {/* Decorative Top Banner */}
        <div className="h-32 bg-gradient-to-br from-[#ffd700] to-[#d4af37] relative flex items-center justify-center overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-400/20 rounded-full -ml-12 -mb-12 blur-xl"></div>
          
          <div className="z-10 text-center">
            <h2 className="text-black text-3xl font-bold tracking-widest uppercase font-primary">
              LEO<span className="font-light">Careers</span>
            </h2>
            <p className="text-black/70 text-[10px] uppercase tracking-[0.3em] font-bold mt-1">
              Recruiter Gateway
            </p>
          </div>
        </div>

        {/* Form Header */}
        <div className="px-8 pt-8 pb-4 text-center">
          <h3 className="text-2xl font-bold text-white">
            {state === "Login" ? "Partner Login" : isTextDataSubmited ? "Brand Identity" : "Hire with Us"}
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            {state === "Login" 
              ? "Access your hiring dashboard and candidates" 
              : isTextDataSubmited 
                ? "Upload your company logo for better reach" 
                : "Join LEO Careers to find the best tech talent"}
          </p>
        </div>

        <form onSubmit={onSubmitHandler} className="px-8 pb-8 space-y-4">
          <AnimatePresence mode="wait">
            {state === "Sign Up" && isTextDataSubmited ? (
              <motion.div 
                key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex flex-col items-center py-4"
              >
                <label className="relative group cursor-pointer">
                  <div className="w-28 h-28 rounded-2xl border-2 border-dashed border-white/10 group-hover:border-[#d4af37] flex items-center justify-center overflow-hidden bg-[#0a0a0c] transition-all">
                    {image ? (
                      <img src={URL.createObjectURL(image)} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center">
                        <Upload className="mx-auto text-gray-400 group-hover:text-[#d4af37]" size={24} />
                        <span className="text-[10px] font-bold text-gray-400 block mt-2">LOGO</span>
                      </div>
                    )}
                  </div>
                  <input type="file" hidden onChange={(e) => setImage(e.target.files[0])} />
                </label>
                <p className="text-xs text-gray-500 mt-3 italic">Max size: 2MB (PNG, JPG)</p>
              </motion.div>
            ) : (
              <motion.div key="fields" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {state === "Sign Up" && (
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                      className="w-full pl-10 pr-4 py-3 bg-[#0a0a0c] border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-all text-sm"
                      placeholder="Company Legal Name"
                      value={name} onChange={(e) => setName(e.target.value)} required
                    />
                  </div>
                )}
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    className="w-full pl-10 pr-4 py-3 bg-[#0a0a0c] border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-all text-sm"
                    placeholder="Work Email Address"
                    type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input
                    className="w-full pl-10 pr-12 py-3 bg-[#0a0a0c] border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-[#d4af37]/20 outline-none transition-all text-sm"
                    placeholder="Password"
                    type={showPassword ? "text" : "password"}
                    value={password} onChange={handlePasswordChange} required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit" disabled={isLoading}
            className="w-full py-3.5 bg-[#d4af37] hover:bg-[#ffd700] text-black rounded-xl font-bold text-sm shadow-lg shadow-yellow-500/10 transition-all active:scale-95 disabled:opacity-50"
          >
            {isLoading ? "Authenticating..." : state === "Login" ? "Sign In" : isTextDataSubmited ? "Finalize Account" : "Proceed to Setup"}
          </button>

          {state === "Login" && (
            <div className="flex items-center gap-3 py-2">
                <div className="h-px bg-white/5 flex-1"></div>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Enterprise Access</span>
                <div className="h-px bg-white/5 flex-1"></div>
            </div>
          )}

          <div className="text-center pt-2">
            <p className="text-sm text-gray-400">
              {state === "Login" ? "New hiring partner?" : "Already hiring with us?"}
              <button
                type="button" onClick={() => { setState(state === "Login" ? "Sign Up" : "Login"); setIsTextDataSubmited(false); }}
                className="ml-1 text-[#d4af37] font-bold hover:underline"
              >
                {state === "Login" ? "Get Started" : "Sign In"}
              </button>
            </p>
          </div>
        </form>

        {/* Close Button */}
        <button
          onClick={() => setShowRecruiterLogin(false)}
          className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-black rounded-full transition-colors"
        >
          <X size={20} />
        </button>
      </motion.div>
    </motion.div>
  );
};

export default RecruiterLogin;