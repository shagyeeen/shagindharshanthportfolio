"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Globe, ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-24 md:pt-32 pb-20 px-6 overflow-hidden bg-[#050505]">
      {/* Background Grid & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center max-w-6xl relative z-10"
      >
        <h1 className="text-[12vw] md:text-[min(10vw,8rem)] font-black tracking-[-0.04em] leading-[0.8] mb-4 text-white uppercase italic text-center w-full">
          SHAGIN <br />
          <span className="font-serif font-light text-zinc-600 non-italic tracking-tight uppercase block -mt-[2vw]">Dharshanth</span>
        </h1>

        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[10px] font-mono font-black uppercase tracking-[0.5em] text-zinc-600 mb-8 block hover:text-purple-500 transition-colors cursor-default text-center"
        >
          Call me Shagyeeen
        </motion.span>

        <div className="max-w-xl mb-10 space-y-4">
          <p className="text-lg md:text-[1.4rem] text-zinc-400 font-light italic font-serif leading-relaxed tracking-wide">
            "A designer who <span className="text-white non-italic font-sans font-bold">judges a book by its cover</span>—because if a cover doesn't impress you, what else could?"
          </p>
          <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest bg-white/5 py-2.5 px-6 rounded-2xl inline-block border border-white/5">
            Co-Founder of <a href="https://shyneweb.tech/" target="_blank" rel="noopener noreferrer" className="text-purple-500 font-black hover:text-purple-400 transition-colors uppercase">SHYNE Web Solutions</a>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href="#work" className="px-7 py-3.5 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-[9px] flex items-center gap-3 hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/5">
            Explore Work
            <ArrowRight size={14} strokeWidth={3} />
          </a>
          
          <a href="#contact" className="px-7 py-3.5 bg-zinc-900 text-white border border-white/10 rounded-2xl font-black uppercase tracking-widest text-[9px] flex items-center gap-3 hover:bg-zinc-800 transition-all hover:scale-105 active:scale-95">
             Get In Touch
             <Globe size={14} />
          </a>
        </div>
      </motion.div>

      {/* Decorative Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-purple-600/5 rounded-full blur-[160px] -z-10 pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] bg-cyan-600/5 rounded-full blur-[120px] -z-10 animate-pulse pointer-events-none" />


    </section>
  );
};

export default Hero;
