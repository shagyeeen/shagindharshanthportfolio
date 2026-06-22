import Header from "@/components/common/Header";

const experiences = [
  {
    company: "Shyne Web Solutions",
    role: "Co-Founder & Tech Lead",
    period: "2025 - Present",
    description: "Driving technical innovation, product architecture, and aesthetic direction. Shipping high-performance and beautiful web solutions for clients.",
    tech: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"]
  },
  {
    company: "Freelance / Projects",
    role: "Digital Craftsman & Developer",
    period: "2024 - 2025",
    description: "Architected bespoke digital solutions while specializing in high-end video and photo editing. Expert in Adobe Premiere Pro and Photoshop.",
    tech: ["React", "Node.js", "Premiere Pro", "Photoshop"]
  },
  {
    company: "Sri Krishna College of Technology",
    role: "B.Tech IT Student",
    period: "2024 - 2028",
    description: "B.Tech Information Technology student. Recognized for exceptional problem solving skills and maintaining consistent top grades.",
    tech: ["Data Structures", "Java", "Web Technologies"]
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
                 I&apos;m Shagin Dharshanth, a co-founder of Shyne Web Solutions and developer with an obsession for clean code, high-performance web products, and modern aesthetics.
               </p>
               <p className="text-lg text-zinc-400 leading-relaxed mb-8">
                 Currently based in Coimbatore/Madurai, mapping out high-performance web applications under the Shyne umbrella. I bridge the gap between design and engineering.
               </p>
               <div className="flex gap-4">
                 <a href="#contact" className="btn-primary flex items-center justify-center">Connect Now</a>
                 <a href="/resume.pdf" download className="btn-secondary flex items-center justify-center">Resume.pdf</a>
               </div>
             </div>
          </section>
 
          <section className="mb-32">
             <h3 className="text-3xl font-bold mb-16 tracking-tighter border-b border-white/5 pb-4">Professional <span className="font-serif italic text-accent underline underline-offset-8">Background</span></h3>
             <div className="space-y-12">
               <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
                 Starting as a passionate programmer, I co-founded Shyne Web Solutions to build premium-grade websites, custom apps, and AI solutions that stand out.
               </p>
               <a href="/experience" className="btn-secondary inline-block">View Detailed Experience</a>
             </div>
          </section>
       </article>
    </main>
  );
}
