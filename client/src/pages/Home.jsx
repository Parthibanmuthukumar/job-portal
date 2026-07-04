import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AppDownload from '../components/AppDownload'
import Footer from '../components/Footer'
import Calltoaction from '../components/Calltoaction'
import { Brain, Zap, TrendingUp, Shield, Star, Users, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: "AI Resume Matcher",
    desc: "Add your skills and let our AI surface the best-matched roles from 45K+ verified positions.",
    badge: "NEW",
    link: "/ai-matcher",
    linkText: "Try AI Matcher",
    color: "from-[#d4af37]/10 to-transparent",
    iconColor: "text-[#d4af37] bg-[#d4af37]/10 border-[#d4af37]/20",
  },
  {
    icon: Shield,
    title: "Verified Employers",
    desc: "Every company on LEO Careers is verified with real-time employer trust scores.",
    badge: "TRUSTED",
    link: "/jobs",
    linkText: "Browse Roles",
    color: "from-indigo-500/10 to-transparent",
    iconColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
  {
    icon: TrendingUp,
    title: "Real-time Analytics",
    desc: "Recruiters get live dashboards with application trends, conversion rates, and talent heatmaps.",
    badge: "PRO",
    link: "/recruiter-login",
    linkText: "For Recruiters",
    color: "from-emerald-500/10 to-transparent",
    iconColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
];

const testimonials = [
  { name: "Priya S.", role: "Full Stack @ Razorpay", text: "LEO Careers found me my dream job in 2 weeks. The AI matcher is uncanny." },
  { name: "Arjun M.", role: "ML Engineer @ Flipkart", text: "Applied to 3 matched roles, got 2 interviews. Incredible platform." },
  { name: "Sneha R.", role: "DevOps @ Zomato", text: "Best job portal in India. No spam, only verified high-quality listings." },
];

const Home = () => {
  useEffect(() => {
    document.title = "LEO Careers | Premium Tech Opportunities";
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-[#0a0a0c] text-white overflow-x-hidden min-h-screen"
    >
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Section Divider */}
      <div className="max-w-7xl mx-auto px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </div>

      {/* Feature Cards Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#ffd700] text-xs font-bold uppercase tracking-widest mb-5">
            <Zap size={12} className="fill-[#ffd700]" /> Platform Advantages
          </div>
          <h2 className="text-3xl md:text-4xl font-light text-white uppercase tracking-wide">
            Built for the <span className="text-[#d4af37] font-bold">Modern Professional</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto text-sm">
            AI-powered tools, verified employers, and real-time insights — all in one platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className={`relative bg-[#0e0e13] border border-white/5 rounded-3xl p-8 hover:border-white/10 transition-all overflow-hidden group`}
            >
              {/* Gradient shimmer */}
              <div className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${f.iconColor}`}>
                    <f.icon size={24} />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] bg-white/5 text-gray-400 px-2.5 py-1 rounded-full border border-white/5">
                    {f.badge}
                  </span>
                </div>
                <h3 className="text-xl font-black text-white mb-3 tracking-tight">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6">{f.desc}</p>
                <Link
                  to={f.link}
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#d4af37] hover:text-[#ffd700] transition-colors group/link"
                >
                  {f.linkText} <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </div>

      {/* Feature Showcase */}
      <AppDownload />

      {/* Testimonials */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-bold uppercase tracking-widest mb-5">
            <Star size={12} className="text-[#d4af37]" /> Candidate Reviews
          </div>
          <h2 className="text-3xl md:text-4xl font-light text-white uppercase tracking-wide">
            From Our <span className="text-[#d4af37] font-bold">Community</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#0e0e13] border border-white/5 rounded-2xl p-6 hover:border-[#d4af37]/20 transition-all"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="text-[#d4af37] fill-[#d4af37]" />
                ))}
              </div>
              <p className="text-sm text-gray-300 leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#d4af37] rounded-xl flex items-center justify-center text-black font-black text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-xs text-[#d4af37] font-bold">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-[#0e0e13] border border-white/5 rounded-3xl p-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "45K+", label: "Active Jobs" },
              { value: "800K+", label: "Registered Talent" },
              { value: "98%", label: "Placement Rate" },
              { value: "2,400+", label: "Partner Companies" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl md:text-4xl font-black text-[#ffd700] mb-1">{stat.value}</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <Calltoaction />

      <Footer />
    </motion.div>
  );
};

export default Home;