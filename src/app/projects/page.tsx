import Header from "@/components/common/Header";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24">
       <Header />
       <div className="grid-bg absolute inset-0 -z-10" />
       
       <div className="max-w-7xl mx-auto">
         <header className="mb-20">
           <h1 className="text-4xl md:text-8xl font-black tracking-tighter mb-6">Archive of <span className="font-serif italic font-light">Digital</span> <br /> <span className="gradient-text">Explorations</span></h1>
           <p className="text-xl text-zinc-500 max-w-2xl font-medium tracking-tight">
             A collection of my latest works, ranging from enterprise dashboards to experimental WebGL interfaces. 
             Focusing on performance, usability, and modern aesthetic.
           </p>
         </header>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group glass-card border-white/5 bg-black/40 overflow-hidden flex flex-col">
                <div className="aspect-[16/10] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="text-[10px] items-center gap-2 font-mono text-zinc-500 mb-4 uppercase tracking-[0.2em] flex">
                     <span className="w-1 h-1 rounded-full bg-accent" />
                     {project.technologies[0]}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 tracking-tighter group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                    <div className="flex gap-4">
                       <a href={project.liveUrl} className="text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors">Live Demo</a>
                       <a href={project.githubUrl} className="text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors">Source</a>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity">
                      <svg className="w-4 h-4 rotate-[-45deg]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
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
