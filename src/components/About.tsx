import { useState } from "react";
import { motion } from "motion/react";
import { ShieldAlert, Cpu, CheckCircle2, Award, Terminal, Code2, Layers } from "lucide-react";

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-900 bg-slate-950/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Visual Portrait & Credentials Card */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative group max-w-[340px] w-full aspect-square sm:aspect-[4/5] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
            {/* Ambient Background Radial Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 via-transparent to-transparent z-10 pointer-events-none" />

            {/* Error Fallback or Photo loader */}
            {!imgError ? (
              <img
                src="/assets/elkham.jpg"
                alt="Elkham - Frontend & Python Developer"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 select-none"
                onError={() => setImgError(true)}
              />
            ) : (
              /* High-End Technical Developer SVG Placeholder (Fallback) */
              <div className="w-full h-full flex flex-col justify-between p-6 bg-slate-950 font-mono text-left relative">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-slate-500 text-xs">
                    <span className="flex items-center gap-1"><Terminal className="w-4 h-4 text-blue-500" /> profile.py</span>
                    <span className="text-[10px]">ELKHAM v2.1</span>
                  </div>
                  <div className="space-y-2 mt-4">
                    <p className="text-blue-400 text-sm">class Developer:</p>
                    <p className="text-slate-400 text-xs pl-4">def __init__(self):</p>
                    <p className="text-slate-300 text-xs pl-8">self.name = "Elkham"</p>
                    <p className="text-slate-300 text-xs pl-8">self.frontend = ["React", "Tailwind"]</p>
                    <p className="text-slate-300 text-xs pl-8">self.backend = ["Python", "API"]</p>
                    <p className="text-slate-300 text-xs pl-8">self.core_edge = "QA & E2E Testing"</p>
                  </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center font-bold text-white font-display text-sm">
                    EM
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">Elkham Mamedov</h4>
                    <p className="text-[10px] text-slate-500 font-mono">Frontend & Python Developer</p>
                  </div>
                </div>
              </div>
            )}

            {/* Photo frame decorative border details */}
            <div className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/90 border border-slate-800 text-[10px] font-mono text-blue-400 rounded-full z-15 backdrop-blur shadow select-none">
              Remote / Worldwide
            </div>
          </div>
          
          <p className="text-slate-500 text-xs mt-3 font-mono">
            {imgError ? "EM Graphic Frame Fallback active" : "Elkham Mamedov — Frontend & Python Developer"}
          </p>
        </div>

        {/* Right Column: Bio Narratives & Bullet Capabilities */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="space-y-3">
            <span className="font-mono text-xs text-blue-500 uppercase tracking-widest font-black block">
              CORES & EFFICIENCY
            </span>
            <h3 className="font-display text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight">
              Why Hire Me over a Large Digital Agency?
            </h3>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans font-medium">
            Hi, I’m <strong>Elkham</strong>. I’m a Frontend and Python Developer. I don’t run a massive digital agency with high overhead costs, which allows me to deliver top-tier, custom React websites at a fraction of the price of US-based companies. 
          </p>
          <p className="text-slate-350 text-sm sm:text-base leading-relaxed font-sans">
            With a strong background in software quality assurance (QA) and test automation, I ensure that every line of code is clean, every form works flawlessly, and your site never crashes when a customer tries to book a service.
          </p>

          {/* Quick Technical Grid representing the 3 specialties */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            
            <div className="p-5 rounded-lg border border-slate-800 bg-slate-900/40">
              <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center mb-3">
                <Code2 className="w-4 h-4 text-blue-400" />
              </div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1 font-mono">01 / Frontend</h4>
              <p className="text-[11.5px] text-slate-400 leading-relaxed font-sans">
                Responsive layouts with high-speed performance in Vite & Tailwind.
              </p>
            </div>
            
            <div className="p-5 rounded-lg border border-slate-800 bg-slate-900/40">
              <div className="w-8 h-8 rounded bg-indigo-500/10 flex items-center justify-center mb-3">
                <Cpu className="w-4 h-4 text-indigo-400" />
              </div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1 font-mono">02 / Python APIs</h4>
              <p className="text-[11.5px] text-slate-400 leading-relaxed font-sans">
                Scalable server actions, calculator engines, and data pipeline web scraping.
              </p>
            </div>
            
            <div className="p-5 rounded-lg border border-slate-800 bg-slate-900/40">
              <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center mb-3">
                <Award className="w-4 h-4 text-emerald-400" />
              </div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1 font-mono">03 / QA & Automation</h4>
              <p className="text-[11.5px] text-slate-400 leading-relaxed font-sans">
                PyTest and Playwright scripts matching form integrity for zero book loss.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
