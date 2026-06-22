import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, Copy, Mail, ExternalLink, HelpCircle } from "lucide-react";
import { ContactSubmission } from "../types";

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [businessLink, setBusinessLink] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [savedSubmissions, setSavedSubmissions] = useState<ContactSubmission[]>([]);

  // Load existing mock submissions from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("elkham_portfolio_leads");
      if (stored) {
        setSavedSubmissions(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage lookup failed", e);
    }
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("elkhammamedov@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !businessLink) {
      alert("Please provide both fields to evaluate your business design!");
      return;
    }

    setSubmitting(true);

    // Simulate standard server action delays
    setTimeout(() => {
      const newLead: ContactSubmission = { email, businessLink };
      const updated = [newLead, ...savedSubmissions].slice(0, 5); // Keep last 5
      
      try {
        localStorage.setItem("elkham_portfolio_leads", JSON.stringify(updated));
        setSavedSubmissions(updated);
      } catch (err) {
        console.error("Could not write to localstorage", err);
      }

      setSubmitting(false);
      setSubmitted(true);
      setEmail("");
      setBusinessLink("");
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-900">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Fast Information Hook */}
        <div className="lg:col-span-5 text-left space-y-6">
          <span className="font-mono text-xs text-blue-500 uppercase tracking-widest font-black block">
            GET STARTED RISK-FREE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white leading-tight">
            Ready to convert search traffic into booked sessions?
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed font-sans font-medium">
            I don't waste your business hours with calendars and scheduled Zoom meetings. Just provide your business details on the right, and I'll generate a custom, working landing page concept for your review.
          </p>
          <p className="text-slate-400 text-sm leading-relaxed font-sans">
            You only pay the flat <strong>$850</strong> rate if you are completely satisfied with the completed website design and want to launch it live. 
          </p>

          <div className="pt-4 space-y-3">
            <p className="text-xs font-mono text-slate-500 uppercase tracking-wide">Direct Technical Line</p>
            
            {/* Elegant Copyable Email block */}
            <div className="inline-flex items-center gap-3 p-3.5 rounded-lg bg-slate-950 border border-slate-900 hover:border-slate-800 transition-colors">
              <Mail className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-mono text-slate-300">elkhammamedov@gmail.com</span>
              <button 
                onClick={handleCopyEmail}
                className="p-1.5 rounded-md bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Copy Email Address"
              >
                {copiedEmail ? (
                  <span className="text-[10px] text-emerald-400 font-mono px-1">Copied!</span>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: 2-Field Contact Form */}
        <div className="lg:col-span-7">
          <div className="relative p-8 rounded-lg bg-slate-900/30 border border-slate-800 backdrop-blur-sm shadow-xl">
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                   key="form"
                   onSubmit={handleSubmit} 
                   className="space-y-6 text-left"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                >
                  <h3 className="text-xl font-black text-white font-display tracking-tight">
                    Request a Visual Web Concept
                  </h3>

                  {/* Field 1: User's Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-400 block">
                      Your Business Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. owner@yourcleaningcompany.com"
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all font-sans"
                    />
                  </div>

                  {/* Field 2: Business Link or Yelp Page */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-400 block flex items-center justify-between">
                      <span>Your Yelp or Business Link</span>
                      <span className="text-[10px] text-slate-600 font-normal">Helps determine current branding</span>
                    </label>
                    <input
                      required
                      type="text"
                      value={businessLink}
                      onChange={(e) => setBusinessLink(e.target.value)}
                      placeholder="e.g. yelp.com/biz/spotless-cleaners-seattle"
                      className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-all font-sans"
                    />
                  </div>

                  {/* Form Submission Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all shadow-md shadow-blue-600/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Evaluating Yelp Profile...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Request Concept
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-slate-500 leading-relaxed text-center">
                    🔒 No phone spam. I work entirely on results. The remaining 50% is only paid when the project is successfully completed and ready for launch.
                  </p>
                </motion.form>
              ) : (
                /* Success Notification State */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-white">
                      Request Confirmed Successfully!
                    </h3>
                    <p className="text-slate-400 text-xs font-mono">
                      ELKHAM_LEAD_DISCONNECTED_SECURE_QUEUE_INIT
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-left space-y-3">
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Thank you for submitting! I am already analyzing your business profile. Here is our exact next engagement plan:
                    </p>
                    <ul className="text-xs text-slate-400 space-y-1.5 list-decimal list-inside">
                      <li>
                        I will review your current Yelp presence & rating structures.
                      </li>
                      <li>
                        I will build a tailored high-speed visual mockup incorporating an interactive price calculator.
                      </li>
                      <li>
                        I will send the live interactive mockup link to your inbox within <strong>48 hours</strong>.
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-mono text-blue-400 hover:text-blue-300 transition-colors underline cursor-pointer"
                  >
                    Submit Another Business Profile
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Simulated Lead Registry Log (Only if they've submitted something) */}
            {savedSubmissions.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-800/80 text-left">
                <span className="text-[9.5px] font-mono text-slate-600 uppercase block mb-3 tracking-wider">
                  Local Storage Registry (Demonstrating Data Logging)
                </span>
                <div className="space-y-1.5">
                  {savedSubmissions.map((sub, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-950/60 border border-slate-900 text-[10px] font-mono flex justify-between text-slate-400">
                      <span className="truncate max-w-[120px]">{sub.email}</span>
                      <span className="text-slate-600 truncate max-w-[150px]">{sub.businessLink}</span>
                      <span className="text-emerald-500/70">[Saved]</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
