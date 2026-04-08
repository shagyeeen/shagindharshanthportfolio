"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Cpu, Rocket, Globe, ArrowRight } from "lucide-react";

const Ideology = () => {
  const pillars = [
    {
      icon: <Zap size={20} />,
      title: "Frontend Architecture",
      desc: "Specialized in building responsive, high-performance interfaces that feel alive and disruptive.",
      accent: "text-purple-400",
      border: "hover:border-purple-500/30"
    },
    {
      icon: <Cpu size={20} />,
      title: "Scalable Systems",
      desc: "Engineering solutions designed for growth, seamless UX, and lasting technical excellence.",
      accent: "text-cyan-400",
      border: "hover:border-cyan-500/30"
    },
    {
      icon: <Globe size={20} />,
      title: "Digital Identity",
      desc: "Crafting brands that stand out. Every pixel is intentional, every interaction memorable.",
      accent: "text-emerald-400",
      border: "hover:border-emerald-500/30"
    },
    {
      icon: <Rocket size={20} />,
      title: "Disruptive Vision",
      desc: "Transforming radical concepts into production-ready realities under the Shyne umbrella.",
      accent: "text-amber-400",
      border: "hover:border-amber-500/30"
    },
  ];

  return (
    <section id="shyne" className="min-h-screen flex items-center py-12 px-6 md:px-24 bg-[#050505] relative overflow-hidden antialiased">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-purple-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-start gap-20 lg:gap-32">

          {/* Left — Text Block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full lg:w-[40%] lg:sticky lg:top-32"
          >
            <span className="text-purple-500 font-black tracking-[0.5em] uppercase text-[9px] mb-6 block">
              Proud to be part of
            </span>

            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white italic uppercase leading-none mb-5">
              Shyne<br />
              <span className="text-zinc-700 font-serif font-light non-italic">Collective.</span>
            </h2>

            <p className="text-zinc-500 text-base leading-relaxed mb-6 font-medium">
              A creative force and technical collaborator within{" "}
              <span className="text-white font-bold">Shyne Web Solutions</span>.
              Dedicated to transforming radical concepts into
              high-performance digital realities — bridging design and tech excellence.
            </p>

            <p className="text-zinc-600 text-sm leading-relaxed italic">
              Every project under the Shyne umbrella is crafted with purpose —
              to feel alive, disruptive, and unmistakably premium.
            </p>

            <div className="mt-8 flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex-shrink-0">
                <span className="text-purple-400 font-black text-lg leading-none">1+</span>
                <span className="text-[7px] font-mono text-purple-600 uppercase tracking-widest">yrs</span>
              </div>
              <div>
                <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.3em] mb-0.5">Worker Since 2025</p>
                <p className="text-white font-bold text-sm">Web Developer @ Shyne Web Solutions, <span className="text-purple-400">2025 – Present</span></p>
              </div>
            </div>


          </motion.div>

          {/* Right — Pillars + Preview */}
          <div className="w-full lg:w-[60%] flex flex-col gap-10">


            {/* Shyne Site Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative group rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/10 bg-black"
            >
              {/* Browser chrome */}
              <div className="absolute top-0 left-0 right-0 h-9 bg-zinc-900/90 backdrop-blur-md flex items-center px-4 gap-1.5 z-20 border-b border-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                <div className="ml-4 h-5 w-40 bg-white/5 rounded-full flex items-center px-3 text-[9px] text-zinc-500 font-mono">
                  shyneweb.tech
                </div>
              </div>

              {/* iframe */}
              <div className="aspect-video pt-9 overflow-hidden pointer-events-none group-hover:pointer-events-auto relative">
                <iframe
                  src="https://shyneweb.tech/"
                  className="w-[167%] h-[167%] scale-[0.6] origin-top-left grayscale group-hover:grayscale-0 transition-all duration-700 border-none"
                  title="Shyne Website Preview"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10 opacity-100 group-hover:opacity-30 transition-opacity duration-700" />
              </div>

              {/* Live Site button */}
              <a
                href="https://shyneweb.tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-6 right-6 z-30 flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-md rounded-full border border-white/20 transition-all duration-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 shadow-xl shadow-black/50 group/btn text-xs font-bold uppercase tracking-widest"
              >
                Live Site
                <Rocket size={13} className="group-hover/btn:animate-bounce" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </section>
  );
};

export default Ideology;
