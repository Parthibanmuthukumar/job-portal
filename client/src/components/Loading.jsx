import React from "react";
import { motion } from "framer-motion";
import './Loading.css';

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full bg-[#0a0a0c]"> 
      <div className="loader">
        <div className="box box0"><div></div></div>
        <div className="box box1"><div></div></div>
        <div className="box box2"><div></div></div>
        <div className="box box3"><div></div></div>
        <div className="box box4"><div></div></div>
        <div className="box box5"><div></div></div>
        <div className="box box6"><div></div></div>
        <div className="box box7"><div></div></div>
        <div className="ground"><div></div></div>
      </div>
      
      {/* Branding Text added below the loader */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mt-8 flex flex-col items-center"
      >
        <h2 className="text-2xl font-light tracking-widest text-white uppercase font-primary">
          LEO <span className="bg-gradient-to-r from-[#ffd700] to-[#d4af37] bg-clip-text text-transparent font-bold">Careers</span>
        </h2>
        <p className="text-xs text-[#d4af37] uppercase tracking-[0.3em] font-medium mt-1">
          Powering Your Career
        </p>
      </motion.div>
    </div>
  );
};

export default Loading;