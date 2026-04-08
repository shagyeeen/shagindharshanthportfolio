import Header from "@/components/common/Header";
import { Coffee, Mail, Instagram, Linkedin, Github } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24">
       <Header />
       <div className="grid-bg absolute inset-0 -z-10" />
       
       <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24">
          <div className="lg:w-1/2 flex flex-col justify-center">
             <h4 className="text-sm font-mono text-accent uppercase tracking-widest mb-6">Contact</h4>
             <h1 className="text-4xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
               Let&apos;s Build <br /> <span className="font-serif italic font-light italic-text">Digital</span> <br /> <span className="gradient-text">Masterpieces</span>.
             </h1>
             <p className="text-xl text-zinc-500 mb-12 max-w-lg font-medium leading-relaxed">
               I&apos;m currently available for freelance projects and full-time opportunities. 
               Feel free to reach out via the form or any of my social channels.
             </p>

             <div className="flex flex-col gap-6">
                {[
                  { name: "Email", value: "shagin@example.com", icon: <Mail className="w-5 h-5" /> },
                  { name: "LinkedIn", value: "@shagintsx", icon: <Linkedin className="w-5 h-5" /> },
                  { name: "GitHub", value: "shagin-d", icon: <Github className="w-5 h-5" /> },
                  { name: "Instagram", value: "@shagin_v4", icon: <Instagram className="w-5 h-5" /> }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6 group cursor-pointer shadow-none">
                     <div className="w-12 h-12 glass-card flex items-center justify-center border-white/5 bg-white/5 group-hover:scale-110 transition-transform">
                        {item.icon}
                     </div>
                     <div>
                        <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest transition-colors group-hover:text-accent ">{item.name}</div>
                        <div className="text-lg font-bold group-hover:underline underline-offset-4 decoration-accent tracking-tighter">{item.value}</div>
                     </div>
                  </div>
                ))}
             </div>
          </div>

          <div className="lg:w-1/2">
             <div className="glass-card p-12 border-white/10 bg-black/40 flex flex-col gap-8 shadow-2xl relative overflow-hidden group">
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] -z-10 group-hover:bg-accent/20 transition-colors" />
                
                <h3 className="text-3xl font-bold tracking-tighter mb-4">Send a Message</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                      <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest ml-1">Full Name</label>
                      <input className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white hover:border-white/20 transition-colors focus:border-accent focus:outline-none" placeholder="John Doe" />
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest ml-1">Email</label>
                      <input className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white hover:border-white/20 transition-colors focus:border-accent focus:outline-none" placeholder="john@example.com" />
                   </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest ml-1">Subject</label>
                    <input className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white hover:border-white/20 transition-colors focus:border-accent focus:outline-none" placeholder="Project Inquiry" />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest ml-1">Message</label>
                    <textarea rows={5} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-white hover:border-white/20 transition-colors focus:border-accent focus:outline-none resize-none" placeholder="Let's build something cool..." />
                </div>

                <button className="btn-primary w-full py-5 text-lg font-bold flex items-center justify-center gap-3">
                  Shoot Message
                  <Coffee className="w-5 h-5 animate-bounce" />
                </button>
             </div>
          </div>
       </div>
    </main>
  );
}
