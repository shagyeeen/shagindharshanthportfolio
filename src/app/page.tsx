import Header from "@/components/common/Header";
import Hero from "@/components/sections/Hero";
import Journey from "@/components/sections/Journey";
import ShyneSection from "@/components/sections/ShyneSection";
import Ideology from "@/components/sections/Ideology";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import VerticalNav from "@/components/common/VerticalNav";

export default function Home() {
  return (
    <main className="relative bg-[#050505] text-white selection:bg-purple-500/30">
      <Header />
      <VerticalNav />
      
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-cyan-600/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <Hero />
      <ShyneSection />
      <Ideology />
      <Journey />
      <Projects />
      <Contact />
      
    </main>
  );
}
