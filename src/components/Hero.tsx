import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, CheckCircle, Zap, X } from "lucide-react";

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 py-20 overflow-hidden">
      {/* Background gradients for technical minimalist tone */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] bg-indigo-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left z-10">
          {/* Headline Tag */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-blue-400 mb-8 tracking-wider uppercase"
          >
            <Sparkles className="w-3 h-3" />
            Technical Partner for Local Service Businesses
          </motion.div>

          {/* Header (H1) */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-[1.0] lg:leading-[0.9]"
          >
            High-Converting <br />
            <span className="text-blue-500 underline underline-offset-8 decoration-3 decoration-blue-600">
              Web Development
            </span>{" "}
            for Local Businesses.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-400 text-lg sm:text-xl font-medium max-w-xl mb-10 leading-relaxed font-sans"
          >
            I build fast, mobile-optimized websites and web apps that turn search
            traffic into paying customers. Specialized in service industries.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16"
          >
            <a
              href="https://cleaning-demo-site-pink.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all flex items-center justify-center gap-2 group shadow-lg shadow-blue-900/20"
            >
              Showcase Live Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-200 font-bold border border-slate-800 transition-colors flex items-center justify-center cursor-pointer"
            >
              Request Concept (Texts Only)
            </button>
          </motion.div>

          {/* Dynamic Key Benefits Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full border-t border-slate-900 pt-10"
          >
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                <Zap className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">Speed Optimized</p>
                <p className="text-sm font-semibold text-white">100/100 Mobile Score</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">Conversion Engine</p>
                <p className="text-sm font-semibold text-white">Live Booking Calculator</p>
              </div>
            </div>
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400">
                <span className="text-xs font-mono font-bold">$</span>
              </div>
              <div className="text-left">
                <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">Pricing Model</p>
                <p className="text-sm font-semibold text-white">50% Upfront Deposit</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive Browser Preview Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full aspect-[4/3] max-w-2xl mx-auto cursor-pointer group z-10"
          onClick={() => setIsModalOpen(true)}
        >
          {/* Card Container */}
          <div className="w-full h-full rounded-xl bg-slate-900 border border-slate-700/50 shadow-xl overflow-hidden transition-all duration-300 ease-in-out group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-blue-500/20 flex flex-col relative z-10">
            
            {/* Browser Header Bar */}
            <div className="h-8 bg-slate-800/80 border-b border-slate-700/50 flex items-center px-3 gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              <div className="mx-auto text-[10px] font-mono text-slate-400 px-4 py-0.5 rounded bg-slate-900/50 border border-slate-700/30 flex items-center gap-1.5">
                cleaning-demo.com
              </div>
            </div>

            {/* Iframe Content */}
            <div className="flex-1 w-full bg-white relative pointer-events-none">
              <iframe 
                src="https://cleaning-demo-site-pink.vercel.app/" 
                className="w-[200%] h-[200%] origin-top-left scale-50 border-0"
                tabIndex={-1}
              />
              <div className="absolute inset-0 bg-transparent" />
            </div>
            
          </div>
          
          {/* Decorative Back Glow */}
          <div className="absolute inset-0 bg-blue-500/10 rounded-xl blur-3xl -z-10 group-hover:bg-blue-500/20 transition-all duration-300" />
        </motion.div>

      </div>

      {/* Full Screen Iframe Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl h-[85vh] bg-slate-900 rounded-xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="h-10 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-4">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Preview: cleaning-demo-site-pink.vercel.app
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Iframe */}
              <div className="flex-1 w-full bg-white">
                <iframe 
                  src="https://cleaning-demo-site-pink.vercel.app/" 
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
