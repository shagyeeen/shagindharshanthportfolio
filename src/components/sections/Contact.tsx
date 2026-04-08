"use client";
 
import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageCircle, Instagram, Linkedin, Github, Code } from "lucide-react";
import Logo from "@/pubilc/logo.png";

export default function Contact() {
  const socials = [
    { name: "GitHub", icon: <Github size={14} />, link: "https://github.com/shagyeeen" },
    { name: "LinkedIn", icon: <Linkedin size={14} />, link: "https://www.linkedin.com/in/shagin-dharshanth/" },
    { name: "LeetCode", icon: <Code size={14} />, link: "https://leetcode.com/u/FiQlSrAb80/" },
    { name: "WhatsApp", icon: <MessageCircle size={14} />, link: "https://wa.me/919360372347" },
    { name: "Instagram", icon: <Instagram size={14} />, link: "https://instagram.com/shagyeeen" }
  ];

  return (
    <section id="contact" className="h-screen max-h-screen flex flex-col justify-between py-12 px-6 md:px-24 bg-[#050505] relative overflow-hidden antialiased border-t border-white/5">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/10 to-transparent" />
      
      {/* Reduced Top Gap */}
      <div className="h-4" />

      <div className="w-full max-w-[1440px] flex-grow flex items-center justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col h-full justify-center"
          >
            <span className="text-[10px] font-black tracking-[0.4em] text-purple-500 uppercase mb-3 block">Terminus</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white italic uppercase mb-6 leading-tight">
               Let's <span className="font-serif non-italic font-light text-zinc-700">Sync</span>.
            </h2>
            
            <div className="space-y-3 mb-8">
              {[
                { icon: <Mail className="text-purple-500" />, label: "Email", value: "shagindharshanthv@gmail.com" },
                { icon: <MapPin className="text-cyan-500" />, label: "Base", value: "Madurai, Coimbatore" },
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.label === "Email" ? `mailto:${item.value}` : "#"}
                  className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/20 hover:bg-white/10 transition-all group"
                >
                   <div className="w-9 h-9 rounded-xl bg-black/50 flex items-center justify-center group-hover:scale-110 transition-transform">{item.icon}</div>
                   <div>
                      <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest mb-1">{item.label}</div>
                      <div className="text-base font-bold text-white tracking-tight">{item.value}</div>
                   </div>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
               {socials.map((social, i) => (
                 <a 
                   key={i} 
                   href={social.link}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-zinc-500 hover:text-white"
                 >
                    {social.icon}
                    <span className="text-[8px] font-black uppercase tracking-widest">{social.name}</span>
                 </a>
               ))}
            </div>
          </motion.div>
 
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <form className="p-7 rounded-[2rem] bg-white/5 border border-white/5 backdrop-blur-3xl space-y-3 relative z-10">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                     <label className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest ml-3">Codename</label>
                     <input type="text" placeholder="your name" className="w-full bg-black/50 border border-white/5 rounded-xl px-5 py-2.5 text-xs focus:outline-none focus:border-purple-500/50 transition-colors text-white" />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest ml-3">Frequency</label>
                     <input type="email" placeholder="name@gmail.com" className="w-full bg-black/50 border border-white/5 rounded-xl px-5 py-2.5 text-xs focus:outline-none focus:border-purple-500/50 transition-colors text-white" />
                  </div>
               </div>
               <div className="space-y-1">
                  <label className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest ml-3">Payload</label>
                  <textarea rows={2} placeholder="Describe your mission..." className="w-full bg-black/50 border border-white/5 rounded-xl px-5 py-2.5 text-xs focus:outline-none focus:border-purple-500/50 transition-colors text-white resize-none" />
               </div>
               <button className="w-full py-3.5 bg-white text-black font-black uppercase text-[9px] tracking-[0.3em] rounded-xl hover:bg-zinc-200 transition-all active:scale-95 flex items-center justify-center gap-3 mt-2">
                  Initiate Connection
                  <Send size={12} />
               </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Tighter Footer */}
      <div className="w-full max-w-[1440px] pt-8 mt-auto border-t border-white/5 group relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4">
            <div className="flex flex-col items-center md:items-start group/title">
               <img src={Logo.src} alt="SHAGIN" className="h-14 md:h-20 w-auto opacity-20 group-hover/title:opacity-40 transition-opacity grayscale invert" />
            </div>
            <div className="flex flex-col items-center md:items-end gap-3">
               <div className="flex gap-5 opacity-40 hover:opacity-100 transition-opacity">
                  {socials.map(social => (
                    <a 
                      key={social.name} 
                      href={social.link} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[8px] font-black uppercase tracking-[0.3em] text-zinc-400 hover:text-white transition-colors"
                    >
                      {social.name}
                    </a>
                  ))}
               </div>
            </div>
        </div>
      </div>

      {/* Decorative Glow background fixed for screen */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[80%] h-40 bg-purple-500/5 blur-[100px] pointer-events-none" />
    </section>
  );
}
