import Header from "@/components/common/Header";
import { Search, Tag } from "lucide-react";

export default function BlogPage() {
  const posts = [
    {
      title: "Optimizing Next.js 15 for Sub-second Core Web Vitals",
      excerpt: "A deep dive into server actions, partial pre-rendering, and the new caching mechanisms in Next.js 15.",
      date: "Oct 24, 2024",
      readTime: "8 min read",
      category: "Performance"
    },
    {
      title: "The Future of Full-Stack Architecture",
      excerpt: "Explaining how we moved from monolithic structures to distributed systems and what it means for small teams.",
      date: "Oct 12, 2024",
      readTime: "12 min read",
      category: "Architecture"
    }
  ];

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 md:px-24">
       <Header />
       <div className="grid-bg absolute inset-0 -z-10" />

       <div className="max-w-4xl mx-auto">
          <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
             <div className="max-w-2xl">
                <h4 className="text-sm font-mono text-accent uppercase tracking-widest mb-6">Thoughts</h4>
                <h1 className="text-4xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
                   Editorial <br /> <span className="font-serif italic font-light italic-text">Insights</span>.
                </h1>
                <p className="text-xl text-zinc-500 font-medium leading-relaxed tracking-tight">
                  Documenting my journey through the complex world of software engineering, design, and product building.
                </p>
             </div>
             <div className="relative group flex items-center justify-center p-4 glass-card border-white/10 bg-white/5 h-20 w-20 rounded-[2rem] hover:w-64 transition-all duration-500">
                <Search className="w-6 h-6 text-zinc-500 group-hover:text-accent transition-colors" />
                <input placeholder="Search articles..." className="opacity-0 group-hover:opacity-100 bg-transparent border-none text-white focus:outline-none ml-4 transition-opacity duration-300 w-0 group-hover:w-full" />
             </div>
          </header>

          <div className="space-y-32">
             {posts.map((post, i) => (
                <div key={i} className="group relative border-b border-white/5 pb-16 last:border-0">
                   <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
                      <div className="md:w-1/4 font-mono text-[10px] text-zinc-500 uppercase tracking-[0.4em] pt-2">
                         {post.date}
                      </div>
                      <div className="md:w-3/4">
                         <div className="flex items-center gap-3 mb-6">
                            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono text-accent uppercase tracking-widest">{post.category}</span>
                            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest flex items-center gap-2">
                               <Tag className="w-3 h-3" />
                               {post.readTime}
                            </span>
                         </div>
                         <h3 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6 group-hover:text-accent transition-colors leading-tight">{post.title}</h3>
                         <p className="text-lg text-zinc-400 font-medium leading-relaxed mb-8 max-w-2xl">
                           {post.excerpt}
                         </p>
                         <button className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest group-hover:gap-6 transition-all duration-300">
                            Read Article
                            <div className="w-12 h-[1px] bg-white group-hover:bg-accent transition-colors" />
                         </button>
                      </div>
                   </div>
                </div>
             ))}
          </div>

          <section className="mt-32 p-12 glass-card border-white/10 bg-gradient-to-br from-accent/10 to-transparent flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
             <div>
                <h3 className="text-3xl font-bold mb-3 tracking-tight">Stay updated.</h3>
                <p className="text-zinc-500 font-medium">Join 2,000+ developers receiving monthly engineering insights.</p>
             </div>
             <div className="flex gap-4 w-full md:w-auto">
                <input className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-accent w-full md:w-64" placeholder="email@example.com" />
                <button className="btn-primary whitespace-nowrap">Join In</button>
             </div>
          </section>
       </div>
    </main>
  );
}
