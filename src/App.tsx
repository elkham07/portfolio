import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Terminal, Shield, ArrowUpRight, Zap, Menu, X, Code } from "lucide-react";
import Hero from "./components/Hero";
import FeaturedProject from "./components/FeaturedProject";
import About from "./components/About";
import HowIWork from "./components/HowIWork";
import ContactForm from "./components/ContactForm";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Effect to add backdrop-blur to header on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600/30 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* Decorative Subtle Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-[0.3]" />
      
      {/* Header Navigation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "py-4 bg-slate-950/85 backdrop-blur-md border-b border-slate-900" 
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* Logo / Personal Brand */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold font-display group-hover:bg-blue-500 transition-colors">
              E
            </div>
            <div className="text-left">
              <span className="font-display font-bold text-white text-md tracking-tight block uppercase">
                Elkham Mamedov
              </span>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                Technical Partner
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("featured-project")}
              className="text-xs font-mono font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              Featured Case
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-xs font-mono font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("how-i-work")}
              className="text-xs font-mono font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              How I Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-blue-400 font-semibold transition-colors flex items-center gap-1 cursor-pointer"
            >
              Request Concept
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </nav>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle Mobile Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Overlay */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden fixed top-[72px] left-0 right-0 bg-slate-950 border-b border-slate-900 p-6 space-y-4 flex flex-col items-stretch text-left z-30"
          >
            <button
              onClick={() => scrollToSection("featured-project")}
              className="py-2.5 text-sm font-mono text-slate-400 hover:text-white transition-colors border-b border-slate-900 text-left cursor-pointer"
            >
              Featured Case
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="py-2.5 text-sm font-mono text-slate-400 hover:text-white transition-colors border-b border-slate-900 text-left cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("how-i-work")}
              className="py-2.5 text-sm font-mono text-slate-400 hover:text-white transition-colors border-b border-slate-900 text-left cursor-pointer"
            >
              How I Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-center text-sm font-bold text-white transition-colors cursor-pointer"
            >
              Request Visual Concept
            </button>
          </motion.div>
        )}
      </header>

      {/* Main Container Sections */}
      <main className="relative pt-12">
        <Hero />
        <FeaturedProject />
        <About />
        <HowIWork />
        <ContactForm />
      </main>

      {/* Footer copyright and technical attributes */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-xs text-slate-600 text-center sm:text-left">
          <div className="space-y-1.5 text-slate-500">
            <p className="font-semibold text-white">Elkham Mamedov — Web Developer & QA Automation Specialist</p>
            <p>© 2026 Elkham Mamedov. All developer rights successfully preserved.</p>
          </div>
          
          <div className="flex items-center gap-4 text-slate-500 font-mono text-[10px]">
            <span className="flex items-center gap-1 text-emerald-500">
              <Shield className="w-3.5 h-3.5" /> High Sec Verified
            </span>
            <span className="text-slate-700">|</span>
            <span>Bespoke Engineering for Local Services</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
