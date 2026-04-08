"use client";

import Header from "@/components/common/Header";
import { skills } from "@/lib/data";
import { motion } from "framer-motion";

export default function SkillsPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24">
       <Header />
       <div className="grid-bg absolute inset-0 -z-10" />
       
       <div className="max-w-7xl mx-auto">
          <header className="mb-24">
             <h4 className="text-sm font-mono text-accent uppercase tracking-widest mb-6">Expertise</h4>
             <h1 className="text-4xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
                My <span className="font-serif italic font-light italic-text">Lethal</span> <br /> <span className="gradient-text">Tech Armor</span>.
             </h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {Object.entries(skills).map(([category, items], idx) => (
                <motion.div 
                   key={category}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: idx * 0.1 }}
                   className="glass-card p-10 border-white/5 bg-black/40 flex flex-col items-start hover:border-accent/40 transition-all duration-500"
                >
                   <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8">
                      <div className="w-4 h-4 rounded-full bg-accent animate-pulse" />
                   </div>
                   <h3 className="text-xl font-bold uppercase tracking-widest mb-6 text-zinc-500">{category}</h3>
                   <div className="space-y-4 w-full">
                      {items.map((skill) => (
                         <div key={skill} className="flex flex-col gap-2">
                            <div className="flex justify-between items-end">
                               <span className="text-sm font-bold tracking-tight">{skill}</span>
                               <span className="text-[10px] font-mono text-zinc-600">Level: Expert</span>
                            </div>
                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                               <motion.div 
                                  initial={{ width: 0 }}
                                  whileInView={{ width: "85%" }}
                                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                                  className="h-full bg-gradient-to-r from-accent to-accent-secondary"
                                />
                            </div>
                         </div>
                      ))}
                   </div>
                </motion.div>
             ))}
          </div>

          <section className="mt-32 glass-card p-12 border-white/5 bg-zinc-950/40 text-center">
             <h4 className="text-2xl font-bold mb-6 italic font-serif">Always <span className="text-accent underline underline-offset-8">Evolving</span>.</h4>
             <p className="text-zinc-500 max-w-2xl mx-auto leading-relaxed">
               I spend my weekends exploring zero-knowledge proofs, decentralized storage, and a11y standards. 
               The landscape changes fast, so I stay ahead by building things that matter.
             </p>
          </section>
       </div>
    </main>
  );
}
