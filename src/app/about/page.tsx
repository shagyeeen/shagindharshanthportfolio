import Header from "@/components/common/Header";

const experiences = [
  {
    company: "Nexus Labs",
    role: "Senior Full Stack Engineer",
    period: "2023 - Present",
    description: "Leading the development of a real-time trading terminal for crypto assets. Implementing high-frequency WebSocket data streams and low-latency UI updates.",
    tech: ["Next.js", "Go", "Redis", "Kafka"]
  },
  {
    company: "Urban Response",
    role: "Full Stack Developer",
    period: "2021 - 2023",
    description: "Architected a cloud-native platform for municipal resource management. Optimized API response times by 40% and improved dashboard loading speed.",
    tech: ["Node.js", "React", "PostgreSQL", "Docker"]
  },
  {
    company: "Freelance / Projects",
    role: "Indie Developer",
    period: "2019 - 2021",
    description: "Built several niche platforms for local businesses and experimental open-source tools for the community.",
    tech: ["Supabase", "React Native", "Tailwind CSS"]
  }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24">
       <Header />
       <div className="grid-bg absolute inset-0 -z-10" />
       
       <article className="max-w-4xl mx-auto">
          <header className="mb-20 space-y-6">
             <h2 className="text-sm font-mono text-accent uppercase tracking-widest text-center md:text-left">Who am I?</h2>
             <h1 className="text-4xl md:text-7xl font-bold tracking-tighter leading-tight text-center md:text-left">
               Translating <span className="font-serif italic font-light italic-text">Vision</span> <br /> 
               Into <span className="gradient-text">Scalable</span> Realities.
             </h1>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32 items-center">
             <div className="aspect-square relative glass-card p-2 border-white/10 bg-white/5 overflow-hidden rounded-[2.5rem]">
               <div className="w-full h-full bg-zinc-900 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-accent-secondary/20 animate-pulse" />
                 <span className="text-6xl font-black text-white/5 italic">SD</span>
               </div>
             </div>
             <div>
               <p className="text-lg text-zinc-400 leading-relaxed mb-6">
                 I&apos;m Shagin Dharshanth, a full-stack engineer and digital product architect with a obsession for clean code and high-performance user experiences. 
               </p>
               <p className="text-lg text-zinc-400 leading-relaxed mb-8">
                 Currently based in Colombo, mapping out the next generation of web applications. I bridge the gap between complex backend systems and pixel-perfect frontends.
               </p>
               <div className="flex gap-4">
                 <button className="btn-primary">Connect Now</button>
                 <button className="btn-secondary">Resume.pdf</button>
               </div>
             </div>
          </section>

          <section className="mb-32">
             <h3 className="text-3xl font-bold mb-16 tracking-tighter border-b border-white/5 pb-4">Professional <span className="font-serif italic text-accent underline underline-offset-8">Background</span></h3>
             <div className="space-y-12">
               <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
                 Starting as a hobbyist coder, I transformed my passion into a professional career focused on high-end SaaS development and real-time enterprise systems. 
                 Current focus: Next.js performance and distributed systems.
               </p>
               <button className="btn-secondary">View Detailed Experience</button>
             </div>
          </section>
       </article>
    </main>
  );
}
