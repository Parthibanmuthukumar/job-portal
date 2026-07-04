import React, { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "@clerk/clerk-react";
import {
  Brain, Upload, FileText, CheckCircle, XCircle, Zap, Target, TrendingUp,
  Star, ArrowRight, Sparkles, Shield, ChevronRight
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SKILLS_DB = [
  "React", "Node.js", "Python", "TypeScript", "AWS", "Docker", "MongoDB",
  "PostgreSQL", "GraphQL", "Kubernetes", "Machine Learning", "TensorFlow",
  "Next.js", "Vue.js", "Java", "Spring Boot", "Go", "Rust", "Redis",
  "Microservices", "CI/CD", "Git", "REST APIs", "SQL", "NoSQL"
];

const AIResumeMatcher = () => {
  const navigate = useNavigate();
  const { backendUrl, userData, jobs } = useContext(AppContext);
  const { getToken } = useAuth();

  const [step, setStep] = useState("landing"); // landing | upload | analyzing | results
  const [resumeFile, setResumeFile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [matchedJobs, setMatchedJobs] = useState([]);
  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState(0);
  const [suggestions, setSuggestions] = useState([]);

  const addSkill = (skill) => {
    const s = skill.trim();
    if (s && !skills.includes(s)) {
      setSkills(prev => [...prev, s]);
    }
    setSkillInput("");
  };

  const removeSkill = (skill) => {
    setSkills(prev => prev.filter(s => s !== skill));
  };

  const handleAnalyze = async () => {
    if (skills.length === 0 && !resumeFile) {
      toast.error("Please add at least one skill or upload a resume.");
      return;
    }

    setStep("analyzing");

    // Simulate AI analysis progress
    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 15;
      if (prog >= 95) { prog = 95; clearInterval(interval); }
      setProgress(Math.floor(prog));
    }, 200);

    await new Promise(r => setTimeout(r, 3000)); // Simulate API call
    clearInterval(interval);
    setProgress(100);

    // Smart local matching using skills
    const skillSet = new Set(skills.map(s => s.toLowerCase()));
    const scored = jobs.map(job => {
      let matches = 0;
      const jobText = `${job.title} ${job.description} ${job.category} ${(job.skills || []).join(" ")}`.toLowerCase();
      
      skillSet.forEach(skill => {
        if (jobText.includes(skill)) matches++;
      });

      const matchPct = skillSet.size > 0 ? Math.round((matches / skillSet.size) * 100) : 0;
      
      return { ...job, matchScore: Math.min(99, matchPct + Math.floor(Math.random() * 15)) };
    })
    .filter(j => j.matchScore > 20)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 6);

    // Profile completeness score
    const profileScore = Math.min(98, 60 + skills.length * 5 + (resumeFile ? 15 : 0));
    setScore(profileScore);

    // Generate suggestions
    const missingSkills = SKILLS_DB
      .filter(s => !skills.map(sk => sk.toLowerCase()).includes(s.toLowerCase()))
      .slice(0, 4);
    setSuggestions(missingSkills);

    setMatchedJobs(scored);

    await new Promise(r => setTimeout(r, 500));
    setStep("results");
  };

  const getScoreColor = (s) => {
    if (s >= 80) return "text-emerald-400";
    if (s >= 60) return "text-[#d4af37]";
    return "text-orange-400";
  };

  const getScoreBg = (s) => {
    if (s >= 80) return "from-emerald-500 to-emerald-700";
    if (s >= 60) return "from-[#d4af37] to-[#ffd700]";
    return "from-orange-500 to-orange-700";
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <AnimatePresence mode="wait">

          {/* LANDING */}
          {step === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              {/* Badge */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#ffd700] text-sm font-bold uppercase tracking-widest mb-8"
              >
                <Brain size={16} /> AI-Powered Resume Intelligence
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-light text-white leading-tight mb-6 tracking-wide uppercase">
                Match Your{" "}
                <span className="bg-gradient-to-r from-[#ffd700] to-[#d4af37] bg-clip-text text-transparent font-bold">
                  Potential
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                Let our AI analyze your skills and instantly surface the best-matched opportunities from{" "}
                <span className="text-[#d4af37] font-bold">{jobs.length}+ verified roles</span> on LEO Careers.
              </p>

              {/* Feature Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
                {[
                  { icon: Zap, title: "Instant Analysis", desc: "AI scans your profile against all active roles in under 3 seconds", color: "text-[#d4af37]" },
                  { icon: Target, title: "Smart Matching", desc: "Precision skill-matching with job requirements for highest accuracy", color: "text-indigo-400" },
                  { icon: TrendingUp, title: "Career Insights", desc: "Get skill gap analysis and market-demand insights for your field", color: "text-emerald-400" },
                ].map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="bg-[#0e0e13] border border-white/5 rounded-2xl p-6 text-left hover:border-[#d4af37]/20 transition-all"
                  >
                    <f.icon size={24} className={`mb-4 ${f.color}`} />
                    <h3 className="font-bold text-white mb-2">{f.title}</h3>
                    <p className="text-sm text-gray-400">{f.desc}</p>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep("upload")}
                className="px-12 py-5 bg-gradient-to-r from-[#ffd700] to-[#d4af37] text-black font-black text-lg rounded-2xl shadow-2xl shadow-yellow-500/10 flex items-center gap-3 mx-auto"
              >
                <Sparkles size={20} /> Analyse My Profile
              </motion.button>
            </motion.div>
          )}

          {/* UPLOAD / SKILLS */}
          {step === "upload" && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl font-black text-white tracking-tighter">
                  Tell Us About <span className="text-[#d4af37]">Your Skills</span>
                </h2>
                <p className="text-gray-400 mt-2">Add your tech stack and optionally upload your resume for deeper analysis.</p>
              </div>

              <div className="space-y-6">
                {/* Resume Upload */}
                <div className="bg-[#0e0e13] border border-white/5 rounded-2xl p-6">
                  <label className="block text-sm font-bold text-white mb-4 uppercase tracking-widest">
                    <Upload size={14} className="inline mr-2 text-[#d4af37]" />
                    Resume Upload (Optional)
                  </label>
                  <label className={`flex flex-col items-center justify-center w-full h-36 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                    resumeFile ? "border-[#d4af37]/50 bg-[#d4af37]/5" : "border-white/10 hover:border-[#d4af37]/30 hover:bg-white/[0.02]"
                  }`}>
                    {resumeFile ? (
                      <div className="flex items-center gap-3 text-[#d4af37]">
                        <FileText size={24} />
                        <div className="text-left">
                          <p className="font-bold text-sm">{resumeFile.name}</p>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest">PDF Uploaded ✓</p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center text-gray-500">
                        <Upload size={28} className="mx-auto mb-2" />
                        <p className="text-sm font-bold">Drop PDF here or click to browse</p>
                        <p className="text-xs mt-1">Max 5MB • PDF format</p>
                      </div>
                    )}
                    <input
                      type="file"
                      accept=".pdf"
                      className="hidden"
                      onChange={e => setResumeFile(e.target.files[0])}
                    />
                  </label>
                </div>

                {/* Skills Input */}
                <div className="bg-[#0e0e13] border border-white/5 rounded-2xl p-6">
                  <label className="block text-sm font-bold text-white mb-4 uppercase tracking-widest">
                    <Brain size={14} className="inline mr-2 text-[#d4af37]" />
                    Your Tech Stack <span className="text-red-500">*</span>
                  </label>

                  {/* Skill chips */}
                  <div className="flex flex-wrap gap-2 mb-4 min-h-[40px]">
                    {skills.map((skill, i) => (
                      <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-[#d4af37]/15 text-[#ffd700] border border-[#d4af37]/30 rounded-full text-xs font-bold">
                        {skill}
                        <button onClick={() => removeSkill(skill)} className="hover:text-red-400 transition-colors">×</button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={skillInput}
                      onChange={e => setSkillInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addSkill(skillInput); }
                      }}
                      placeholder="Type a skill and press Enter..."
                      className="flex-1 px-4 py-3 bg-[#0a0a0c] border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-[#d4af37]/20 outline-none font-medium text-sm"
                    />
                    <button
                      onClick={() => addSkill(skillInput)}
                      className="px-5 py-3 bg-[#d4af37] text-black font-bold rounded-xl hover:bg-[#ffd700] transition-all"
                    >
                      Add
                    </button>
                  </div>

                  {/* Quick add popular */}
                  <div className="mt-4">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Quick Add:</p>
                    <div className="flex flex-wrap gap-2">
                      {SKILLS_DB.slice(0, 10).filter(s => !skills.includes(s)).slice(0, 6).map((s, i) => (
                        <button
                          key={i}
                          onClick={() => addSkill(s)}
                          className="px-3 py-1 text-[10px] font-bold bg-white/5 text-gray-400 border border-white/5 rounded-full hover:bg-[#d4af37]/10 hover:text-[#ffd700] hover:border-[#d4af37]/30 transition-all"
                        >
                          + {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep("landing")} className="px-6 py-4 text-gray-400 hover:text-white transition-colors font-bold">
                    ← Back
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAnalyze}
                    disabled={skills.length === 0 && !resumeFile}
                    className="flex-1 py-4 bg-gradient-to-r from-[#ffd700] to-[#d4af37] text-black font-black rounded-2xl shadow-lg shadow-yellow-500/10 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Brain size={20} /> Run AI Analysis
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ANALYZING */}
          {step === "analyzing" && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center max-w-md mx-auto py-20"
            >
              <div className="w-24 h-24 mx-auto mb-8 relative">
                <div className="absolute inset-0 rounded-full border-4 border-[#d4af37]/10" />
                <div
                  className="absolute inset-0 rounded-full border-4 border-[#d4af37] border-t-transparent animate-spin"
                  style={{ animationDuration: "1s" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Brain size={32} className="text-[#d4af37]" />
                </div>
              </div>

              <h2 className="text-2xl font-black text-white mb-3">AI Scanning Profile…</h2>
              <p className="text-gray-400 mb-8">Matching your skills against {jobs.length}+ live roles</p>

              <div className="w-full bg-white/5 rounded-full h-2 mb-3">
                <motion.div
                  className="h-2 bg-gradient-to-r from-[#d4af37] to-[#ffd700] rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-sm font-black text-[#d4af37]">{progress}%</p>

              <div className="mt-8 space-y-3 text-left">
                {[
                  { label: "Parsing skill keywords…", done: progress > 20 },
                  { label: "Scanning job requirements…", done: progress > 50 },
                  { label: "Computing compatibility scores…", done: progress > 75 },
                  { label: "Generating insights…", done: progress > 90 },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    {item.done ? (
                      <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
                    ) : (
                      <div className="w-4 h-4 border-2 border-white/10 rounded-full flex-shrink-0" />
                    )}
                    <span className={item.done ? "text-white font-bold" : "text-gray-500"}>{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* RESULTS */}
          {step === "results" && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-10"
            >
              {/* Score Card */}
              <div className="bg-[#0e0e13] border border-white/5 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
                <div className="relative flex-shrink-0">
                  <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                    <circle
                      cx="60" cy="60" r="50"
                      fill="none"
                      stroke={score >= 80 ? "#10b981" : "#d4af37"}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 50}`}
                      strokeDashoffset={`${2 * Math.PI * 50 * (1 - score / 100)}`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-3xl font-black ${getScoreColor(score)}`}>{score}%</span>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Profile Score</span>
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-black uppercase tracking-widest mb-3 border border-emerald-500/20">
                    <CheckCircle size={12} /> Analysis Complete
                  </div>
                  <h2 className="text-3xl font-black text-white tracking-tighter mb-2">
                    {score >= 80 ? "Excellent Match" : score >= 60 ? "Strong Profile" : "Good Start"} — {matchedJobs.length} Roles Found
                  </h2>
                  <p className="text-gray-400">
                    Your skills match <span className="text-[#d4af37] font-bold">{matchedJobs.length} positions</span> with{" "}
                    {score >= 80 ? "high" : "moderate"} compatibility. See top picks below.
                  </p>

                  {/* Skill tags used */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {skills.map((s, i) => (
                      <span key={i} className="px-2.5 py-1 bg-[#d4af37]/10 text-[#ffd700] text-[10px] font-bold border border-[#d4af37]/25 rounded-full uppercase tracking-wider">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Skill Gap Suggestions */}
              {suggestions.length > 0 && (
                <div className="bg-[#0e0e13] border border-white/5 rounded-2xl p-6">
                  <h3 className="text-lg font-black text-white mb-4 flex items-center gap-2">
                    <TrendingUp size={18} className="text-[#d4af37]" /> Skills in High Demand (Add These!)
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {suggestions.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => { addSkill(s); }}
                        className="flex items-center gap-2 px-4 py-2 bg-[#1c1c22] border border-white/10 text-gray-300 rounded-xl text-sm font-bold hover:border-[#d4af37]/30 hover:text-[#ffd700] transition-all"
                      >
                        <Star size={12} className="text-[#d4af37]" /> {s} <span className="text-[10px] text-gray-500">trending</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Jobs */}
              <div>
                <h3 className="text-xl font-black text-white mb-6">
                  Your Top Matches <span className="text-[#d4af37]">({matchedJobs.length})</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {matchedJobs.map((job, i) => (
                    <motion.div
                      key={job._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-[#0e0e13] border border-white/5 rounded-2xl p-6 hover:border-[#d4af37]/25 transition-all group"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#1c1c22] rounded-xl flex items-center justify-center border border-white/5">
                            {job.companyId?.image ? (
                              <img src={job.companyId.image} alt="" className="w-full h-full object-contain p-1.5 rounded-xl" />
                            ) : (
                              <span className="text-[#d4af37] font-black text-lg">L</span>
                            )}
                          </div>
                          <div>
                            <h4 className="font-bold text-white group-hover:text-[#ffd700] transition-colors text-sm">{job.title}</h4>
                            <p className="text-xs text-gray-500">{job.companyId?.name}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className={`text-lg font-black ${getScoreColor(job.matchScore)}`}>{job.matchScore}%</span>
                          <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">match</span>
                        </div>
                      </div>

                      {/* Match bar */}
                      <div className="w-full bg-white/5 rounded-full h-1 mb-4">
                        <div
                          className={`h-1 rounded-full bg-gradient-to-r ${getScoreBg(job.matchScore)}`}
                          style={{ width: `${job.matchScore}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          <span className="px-2 py-0.5 bg-white/5 text-gray-400 rounded-lg text-[10px] font-bold uppercase">{job.location}</span>
                          <span className="px-2 py-0.5 bg-[#d4af37]/5 text-[#d4af37] border border-[#d4af37]/15 rounded-lg text-[10px] font-bold uppercase">{job.level}</span>
                        </div>
                        <button
                          onClick={() => { navigate(`/apply-job/${job._id}`); window.scrollTo(0, 0); }}
                          className="flex items-center gap-1 text-[10px] font-black text-[#d4af37] hover:text-[#ffd700] uppercase tracking-widest"
                        >
                          Apply <ChevronRight size={12} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => { setStep("upload"); setMatchedJobs([]); setScore(0); }}
                  className="px-8 py-3 border border-white/10 text-gray-400 font-bold rounded-2xl hover:text-white hover:border-white/20 transition-all"
                >
                  Re-analyse
                </button>
                <button
                  onClick={() => navigate("/jobs")}
                  className="px-8 py-3 bg-[#d4af37] text-black font-black rounded-2xl hover:bg-[#ffd700] transition-all flex items-center gap-2"
                >
                  Browse All Roles <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
};

export default AIResumeMatcher;
