"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Film, Sparkles, Layers, MapPin, Calendar } from "lucide-react";

const About = () => {
  const skills = [
    { icon: <Code2 size={18} />, label: "Full Stack Dev", accent: "text-purple-400" },
    { icon: <Film size={18} />, label: "Video Editing", accent: "text-cyan-400" },
    { icon: <Sparkles size={18} />, label: "AI Builder", accent: "text-emerald-400" },
    { icon: <Layers size={18} />, label: "UI / UX", accent: "text-amber-400" },
  ];

  const stats = [
    { value: "4+", label: "Projects Shipped" },
    { value: "2+", label: "Years Experience" },
    { value: "∞", label: "Lines of Code" },
  ];

  return (
    <section id="about" className="min-h-screen flex items-center py-12 px-6 md:px-24 bg-[#0a0a0a] relative overflow-hidden antialiased">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute top-1/2 right-0 w-[40vw] h-[40vw] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-28">

          {/* Left — Visual Identity Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full lg:w-[38%] flex-shrink-0"
          >
            {/* Profile Card */}
            <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-purple-500/10 to-cyan-500/5 border border-white/8 p-8 md:p-10 group">
              {/* Abstract background name */}
              <div className="absolute -top-4 -right-4 text-[9rem] font-black italic tracking-tighter text-white opacity-[0.03] leading-none pointer-events-none select-none">
                SD
              </div>

              {/* Name block */}
              <div className="relative z-10 mb-8">
                <div className="text-[10px] font-black tracking-[0.5em] uppercase text-purple-500 mb-4">About</div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white italic uppercase leading-none">
                  Shagin<br />
                  <span className="text-zinc-600 font-serif font-light non-italic">Dharshanth</span>
                </h2>
              </div>

              {/* Location & Status */}
              <div className="relative z-10 flex flex-col gap-2 mb-8">
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-mono uppercase tracking-widest">
                  <MapPin size={11} />
                  Coimbatore, India
                </div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest">
                  <Calendar size={11} className="text-emerald-500" />
                  <span className="text-emerald-400">Available for work</span>
                </div>
              </div>

              {/* Skills chips */}
              <div className="relative z-10 flex flex-wrap gap-3">
                {skills.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/8 rounded-full text-[10px] font-bold uppercase tracking-widest group/chip hover:border-white/20 transition-all"
                  >
                    <span className={s.accent}>{s.icon}</span>
                    <span className="text-zinc-400">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="relative z-10 mt-10 pt-8 border-t border-white/5 grid grid-cols-3 gap-4">
                {stats.map((st, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-black text-white italic mb-1">{st.value}</div>
                    <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="w-full lg:w-[62%]"
          >
            <span className="text-zinc-600 font-mono tracking-[0.4em] uppercase text-[9px] mb-6 block">Who is Shagin</span>

            <h3 className="text-3xl md:text-4xl font-black tracking-tighter text-white italic uppercase mb-6 leading-tight">
              Builder. Creator.<br />
              <span className="text-zinc-600 font-serif font-light non-italic">Problem Solver.</span>
            </h3>

            <div className="space-y-4 text-zinc-500 text-[15px] leading-relaxed font-regular">
              <p>
                Shagin Dharshanth is a <span className="text-white font-bold">B.Tech (IT) student</span> at Sri Krishna College of Technology, Coimbatore — driven by a passion for building digital experiences that are as technically sound as they are visually striking.
              </p>
              <p>
                With a background spanning{" "}
                <span className="text-purple-400 font-bold">full-stack development</span>,{" "}
                <span className="text-cyan-400 font-bold">video editing</span>, and{" "}
                <span className="text-emerald-400 font-bold">graphic design</span>, the approach covers both the engineering and aesthetic layers. Specialised in Premiere Pro and AI Building.
              </p>
              <p>
                Known across academic circles for <span className="text-white font-bold">exceptional problem-solving</span> and consistent top performance — the same rigor that powers every line of code.
              </p>
              <p>
                Currently a{" "}
                <a href="#shyne" className="text-purple-400 hover:text-purple-300 font-bold transition-colors underline decoration-purple-500/30 underline-offset-4">
                  Web Developer at Shyne Web Solutions
                </a>.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="#journey"
                className="px-7 py-3.5 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 shadow-2xl"
              >
                See My Journey
              </a>
              <a
                href="#work"
                className="px-7 py-3.5 bg-zinc-900 text-white border border-white/10 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-zinc-800 transition-all hover:scale-105 active:scale-95"
              >
                View Projects
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
