import Header from "@/components/common/Header";

const experiences = [
  {
    company: "Nexus Labs",
    role: "Senior Full Stack Engineer",
    period: "2023 - Present",
    description: "Leading the development of a real-time trading terminal for crypto assets. Implementing high-frequency WebSocket data streams and low-latency UI updates. Specialized in Next.js performance and distributed systems.",
    tech: ["Next.js", "Go", "Redis", "Kafka", "PostgreSQL"],
    achievements: [
        "Reduced latency by 35% using custom hook optimization",
        "Scaled architecture to handle 10k+ concurrent users",
        "Mentored junior developers on TypeScript best practices"
    ]
  },
  {
    company: "Urban Response",
    role: "Full Stack Developer",
    period: "2021 - 2023",
    description: "Architected a cloud-native platform for municipal resource management. Optimized API response times by 40% and improved dashboard loading speed. Built complex data visualization tools for city planners.",
    tech: ["Node.js", "React", "PostgreSQL", "Docker", "AWS"],
    achievements: [
        "Led migration from monolithic to microservices",
        "Integrated real-time GPS tracking for service vehicles",
        "Automated deployment pipelines using GitHub Actions"
    ]
  },
  {
    company: "Freelance",
    role: "Software Consultant",
    period: "2019 - 2021",
    description: "Built several niche platforms for local businesses and experimental open-source tools. Focused on rapid prototyping and user-centric design.",
    tech: ["Supabase", "React Native", "Tailwind CSS", "Firebase"],
    achievements: [
        "Delivered 10+ projects within tight deadlines",
        "Increased client sales by 25% through UX improvements",
        "Contributed to major open-source UI libraries"
    ]
  }
];

export default function ExperiencePage() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24">
       <Header />
       <div className="grid-bg absolute inset-0 -z-10" />
       
       <div className="max-w-4xl mx-auto">
          <header className="mb-24 text-center">
             <h4 className="text-sm font-mono text-accent uppercase tracking-[0.3em] mb-6">Career Path</h4>
             <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
                Building <span className="font-serif italic font-light italic-text">Legacy</span> <br /> <span className="gradient-text">One Commit</span> At A Time.
             </h1>
          </header>

          <div className="relative border-l border-white/5 pl-8 md:pl-16 space-y-32 py-8">
             {/* Timeline Accent */}
             <div className="absolute top-0 left-[-1px] w-[2px] h-full bg-gradient-to-b from-accent/50 via-white/5 to-transparent shadow-[0_0_15px_rgba(59,130,246,0.3)]" />

             {experiences.map((exp, i) => (
                <div key={i} className="relative group">
                   {/* Marker */}
                   <div className="absolute left-[-33px] md:left-[-65px] top-4 w-4 h-4 rounded-full bg-black border-2 border-accent transition-transform group-hover:scale-150 group-hover:bg-accent ring-8 ring-accent/10" />
                   
                   <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
                      <div>
                         <h3 className="text-3xl font-black tracking-tight mb-2">{exp.company}</h3>
                         <p className="text-xl font-serif italic text-zinc-400">{exp.role}</p>
                      </div>
                      <div className="mt-4 md:mt-0 px-4 py-2 glass-card border-white/5 bg-white/5 text-xs font-mono uppercase tracking-widest text-zinc-500">
                         {exp.period}
                      </div>
                   </div>

                   <p className="text-zinc-400 text-lg leading-relaxed mb-8 max-w-2xl font-medium tracking-tight">
                      {exp.description}
                   </p>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div>
                         <div className="text-[10px] items-center gap-2 font-mono text-zinc-600 mb-6 uppercase tracking-[0.2em] flex mb-4">
                            <span className="w-1.5 h-[2px] bg-accent" />
                            Core Impact
                         </div>
                         <ul className="space-y-4">
                            {exp.achievements.map((ach, j) => (
                               <li key={j} className="flex gap-4 text-sm text-zinc-500">
                                  <span className="text-accent">→</span>
                                  {ach}
                               </li>
                            ))}
                         </ul>
                      </div>
                      <div>
                         <div className="text-[10px] items-center gap-2 font-mono text-zinc-600 mb-6 uppercase tracking-[0.2em] flex mb-4">
                             <span className="w-1.5 h-[2px] bg-accent-secondary" />
                             Tech Stack
                         </div>
                         <div className="flex flex-wrap gap-2">
                            {exp.tech.map(t => (
                               <span key={t} className="px-3 py-1 bg-zinc-900 border border-white/5 rounded-lg text-[10px] font-mono lowercase text-zinc-400 group-hover:border-accent group-hover:text-white transition-all">
                                  {t}
                               </span>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </main>
  );
}
