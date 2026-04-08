"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Download, Menu, X, ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import logoImg from "../../pubilc/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Shyne", href: "#shyne" },
    { name: "Journey", href: "#journey" },
    { name: "Work", href: "#work" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header 
      className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(98%,1440px)] transition-all duration-500",
        isScrolled ? "top-2" : "top-6"
      )}
    >
      <div className="bg-black/30 backdrop-blur-2xl px-6 py-3 flex items-center justify-between border border-white/5 rounded-3xl shadow-2xl shadow-black/50">
        <div className="flex items-center gap-6">
          <Link href="/" className="group flex items-center">
            <img 
              src={logoImg.src} 
              alt="Shagin" 
              className="h-10 md:h-12 w-auto invert hover:opacity-80 transition-all duration-500"
            />
          </Link>
        </div>

        <nav className="hidden md:flex items-center justify-center flex-1 mx-12 gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-all transform hover:scale-110 active:scale-95"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a 
            href="/resume.pdf" 
            download
            className="hidden sm:flex items-center gap-2 px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
          >
            Resume
            <Download className="w-3 h-3" />
          </a>
          
          <button 
            className="md:hidden p-2 text-zinc-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-black/80 backdrop-blur-3xl rounded-3xl border border-white/5 p-8 flex flex-col gap-6 md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
           {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-bold italic tracking-tighter text-zinc-200 hover:text-purple-400 flex items-center justify-between group"
            >
              {link.name}
              <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
            </Link>
          ))}
          <a 
            href="/resume.pdf" 
            download
            className="mt-4 flex items-center justify-center gap-3 w-full py-4 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-xs"
          >
            Download Resume <Download size={16} />
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
