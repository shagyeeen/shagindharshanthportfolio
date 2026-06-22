import Header from "@/components/common/Header";

const experiences = [
  {
    company: "Shyne Web Solutions",
    role: "Co-Founder & Tech Lead",
    period: "2025 - Present",
    description: "Driving technical innovation, product architecture, and aesthetic direction. Co-founded Shyne to deliver high-end web applications, custom platforms, and AI tools.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    achievements: [
        "Co-founded Shyne Web Solutions to ship premium digital solutions.",
        "Designed high-performance frontend systems and real-time client applications.",
        "Built interactive custom UI components with Framer Motion for client sites."
    ]
  },
  {
    company: "Freelance",
    role: "Digital Craftsman & Developer",
    period: "2024 - 2025",
    description: "Architected bespoke digital solutions while specializing in high-end video editing and graphic design. Delivered tailor-made assets and responsive web designs.",
    tech: ["Adobe Premiere Pro", "Adobe Photoshop", "React", "Node.js"],
    achievements: [
        "Specialized in Adobe Premiere Pro for high-fidelity video production.",
        "Delivered custom brand design assets and logo designs for startups.",
        "Engineered responsive full-stack websites for international clients."
    ]
  },
  {
    company: "Sri Krishna College of Technology",
    role: "B.Tech IT Student",
    period: "2024 - 2028",
    description: "Pursuing B.Tech in Information Technology. Recognized for exceptional analytical, math, and coding skills.",
    tech: ["Java", "Data Structures", "Algorithms", "DBMS"],
    achievements: [
        "Acquired 'Best Problem Solving Skills' badge inside the department.",
        "Maintained consistent top grades across technical curriculum modules.",
        "Led multiple academic coding hackathons and team projects."
    ]
  },
  {
    company: "Mahatma Montessori School CBSE",
    role: "H.SC Computer Science Student",
    period: "Completed May 2024",
    description: "Finished higher secondary education focusing on computer science, mathematics, and physics.",
    tech: ["C++", "Python", "Computer Science Foundations"],
    achievements: [
        "Excelled in high school coding tournaments and problem solving.",
        "Completed academic project milestones using programming foundations."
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
                      <div className="mt-4 md:mt-0 px-4 py-2 glass-card border-white/5 bg-white/5 text-xs font-mono uppercase tracking-widest text-zinc-500 whitespace-nowrap">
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
