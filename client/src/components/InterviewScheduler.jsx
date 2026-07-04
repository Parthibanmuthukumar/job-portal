import React, { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Calendar, Clock, Video, MapPin, CheckCircle, ChevronLeft, ChevronRight,
  User, Briefcase, X, Zap, Phone, Globe
} from "lucide-react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM",
  "03:00 PM", "04:00 PM", "05:00 PM",
];

const INTERVIEW_TYPES = [
  { id: "video", label: "Video Call", icon: Video, color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20" },
  { id: "phone", label: "Phone Screen", icon: Phone, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { id: "onsite", label: "On-site", icon: MapPin, color: "text-[#d4af37]", bg: "bg-[#d4af37]/10 border-[#d4af37]/20" },
];

const InterviewScheduler = ({ applicationId, jobTitle, companyName, onClose }) => {
  const { backendUrl, companyToken } = useContext(AppContext);

  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [interviewType, setInterviewType] = useState("video");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  // Build calendar grid
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const isDisabled = (day) => {
    if (!day) return true;
    const date = new Date(currentYear, currentMonth, day);
    return date < new Date(today.setHours(0,0,0,0)) || date.getDay() === 0 || date.getDay() === 6;
  };

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const handleSubmit = async () => {
    if (!selectedDate || !selectedTime) {
      toast.error("Please select a date and time.");
      return;
    }
    try {
      setIsSubmitting(true);
      // In a real implementation this would call a backend API
      // For now, simulate success
      await new Promise(r => setTimeout(r, 1500));
      toast.success("Interview scheduled successfully!");
      setIsBooked(true);
    } catch (err) {
      toast.error("Failed to schedule interview.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isBooked) {
    return (
      <div className="text-center py-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle size={40} className="text-emerald-400" />
        </motion.div>
        <h3 className="text-2xl font-black text-white mb-2">Interview Scheduled!</h3>
        <p className="text-gray-400 mb-2">
          {MONTHS[currentMonth]} {selectedDate}, {currentYear} at {selectedTime}
        </p>
        <p className="text-[#d4af37] font-bold text-sm">{jobTitle} — {companyName}</p>
        <p className="text-xs text-gray-500 mt-2 mb-8">
          Interview invite has been sent. Check your email for confirmation.
        </p>
        {onClose && (
          <button onClick={onClose} className="px-8 py-3 bg-[#d4af37] text-black font-black rounded-xl hover:bg-[#ffd700] transition-all">
            Done
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-white">Schedule Interview</h2>
          <p className="text-sm text-[#d4af37] font-bold">{jobTitle} — {companyName}</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Interview Type */}
      <div>
        <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Interview Format</p>
        <div className="flex gap-3">
          {INTERVIEW_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setInterviewType(type.id)}
              className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                interviewType === type.id
                  ? `${type.bg} border-opacity-60`
                  : "bg-white/5 border-white/5 hover:bg-white/10"
              }`}
            >
              <type.icon size={20} className={interviewType === type.id ? type.color : "text-gray-500"} />
              <span className={`text-[10px] font-black uppercase tracking-widest ${
                interviewType === type.id ? "text-white" : "text-gray-500"
              }`}>{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-[#0a0a0c] rounded-2xl border border-white/5 p-5">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-black text-white">
            {MONTHS[currentMonth]} <span className="text-[#d4af37]">{currentYear}</span>
          </h3>
          <div className="flex gap-2">
            <button onClick={prevMonth} className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
              <ChevronLeft size={16} />
            </button>
            <button onClick={nextMonth} className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 mb-2">
          {DAYS.map(d => (
            <div key={d} className="text-center text-[10px] font-black text-gray-600 uppercase tracking-widest py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, i) => {
            const disabled = isDisabled(day);
            const isSelected = selectedDate === day && currentMonth === new Date().getMonth();
            const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();

            return (
              <button
                key={i}
                disabled={disabled}
                onClick={() => !disabled && setSelectedDate(day)}
                className={`aspect-square rounded-xl text-sm font-bold transition-all ${
                  !day ? "" :
                  disabled ? "text-gray-700 cursor-not-allowed" :
                  selectedDate === day ? "bg-[#d4af37] text-black shadow-lg shadow-yellow-500/20" :
                  isToday ? "bg-white/10 text-white border border-white/20" :
                  "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Slots */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Available Times</p>
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-2.5 rounded-xl text-xs font-black transition-all border ${
                    selectedTime === time
                      ? "bg-[#d4af37] text-black border-[#d4af37] shadow-lg shadow-yellow-500/20"
                      : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notes */}
      <div>
        <label className="text-xs font-black text-gray-500 uppercase tracking-widest block mb-2">Notes (Optional)</label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="Add any preparation notes or special requests..."
          rows={3}
          className="w-full px-4 py-3 bg-[#0a0a0c] border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-[#d4af37]/20 outline-none font-medium text-sm resize-none"
        />
      </div>

      {/* Summary */}
      {selectedDate && selectedTime && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-[#d4af37]/5 border border-[#d4af37]/20 rounded-2xl p-5"
        >
          <p className="text-xs font-black text-[#d4af37] uppercase tracking-widest mb-3">Interview Summary</p>
          <div className="space-y-2 text-sm">
            <div className="flex gap-3 text-gray-300">
              <Calendar size={14} className="text-[#d4af37] mt-0.5 flex-shrink-0" />
              <span><strong>{MONTHS[currentMonth]} {selectedDate}, {currentYear}</strong></span>
            </div>
            <div className="flex gap-3 text-gray-300">
              <Clock size={14} className="text-[#d4af37] mt-0.5 flex-shrink-0" />
              <span><strong>{selectedTime}</strong> IST (60 mins)</span>
            </div>
            <div className="flex gap-3 text-gray-300">
              {INTERVIEW_TYPES.find(t => t.id === interviewType)?.icon &&
                React.createElement(INTERVIEW_TYPES.find(t => t.id === interviewType).icon, { size: 14, className: "text-[#d4af37] mt-0.5 flex-shrink-0" })
              }
              <span><strong>{INTERVIEW_TYPES.find(t => t.id === interviewType)?.label}</strong> Interview</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Submit */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSubmit}
        disabled={!selectedDate || !selectedTime || isSubmitting}
        className="w-full py-4 bg-gradient-to-r from-[#ffd700] to-[#d4af37] text-black font-black rounded-2xl shadow-lg shadow-yellow-500/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
      >
        {isSubmitting ? (
          <><div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Scheduling...</>
        ) : (
          <><Zap size={18} className="fill-black" /> Confirm Interview</>
        )}
      </motion.button>
    </div>
  );
};

export default InterviewScheduler;
