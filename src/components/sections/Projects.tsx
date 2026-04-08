"use client";
 
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, ExternalLink, Layers, ArrowRight } from "lucide-react";

export default function Projects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Map vertical scroll (0 to 1) to horizontal translation (-150% to 0)
  // Shift further for the 5th "View All" card
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-150%"]);

  const projects = [
    {
      title: "UrbanNova.AI",
      category: "AI / Urban Tech",
      desc: "AI-powered urban planning and city intelligence platform that analyzes data to surface smart, actionable city insights.",
      tech: ["React", "Gemini AI", "Node.js", "Tailwind"],
      link: "https://urbanguard-ai.vercel.app/",
      git: "https://github.com/shagyeeen/UrbanNova.AI",
      accent: "from-purple-500/20 to-transparent"
    },
    {
      title: "GuideWell AI",
      category: "Environment / AI",
      desc: "Groundwater intelligence chatbot powered by a uniquely trained LLM to analyze and predict water table patterns.",
      tech: ["Next.js", "Gemini AI", "Supabase", "Framer"],
      link: "https://github.com/shagyeeen/GuideWell-AI",
      git: "https://github.com/shagyeeen/GuideWell-AI",
      accent: "from-cyan-500/20 to-transparent"
    },
    {
      title: "Strangr",
      category: "Social / Developer Tool",
      desc: "A mysterious and elite platform for developers to connect, share anonymous insights, and build together through an immersive UI.",
      tech: ["Next.js", "Framer", "Tailwind", "Resend"],
      link: "https://strangr-shy.vercel.app/",
      git: "https://github.com/shagyeeen/Strangr-Backend",
      accent: "from-emerald-500/20 to-transparent"
    },
    {
      title: "AcademicIntel",
      category: "Ed-Tech / Platform",
      desc: "Comprehensive student platform to track academics, analyse performance data, and boost learning efficiency.",
      tech: ["React", "Node.js", "PostgreSQL", "Recharts"],
      link: "https://github.com/shagyeeen/AcademicIntel",
      git: "https://github.com/shagyeeen/AcademicIntel",
      accent: "from-amber-500/20 to-transparent"
    }
  ];

  return (
    <section ref={targetRef} id="work" className="relative h-[300vh] bg-[#050505] scroll-mt-24">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-36 pb-12">
        {/* Background Decorative Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/[0.01] tracking-tighter uppercase select-none pointer-events-none italic">
          Featured
        </div>

        <div className="px-6 md:px-24 mb-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white italic uppercase leading-[1.1]">
            Selective <span className="font-serif italic font-light text-zinc-700 underline decoration-purple-500/30 underline-offset-[8px]">Works</span>.
          </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-6 px-6 md:px-24">
          {projects.map((project, i) => (
            <div 
               key={i}
               className={`flex-shrink-0 w-[85vw] md:w-[40vw] p-10 rounded-[2.5rem] bg-gradient-to-br ${project.accent} border border-white/5 relative overflow-hidden transition-all hover:border-white/20 duration-500 group min-h-[50vh] flex flex-col justify-between`}
            >
               {/* Controls */}
               <div className="absolute top-0 right-0 p-8 flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 duration-500 z-20">
                    <a 
                      href={project.git} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 glass-card rounded-xl flex items-center justify-center hover:bg-white/10 transition-all hover:scale-110 shadow-2xl backdrop-blur-xl"
                    >
                       <Github size={18} className="text-white" />
                    </a>
                    <a 
                      href={project.link} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 glass-card rounded-xl flex items-center justify-center hover:bg-white/10 transition-all hover:scale-110 shadow-2xl backdrop-blur-xl"
                    >
                       <ExternalLink size={18} className="text-white" />
                    </a>
               </div>

               <div className="flex flex-col gap-8 items-start relative z-10 h-full">
                  <span className="text-[10px] font-black tracking-[0.4em] text-zinc-500 uppercase flex items-center gap-2 bg-white/5 py-1.5 px-4 rounded-full border border-white/5 w-fit">
                    <Layers size={10} className="text-purple-500" />
                    {project.category}
                  </span>
                  
                  <div className="space-y-4">
                    <h3 className="text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter group-hover:text-purple-400 transition-colors duration-500 leading-none">
                      {project.title}
                    </h3>
                    <div className="w-12 h-1 bg-purple-500/50 rounded-full group-hover:w-24 transition-all duration-700" />
                  </div>

                  <p className="text-lg text-zinc-400 leading-relaxed font-medium italic md:max-w-[95%]">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-6">
                        {project.tech.map((skill, j) => (
                           <span key={j} className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest bg-zinc-900/80 py-2 px-5 rounded-xl border border-white/5 group-hover:text-zinc-300 transition-colors">
                             {skill}
                           </span>
                        ))}
                  </div>
               </div>
            </div>
          ))}

          {/* View All Projects Card */}
          <a 
            href="https://github.com/shagyeeen"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 w-[85vw] md:w-[30vw] p-10 rounded-[2.5rem] bg-gradient-to-br from-zinc-900/10 to-transparent border-2 border-dashed border-white/5 group hover:border-purple-500/30 hover:bg-zinc-900/20 transition-all duration-700 min-h-[50vh] flex flex-col items-center justify-center text-center gap-8 relative overflow-hidden"
          >
            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-3xl bg-zinc-900 border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-purple-500/10 group-hover:border-purple-500/20 transition-all duration-700">
                <Github size={40} className="text-zinc-700 group-hover:text-purple-500 transition-colors duration-700" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">View Full Archive</h3>
                <p className="text-sm text-zinc-500 font-medium italic">20+ Repos & Contributions</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-purple-500/50 group-hover:text-purple-500 transition-all">
                Github Profile <ArrowRight size={12} />
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.01] uppercase select-none pointer-events-none group-hover:text-purple-500/[0.02] transition-colors duration-1000">
              GIT
            </div>
          </a>

          {/* End Spacer */}
          <div className="flex-shrink-0 w-[20vw]" />
        </motion.div>

        {/* Improved Progress Container */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 group">
          <div className="flex items-center gap-4 bg-zinc-900/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/5 shadow-2xl">
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Start</span>
            <div className="h-[2px] w-48 bg-zinc-800 rounded-full relative overflow-hidden">
               <motion.div 
                style={{ scaleX: scrollYProgress }} 
                className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 origin-left"
               />
            </div>
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">End</span>
          </div>
          <div className="text-[8px] font-mono text-zinc-700 uppercase tracking-[0.5em] group-hover:text-purple-500/50 transition-colors duration-500 animate-pulse">
            Scroll Projects
          </div>
        </div>
      </div>
    </section>
  );
}
