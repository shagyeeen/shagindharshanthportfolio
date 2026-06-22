"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { GraduationCap, BookOpen, MapPin, Laptop, Rocket } from "lucide-react";

const Journey = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate horizontal movement: move from 0 to -75% (approx for 4 cards)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  
  // Progress line width
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const springWidth = useSpring(lineWidth, { stiffness: 100, damping: 30 });

  const experiences = [
    {
      type: "SCHOOLINGS",
      title: "H.SC Computer Science",
      org: "Mahatma Montessori School CBSE",
      location: "Madurai, India",
      date: "May 2024",
      desc: "Known for exceptional problem-solving skills and active participation in coding competitions and tech events.",
      icon: <GraduationCap size={24} />,
      color: "from-blue-500/20 to-transparent",
      accent: "text-blue-400",
      bg: "bg-blue-500"
    },
    {
      type: "COLLEGE",
      title: "B.Tech (IT)",
      org: "Sri Krishna College of Technology",
      location: "Coimbatore, India",
      date: "2024 — 2028",
      desc: "Achieved Best Problem Solving Skills with consistent top grades. Known for outstanding performance in core technical subjects.",
      icon: <BookOpen size={24} />,
      color: "from-purple-500/20 to-transparent",
      accent: "text-purple-400",
      bg: "bg-purple-500"
    },
    {
      type: "FREELANCE",
      title: "Freelancer",
      org: "Digital Craftsmanship",
      location: "Global / Remote",
      date: "2024 — 2025",
      desc: "Architecting bespoke digital solutions while specializing in high-end video and photo editing. Expert in Adobe Premiere Pro and Photoshop.",
      icon: <Laptop size={24} />,
      color: "from-cyan-500/20 to-transparent",
      accent: "text-cyan-400",
      bg: "bg-cyan-500"
    },
    {
      type: "CO-FOUNDER",
      title: "Co-Founder",
      org: "Shyne Web Solutions",
      location: "Shyne Hub",
      date: "2025 — Present",
      desc: "Driving technical innovation and strategic direction at Shyne into disruptive realities.",
      icon: <Rocket size={24} />,
      color: "from-emerald-500/20 to-transparent",
      accent: "text-emerald-400",
      bg: "bg-emerald-500"
    }
  ];

  return (
    <section ref={containerRef} id="journey" className="relative h-[400vh] bg-[#050505] antialiased scroll-mt-20">
      <div className="sticky top-0 h-screen flex flex-col justify-center pt-20 overflow-hidden">
        {/* Header Background Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-5">
           <h2 className="text-[20vw] font-black italic uppercase tracking-tighter leading-none text-zinc-500">Journey</h2>
        </div>

        <div className="relative px-6 md:px-24 z-10 w-full mb-20 text-center">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white italic uppercase leading-none">
              My <span className="text-zinc-600">Journey</span>
            </h2>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="relative overflow-visible">
          <motion.div 
            style={{ x }}
            className="flex items-start gap-12 md:gap-32 pl-[15vw] pr-[15vw]"
          >
            {/* Horizontal Progress Line under cells */}
            <div className="absolute top-[22px] left-0 right-0 h-[2px] bg-zinc-900 z-0">
               <motion.div 
                 style={{ width: springWidth }}
                 className="h-full bg-gradient-to-r from-purple-500 via-cyan-500 to-emerald-500 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
               />
            </div>

            {experiences.map((exp, i) => (
              <div key={i} className="relative flex-shrink-0 w-[85vw] md:w-[450px]">
                {/* Node */}
                <div className="relative z-10 mb-16">
                   <div className="w-12 h-12 rounded-2xl bg-black border border-zinc-800 flex items-center justify-center shadow-2xl">
                      <div className={`${exp.accent} transform group-hover:scale-110 transition-transform`}>
                         {exp.icon}
                      </div>
                   </div>
                   {/* Date label pinned to node */}
                   <div className="absolute top-14 left-0 text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-widest whitespace-nowrap">
                      {exp.date}
                   </div>
                </div>

                {/* Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  className="group"
                >
                  <div className={`p-10 rounded-[2.5rem] bg-gradient-to-br ${exp.color} border border-white/5 hover:border-white/10 transition-all relative overflow-hidden backdrop-blur-md`}>
                     <div className={`absolute -top-6 -right-6 ${exp.accent} opacity-10 transform group-hover:scale-125 transition-transform duration-700`}>
                        {React.cloneElement(exp.icon, { size: 150, strokeWidth: 0.5 })}
                     </div>

                     <div className="relative z-10">
                        <div className={`text-[9px] uppercase font-black tracking-[0.4em] mb-4 ${exp.accent}`}>{exp.type}</div>
                        <h3 className="text-3xl font-black tracking-tight text-white mb-2 italic uppercase">{exp.title}</h3>
                        <div className="flex flex-col gap-1 mb-6">
                           <div className="text-zinc-400 font-bold uppercase text-[10px] tracking-widest">{exp.org}</div>
                           <div className="flex items-center gap-1 text-zinc-600 font-mono text-[9px] uppercase tracking-widest italic">
                             <MapPin size={10} /> {exp.location}
                           </div>
                        </div>
                        <p className="text-base text-zinc-500 leading-relaxed font-medium italic tracking-tight">{exp.desc}</p>
                     </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
