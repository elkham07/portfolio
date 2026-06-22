import { motion } from "motion/react";
import { MessageSquareCode, ShieldCheck, Tag, HelpCircle, FileText } from "lucide-react";

export default function HowIWork() {
  const steps = [
    {
      icon: <MessageSquareCode className="w-5 h-5 text-blue-400" />,
      title: "100% Text-Based",
      badge: "No Unnecessary Calls",
      description: "We communicate entirely via email or text chat. Everything is documented, clear, and saves your time."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-indigo-400" />,
      title: "Pay-per-Outcome",
      badge: "50% Upfront Deposit",
      description: "We secure your slot with a 50% upfront deposit. Then I'll build a working visual concept of your future site, tailored perfectly to your business."
    },
    {
      icon: <Tag className="w-5 h-5 text-sky-400" />,
      title: "Fixed Pricing",
      badge: "Flat Rate",
      description: "Flat $850 rate per high-performance, mobile-optimized landing page. No hidden surprises or licensing fees."
    }
  ];

  return (
    <section id="how-i-work" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-900">
      
      {/* Structural Header */}
      <div className="mb-16 text-left max-w-3xl">
        <span className="font-mono text-xs text-blue-500 uppercase tracking-widest font-black block mb-3">
          STRATEGIC ADVANTAGE
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white mb-4 leading-none">
          Collaboration Model Designed for Busy Owners
        </h2>
        <p className="text-slate-400 text-base sm:text-lg font-medium">
          I've removed all corporate bureaucracy, unnecessary sales calls, and financial risk from localized web production. Here is exactly how we deliver results.
        </p>
      </div>

      {/* 3 Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className="p-8 rounded-lg bg-slate-900/40 border border-slate-800 backdrop-blur-sm shadow-xl flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="w-10 h-10 rounded-md bg-slate-950 border border-slate-800 flex items-center justify-center">
                  {step.icon}
                </div>
                <span className="text-[9.5px] font-mono text-slate-400 uppercase font-bold bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                  {step.badge}
                </span>
              </div>

              <h3 className="font-display text-xl font-black text-white pt-2">
                {step.title}
              </h3>
              
              <p className="text-slate-300 text-sm leading-relaxed font-sans font-medium">
                {step.description}
              </p>
            </div>

            {/* Subtle decorative grid/line underneath to give it premium visual detail */}
            <div className="mt-8 pt-4 border-t border-slate-950 flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3" /> fully documented
              </span>
              <span>[0{idx + 1}]</span>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
