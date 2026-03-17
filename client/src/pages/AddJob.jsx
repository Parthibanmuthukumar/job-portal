import Quill from "quill";
import React, { useContext, useEffect, useRef, useState } from "react";
import { JobCategories, JobLocations } from "../assets/assets";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { FiPlusCircle, FiCheckCircle, FiChevronRight, FiChevronLeft, FiDollarSign } from "react-icons/fi";

const AddJob = () => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Bangalore");
  const [category, setCategory] = useState("Programming");
  const [level, setLevel] = useState("Intermediate level");
  const [salary, setSalary] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStep, setFormStep] = useState(1);
  const [isFormValid, setIsFormValid] = useState(false);

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const { backendUrl, companyToken } = useContext(AppContext);

  // Validate the form
  useEffect(() => {
    if (title.trim() && salary > 0) {
      setIsFormValid(true);
    } else {
      setIsFormValid(false);
    }
  }, [title, salary]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!isFormValid) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setIsSubmitting(true);
      const description = quillRef.current.root.innerHTML;

      const { data } = await axios.post(
        backendUrl + "/api/company/jobs",
        { title, description, location, category, level, salary },
        { headers: { token: companyToken } }
      );

      if (data.success) {
        toast.success("Position live on TechRozgaar!");
        setTitle("");
        setSalary(0);
        quillRef.current.root.innerHTML = "";
        setFormStep(1);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        modules: {
          toolbar: [
            ['bold', 'italic', 'underline'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['link', 'blockquote', 'code-block'],
            ['clean']
          ]
        },
        placeholder: 'Define the role, responsibilities, and tech stack...'
      });
    }
  }, []);

  const formVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-10 text-center lg:text-left">
        <h2 className="text-3xl font-black tracking-tighter text-gray-900">
          Post an Opening on <span className="text-gray-900">Tech</span><span className="text-[#0056b3]">Rozgaar</span>
        </h2>
        <p className="text-gray-500 mt-2 font-medium">Find and hire the brightest tech talent from our verified community.</p>
      </div>

      {/* Modern Progress Steps */}
      <div className="mb-12">
        <div className="flex justify-between items-center relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -z-10"></div>
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                formStep >= step ? "bg-[#0056b3] text-white shadow-lg shadow-blue-200" : "bg-white border-2 border-gray-200 text-gray-400"
              }`}>
                {formStep > step ? <FiCheckCircle /> : step}
              </div>
              <span className={`text-[10px] uppercase tracking-widest font-black mt-2 ${formStep >= step ? "text-[#0056b3]" : "text-gray-400"}`}>
                {step === 1 ? "Details" : step === 2 ? "Requirements" : "Publish"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={onSubmitHandler}>
        {/* Step 1: Basic Info */}
        {formStep === 1 && (
          <motion.div initial="hidden" animate="visible" variants={formVariants} className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 border border-gray-50">
              <div className="grid grid-cols-1 gap-8">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-tight">Role Title <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    placeholder="e.g. Senior MERN Stack Developer"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#0056b3]/20 focus:bg-white outline-none transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-tight">Annual Compensation (INR) <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</div>
                    <input
                      type="number"
                      placeholder="e.g. 1800000"
                      value={salary || ''}
                      onChange={(e) => setSalary(parseInt(e.target.value) || 0)}
                      className="w-full pl-10 pr-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#0056b3]/20 focus:bg-white outline-none transition-all font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setFormStep(2)}
                disabled={!isFormValid}
                className="flex items-center gap-2 px-8 py-4 bg-[#0056b3] text-white font-bold rounded-2xl hover:bg-[#004494] transition-all disabled:opacity-50"
              >
                Next Step <FiChevronRight />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Job Description */}
        {formStep === 2 && (
          <motion.div initial="hidden" animate="visible" variants={formVariants} className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 border border-gray-50">
              <label className="block text-sm font-bold text-gray-700 mb-4 uppercase tracking-tight">Job Description & Expectations</label>
              <div ref={editorRef} className="min-h-[250px] rounded-xl overflow-hidden border border-gray-100 bg-gray-50"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none font-bold text-sm">
                    {JobCategories.map((cat, i) => <option key={i} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Location</label>
                  <select value={location} onChange={(e) => setLocation(e.target.value)} className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none font-bold text-sm">
                    {JobLocations.map((loc, i) => <option key={i} value={loc}>{loc}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Seniority</label>
                  <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none font-bold text-sm">
                    <option value="Beginner level">Beginner</option>
                    <option value="Intermediate level">Intermediate</option>
                    <option value="Senior level">Senior / Lead</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <button type="button" onClick={() => setFormStep(1)} className="px-8 py-4 text-gray-500 font-bold hover:text-gray-800 transition-all flex items-center gap-2">
                <FiChevronLeft /> Back
              </button>
              <button type="button" onClick={() => setFormStep(3)} className="px-8 py-4 bg-[#0056b3] text-white font-bold rounded-2xl hover:bg-[#004494] transition-all flex items-center gap-2">
                Preview Post <FiChevronRight />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Preview & Submit */}
        {formStep === 3 && (
          <motion.div initial="hidden" animate="visible" variants={formVariants} className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 border-2 border-dashed border-blue-100">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-black text-gray-900">{title}</h3>
                  <div className="flex gap-2 mt-3">
                    <span className="px-3 py-1 bg-blue-50 text-[#0056b3] text-[10px] font-bold rounded-full uppercase tracking-widest">{location}</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-[10px] font-bold rounded-full uppercase tracking-widest">{level}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-[#0056b3]">₹{(salary / 100000).toFixed(1)}L</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">per annum</p>
                </div>
              </div>
              <div className="prose prose-sm max-w-none text-gray-600 border-t border-gray-100 pt-6">
                <div dangerouslySetInnerHTML={{ __html: quillRef.current?.root.innerHTML }} />
              </div>
            </div>

            <div className="flex justify-between">
              <button type="button" onClick={() => setFormStep(2)} className="px-8 py-4 text-gray-500 font-bold hover:text-gray-800 transition-all flex items-center gap-2">
                <FiChevronLeft /> Edit
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-10 py-4 bg-gradient-to-r from-[#0056b3] to-blue-700 text-white font-black rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? "Processing..." : "Publish to techRozgaar"}
              </button>
            </div>
          </motion.div>
        )}
      </form>
    </div>
  );
};

export default AddJob;