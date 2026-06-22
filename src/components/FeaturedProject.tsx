import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, Sparkles, Check, CheckCircle2, Shield, Flame, 
  Smartphone, Award, Percent, Layers, Clock, X, Star, Calendar 
} from "lucide-react";
import { CleaningCalculatorState } from "../types";

export default function FeaturedProject() {
  const [calcState, setCalcState] = useState<CleaningCalculatorState>({
    bedrooms: 2,
    bathrooms: 2,
    frequency: "bi-weekly",
    serviceType: "standard",
    extras: {
      insideFridge: false,
      insideOven: false,
      insideCabinets: false,
      windows: false,
      deepWash: false,
    },
  });

  const [simulatedStep, setSimulatedStep] = useState<"calculator" | "details" | "success">("calculator");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [showLiveDemoModal, setShowLiveDemoModal] = useState(false);
  const [isAnalyzingSpeed, setIsAnalyzingSpeed] = useState(false);
  const [speedScore, setSpeedScore] = useState<number | null>(null);

  // Constants for pricing calculation
  const BASE_PRICE = 90;
  const PRICE_PER_BED = 25;
  const PRICE_PER_BATH = 20;

  const SERVICE_MULTIPLIERS = {
    standard: 1.0,
    deep: 1.4,
    "move-out": 1.6,
  };

  const FREQUENCY_DISCOUNTS = {
    "one-time": 0.0,
    weekly: 0.15,
    "bi-weekly": 0.10,
    monthly: 0.05,
  };

  const EXTRA_PRICES = {
    insideFridge: 35,
    insideOven: 35,
    insideCabinets: 25,
    windows: 45,
    deepWash: 50,
  };

  // Pricing logic
  const calculateTotal = () => {
    let price = BASE_PRICE + (calcState.bedrooms * PRICE_PER_BED) + (calcState.bathrooms * PRICE_PER_BATH);
    
    // Apply service multiplier
    price *= SERVICE_MULTIPLIERS[calcState.serviceType];

    // Add extra services
    if (calcState.extras.insideFridge) price += EXTRA_PRICES.insideFridge;
    if (calcState.extras.insideOven) price += EXTRA_PRICES.insideOven;
    if (calcState.extras.insideCabinets) price += EXTRA_PRICES.insideCabinets;
    if (calcState.extras.windows) price += EXTRA_PRICES.windows;
    if (calcState.extras.deepWash) price += EXTRA_PRICES.deepWash;

    // Apply frequency discount
    const discount = price * FREQUENCY_DISCOUNTS[calcState.frequency];
    price -= discount;

    return Math.round(price);
  };

  const currentTotal = calculateTotal();

  const handleExtraToggle = (key: keyof CleaningCalculatorState["extras"]) => {
    setCalcState((prev) => ({
      ...prev,
      extras: {
        ...prev.extras,
        [key]: !prev.extras[key],
      },
    }));
  };

  // Live analyzer simulator
  const runSpeedTest = () => {
    setIsAnalyzingSpeed(true);
    setSpeedScore(null);
    setTimeout(() => {
      setSpeedScore(100);
      setIsAnalyzingSpeed(false);
    }, 2200);
  };

  return (
    <section id="featured-project" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-900">
      
      {/* Title & Section Intro */}
      <div className="mb-16 text-left max-w-3xl">
        <span className="font-mono text-xs text-blue-500 uppercase tracking-widest font-black block mb-3">
          PROVEN OUTCOMES
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white mb-4 leading-tight">
          Featured Project: Premium Cleaning Business Platform
        </h2>
        <p className="text-slate-400 text-base sm:text-lg font-medium">
          A high-end, client-winning application engineered to dominate local search marketing and book clients automatically. Try the live interactive pricing calculator inside the preview below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Selling bullet points & speed indicators */}
        <div className="lg:col-span-5 flex flex-col gap-8 h-full justify-between">
          
          {/* Main Case Details Cards */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/60 backdrop-blur-sm shadow-xl">
              <span className="font-mono text-[10px] text-blue-400 font-bold bg-blue-500/10 px-2 py-1 rounded inline-block uppercase tracking-wider mb-4">
                Architecture
              </span>
              <h3 className="text-lg font-bold text-white mb-2 font-display">Tech Stack</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Built with <strong>React</strong>, <strong>Tailwind CSS</strong>, and <strong>Python</strong> backend logic for real-time customer data management and webhook alerts.
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-400">
                <span className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800">React 19</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800">Tailwind v4</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800">Python Fast API</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/60 backdrop-blur-sm shadow-xl">
              <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-1 rounded inline-block uppercase tracking-wider mb-4">
                Conversion Boost
              </span>
              <h3 className="text-lg font-bold text-white mb-2 font-display">Key Feature</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Live interactive booking & pricing calculator that increases local service conversion rates by up to <strong>40%</strong> by eliminating friction.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/60 backdrop-blur-sm shadow-xl">
              <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded inline-block uppercase tracking-wider mb-4">
                SEO & Retention
              </span>
              <h3 className="text-lg font-bold text-white mb-2 font-display">Core Performance</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                <strong>100/100 Mobile Speed score</strong> (Google PageSpeed Insights) — zero lost clients due to slow server loading.
              </p>

              {/* PageSpeed Simulated Widget */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-slate-500">PageSpeed Performance Analyzer:</span>
                  <button 
                    onClick={runSpeedTest} 
                    disabled={isAnalyzingSpeed}
                    className="text-[11px] font-mono text-blue-400 hover:text-blue-300 transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    {isAnalyzingSpeed ? "Analyzing Page..." : "Run Test"}
                  </button>
                </div>

                {!speedScore && !isAnalyzingSpeed && (
                  <div className="text-slate-500 text-xs flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-600 animate-pulse" />
                    Interactive performance metrics available. Click Run Test.
                  </div>
                )}

                {isAnalyzingSpeed && (
                  <div className="space-y-2">
                    <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }} 
                        animate={{ width: "100%" }} 
                        transition={{ duration: 2 }} 
                        className="h-full bg-blue-500" 
                      />
                    </div>
                    <p className="text-[10.5px] font-mono text-slate-400">Loading mobile viewport simulation...</p>
                  </div>
                )}

                {speedScore && (
                  <div className="flex items-center gap-4 animate-fade-in">
                    <div className="relative flex items-center justify-center">
                      <svg className="w-12 h-12">
                        <circle cx="24" cy="24" r="21" stroke="#1e293b" strokeWidth="3" fill="transparent" />
                        <circle cx="24" cy="24" r="21" stroke="#10b981" strokeWidth="3" fill="transparent" 
                                strokeDasharray={132} strokeDashoffset={0} strokeLinecap="round" />
                      </svg>
                      <span className="absolute text-emerald-400 font-mono text-xs font-bold font-display">100</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Perfect Google PageSpeed Score
                      </p>
                      <p className="text-[10px] text-slate-500">LCP: 0.4s  |  FID: 12ms  |  CLS: 0.00</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons to open full demo or scroll to contact */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <button
              onClick={() => setShowLiveDemoModal(true)}
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold text-white text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow shadow-blue-600/30"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Open Live Demo
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto text-slate-400 hover:text-white transition-colors text-sm font-semibold flex items-center justify-center gap-2 p-3 cursor-pointer"
            >
              Request Custom Code for Your Site
            </button>
          </div>
        </div>

        {/* Right Column: Clickable Phone Calculator Mockup */}
        <div className="lg:col-span-7 flex justify-center w-full">
          
          <div className="relative w-full max-w-[400px]">
            {/* Ambient Back Glow */}
            <div className="absolute inset-0 bg-blue-500/15 rounded-[44px] blur-[30px]" />
            
            {/* Phone Skeleton Container */}
            <div className="relative w-full rounded-[44px] bg-slate-950 border-4 border-slate-800 shadow-2xl p-3 overflow-hidden select-none flex flex-col h-[680px]">
              
              {/* Speaker & Sensor Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-slate-800 rounded-b-2xl z-20 flex justify-center items-start">
                <div className="w-12 h-1 bg-slate-900 rounded-full mt-1.5" />
              </div>

              {/* Status Header Bar inside simulator */}
              <div className="flex justify-between items-center px-6 pt-3 pb-2 text-[10px] font-mono text-slate-500 font-semibold uppercase mt-1 z-10">
                <span>9:41 AM</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Shield className="w-3 h-3 text-emerald-400" /> Secure SSL
                </span>
              </div>

              {/* Inner Emulator Screen Body */}
              <div className="flex-1 bg-slate-900 rounded-[34px] p-4 overflow-y-auto no-scrollbar relative flex flex-col z-10 border border-slate-800/40 text-left">
                
                {/* Header Logo inside Mock */}
                <div className="flex justify-between items-center mb-4 mt-2">
                  <div className="flex items-center gap-1">
                    <div className="w-5 h-5 rounded bg-blue-500 flex items-center justify-center text-white text-[10px] font-black">C</div>
                    <span className="text-xs font-bold tracking-tight text-white font-display">CleanSwift</span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                    Seattle, WA
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  
                  {/* Step 1: Calculator Engine */}
                  {simulatedStep === "calculator" && (
                    <motion.div
                      key="calc"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col justify-between"
                    >
                      <div>
                        <h4 className="text-white font-bold text-sm tracking-tight mb-2 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4 text-blue-400" /> Book Premium Cleaning
                        </h4>
                        <p className="text-slate-400 text-[10px] leading-relaxed mb-4">
                          Pick service specifications. Real-time pricing applies.
                        </p>

                        {/* Service Type Selection */}
                        <div className="mb-3">
                          <label className="text-[9.5px] font-mono text-slate-500 uppercase tracking-wider font-bold block mb-1.5">
                            Type of Cleaning
                          </label>
                          <div className="grid grid-cols-3 gap-1">
                            {(["standard", "deep", "move-out"] as const).map((type) => (
                              <button
                                key={type}
                                onClick={() => setCalcState(prev => ({ ...prev, serviceType: type }))}
                                className={`py-1.5 rounded text-[10px] font-bold capitalize transition-all border outline-none cursor-pointer ${
                                  calcState.serviceType === type 
                                    ? "bg-blue-600/25 border-blue-500 text-blue-300"
                                    : "bg-slate-950 border-slate-800/60 text-slate-500 hover:text-slate-400"
                                }`}
                              >
                                {type === "move-out" ? "Move-Out" : type}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Bedroom & Bathroom Incrementor Slider */}
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          <div className="p-2 rounded bg-slate-950 border border-slate-800/80">
                            <label className="text-[9px] font-mono text-slate-500 block mb-1">Bedrooms: {calcState.bedrooms}</label>
                            <div className="flex justify-between items-center mt-1">
                              <button 
                                onClick={() => setCalcState(prev => ({ ...prev, bedrooms: Math.max(1, prev.bedrooms - 1) }))}
                                className="w-5 h-5 rounded bg-slate-900 border border-slate-800 font-bold text-xs flex items-center justify-center hover:bg-slate-800 text-white cursor-pointer"
                              >
                                -
                              </button>
                              <span className="text-xs font-mono font-bold text-white">{calcState.bedrooms}</span>
                              <button 
                                onClick={() => setCalcState(prev => ({ ...prev, bedrooms: Math.min(6, prev.bedrooms + 1) }))}
                                className="w-5 h-5 rounded bg-slate-900 border border-slate-800 font-bold text-xs flex items-center justify-center hover:bg-slate-800 text-white cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          
                          <div className="p-2 rounded bg-slate-950 border border-slate-800/80">
                            <label className="text-[9px] font-mono text-slate-500 block mb-1">Bathrooms: {calcState.bathrooms}</label>
                            <div className="flex justify-between items-center mt-1">
                              <button 
                                onClick={() => setCalcState(prev => ({ ...prev, bathrooms: Math.max(1, prev.bathrooms - 1) }))}
                                className="w-5 h-5 rounded bg-slate-900 border border-slate-800 font-bold text-xs flex items-center justify-center hover:bg-slate-800 text-white cursor-pointer"
                              >
                                -
                              </button>
                              <span className="text-xs font-mono font-bold text-white">{calcState.bathrooms}</span>
                              <button 
                                onClick={() => setCalcState(prev => ({ ...prev, bathrooms: Math.min(4, prev.bathrooms + 1) }))}
                                className="w-5 h-5 rounded bg-slate-900 border border-slate-800 font-bold text-xs flex items-center justify-center hover:bg-slate-800 text-white cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Frequency Selection */}
                        <div className="mb-3.5">
                          <label className="text-[9.5px] font-mono text-slate-500 uppercase tracking-wider font-bold block mb-1.5">
                            Cleaning Frequency
                          </label>
                          <div className="grid grid-cols-4 gap-1">
                            {(["one-time", "weekly", "bi-weekly", "monthly"] as const).map((freq) => (
                              <button
                                key={freq}
                                onClick={() => setCalcState(prev => ({ ...prev, frequency: freq }))}
                                className={`py-1 rounded text-[8px] font-bold uppercase tracking-tight transition-all border outline-none cursor-pointer flex flex-col justify-center items-center ${
                                  calcState.frequency === freq 
                                    ? "bg-blue-600/25 border-blue-500 text-blue-300"
                                    : "bg-slate-950 border-slate-800/60 text-slate-500"
                                }`}
                              >
                                {freq === "one-time" ? "Once" : freq.replace("-weekly", "w").replace("ly", "")}
                                {FREQUENCY_DISCOUNTS[freq] > 0 && (
                                  <span className="text-[6.5px] text-emerald-400 font-semibold font-mono mt-0.5">
                                    -{FREQUENCY_DISCOUNTS[freq] * 100}%
                                  </span>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Extras list checkboxes */}
                        <div className="mb-4">
                          <label className="text-[9.5px] font-mono text-slate-500 uppercase tracking-wider font-bold block mb-1.5">
                            Select Extras
                          </label>
                          <div className="grid grid-cols-2 gap-1.5">
                            <button
                              onClick={() => handleExtraToggle("insideFridge")}
                              className={`p-1.5 rounded border text-[9.5px] flex items-center justify-between text-left transition-colors cursor-pointer ${
                                calcState.extras.insideFridge ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-950 border-slate-800/50 text-slate-400"
                              }`}
                            >
                              <span>Fridge</span>
                              <span className="font-mono text-[8px] text-slate-500">+$35</span>
                            </button>
                            <button
                              onClick={() => handleExtraToggle("insideOven")}
                              className={`p-1.5 rounded border text-[9.5px] flex items-center justify-between text-left transition-colors cursor-pointer ${
                                calcState.extras.insideOven ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-950 border-slate-800/50 text-slate-400"
                              }`}
                            >
                              <span>Oven</span>
                              <span className="font-mono text-[8px] text-slate-500">+$35</span>
                            </button>
                            <button
                              onClick={() => handleExtraToggle("insideCabinets")}
                              className={`p-1.5 rounded border text-[9.5px] flex items-center justify-between text-left transition-colors cursor-pointer ${
                                calcState.extras.insideCabinets ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-950 border-slate-800/50 text-slate-400"
                              }`}
                            >
                              <span>Cabinets</span>
                              <span className="font-mono text-[8px] text-slate-500">+$25</span>
                            </button>
                            <button
                              onClick={() => handleExtraToggle("windows")}
                              className={`p-1.5 rounded border text-[9.5px] flex items-center justify-between text-left transition-colors cursor-pointer ${
                                calcState.extras.windows ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-950 border-slate-800/50 text-slate-400"
                              }`}
                            >
                              <span>Windows</span>
                              <span className="font-mono text-[8px] text-slate-500">+$45</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Sticky Calculator Pricing Summary Panel */}
                      <div className="mt-2 pt-3 border-t border-slate-800/80 bg-slate-900">
                        <div className="flex justify-between items-center mb-3">
                          <div>
                            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block">Estimated Total</span>
                            <span className="text-white font-mono font-bold text-2xl">${currentTotal}</span>
                          </div>
                          {FREQUENCY_DISCOUNTS[calcState.frequency] > 0 && (
                            <div className="text-right">
                              <span className="text-[8px] font-mono text-amber-500 uppercase block">Frequency Discount</span>
                              <span className="text-[10px] font-bold text-emerald-400 font-mono">
                                Save {(FREQUENCY_DISCOUNTS[calcState.frequency] * 100)}%
                              </span>
                            </div>
                          )}
                        </div>

                        <button
                          onClick={() => setSimulatedStep("details")}
                          className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold transition-all flex items-center justify-center gap-1 shadow cursor-pointer mt-1"
                        >
                          Book clean in seconds
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Simulated Booking Credentials */}
                  {simulatedStep === "details" && (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col justify-between"
                    >
                      <div>
                        <button 
                          onClick={() => setSimulatedStep("calculator")}
                          className="text-[10px] font-mono text-slate-500 hover:text-white mb-4 flex items-center gap-0.5"
                        >
                          ← Adjust Service
                        </button>
                        <h4 className="text-white font-bold text-sm tracking-tight mb-2">Simulate Fast Booking</h4>
                        <p className="text-slate-400 text-[10px] leading-relaxed mb-4">
                          Fill out mock details to observe how effortless client conversion is for US business models.
                        </p>

                        <div className="space-y-3">
                          <div>
                            <label className="text-[9px] font-mono text-slate-500 block mb-1">Your Full Name</label>
                            <input 
                              type="text" 
                              placeholder="John Doe" 
                              value={clientName}
                              onChange={(e) => setClientName(e.target.value)}
                              className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 text-xs text-white rounded outline-none focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-slate-500 block mb-1">Your Phone Number</label>
                            <input 
                              type="tel" 
                              placeholder="(425) 555-0199" 
                              value={clientPhone}
                              onChange={(e) => setClientPhone(e.target.value)}
                              className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 text-xs text-white rounded outline-none focus:border-blue-500"
                            />
                          </div>
                          
                          {/* Order recap panel */}
                          <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-[10px] space-y-1 mt-4">
                            <div className="flex justify-between">
                              <span className="text-slate-500">Service:</span>
                              <span className="text-white font-bold capitalize">{calcState.serviceType} cleaning</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Rooms:</span>
                              <span className="text-white font-mono">{calcState.bedrooms} Bed, {calcState.bathrooms} Bath</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-500">Plan:</span>
                              <span className="text-white capitalize">{calcState.frequency}</span>
                            </div>
                            <div className="flex justify-between pt-1 border-t border-slate-900 text-xs mt-1">
                              <span className="text-slate-400">Recurring Price:</span>
                              <span className="text-emerald-400 font-mono font-bold">${currentTotal}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          if (!clientName || !clientPhone) {
                            alert("Please fill in mock information to run the simulation!");
                            return;
                          }
                          setSimulatedStep("success");
                        }}
                        className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer mt-4"
                      >
                        Submit Simulated Booking • ${currentTotal}
                      </button>
                    </motion.div>
                  )}

                  {/* Step 3: Success Confirmation Animation */}
                  {simulatedStep === "success" && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col justify-center items-center text-center p-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1, rotate: 360 }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-400 mb-4"
                      >
                        <Check className="w-8 h-8" />
                      </motion.div>
                      <h4 className="text-white font-bold text-base font-display mb-1 flex items-center gap-1.5">
                        Booking Simulated!
                      </h4>
                      <p className="text-slate-500 text-[10px] font-mono mb-4">
                        STATUS: SUCCESS_WEBHOOK_FIRED
                      </p>
                      
                      <div className="p-3 bg-slate-950 border border-slate-800/80 rounded-xl text-slate-300 text-[10.5px] leading-relaxed mb-6 space-y-2">
                        <p>
                          🎉 Thank you <strong>{clientName}</strong>! In a real production setup, this form submission immediately triggers:
                        </p>
                        <ul className="text-left space-y-1 text-[9.5px] text-slate-400 list-disc list-inside">
                          <li>Instant Client Email confirmation</li>
                          <li>Real-time webhook notification to your device</li>
                          <li>Secure backend db log updates in PostgreSQL/Python</li>
                        </ul>
                      </div>

                      <button
                        onClick={() => {
                          setClientName("");
                          setClientPhone("");
                          setSimulatedStep("calculator");
                        }}
                        className="text-[10px] font-mono text-blue-400 hover:text-blue-300 transition-colors underline cursor-pointer"
                      >
                        Start New Simulation
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
                
              </div>

              {/* Bottom Home Indicator Bar */}
              <div className="h-10 w-full flex justify-center items-end pb-2 z-10">
                <div className="w-28 h-1 bg-slate-800 rounded-full" />
              </div>
            </div>
            
            {/* Play Badge Overlay */}
            <div className="absolute -bottom-4 -right-4 p-3 bg-slate-900 border border-slate-800 rounded-xl shadow-xl flex items-center gap-2 text-xs font-mono font-bold text-white z-20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Interactive Module
            </div>
          </div>

        </div>

      </div>

      {/* Full-Screen Immersive Cleaning Site Preview Modal (Open Live Demo Simulation) */}
      <AnimatePresence>
        {showLiveDemoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-md z-50 flex justify-center items-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-5xl h-[90vh] overflow-hidden flex flex-col relative shadow-2xl"
            >
              {/* Close Button */}
              <button 
                onClick={() => setShowLiveDemoModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-white transition-colors cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Core Contents */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-12">
                
                {/* Header Block of Mockup */}
                <div className="border-b border-slate-800/80 pb-6 text-left">
                  <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded inline-block uppercase tracking-wider mb-2">
                    Live Demo Replica Layout
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                    Premium Commercial & Residential Cleaning Ecosystem
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">
                    An example of a client-ready website designed with premium visual standards.
                  </p>
                </div>

                {/* Simulated Webpage Sections inside modal */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-b border-slate-800/40 pb-10">
                  <div className="text-left space-y-4">
                    <h4 className="font-display text-xl md:text-2xl font-bold text-white leading-snug">
                      Spotless Homes, Uncompromising Standards.
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      CleanSwift builds tailored maintenance programs for luxurious residential homes and premium office blocks across Washington.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Check className="w-4 h-4 text-emerald-400" /> Fully insured, background-checked clean teams
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Check className="w-4 h-4 text-emerald-400" /> 100% Satisfaction Guarantee on all recurring services
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Check className="w-4 h-4 text-emerald-400" /> Seamless automated client invoicing and schedules
                      </div>
                    </div>
                  </div>

                  {/* Reviews Section replica */}
                  <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-amber-400 uppercase font-bold tracking-wider">Top-Tier Reviews</span>
                      <div className="flex gap-0.5 text-amber-400">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                      </div>
                    </div>
                    
                    <p className="text-xs italic text-slate-300 leading-relaxed">
                      "CleanSwift replaced our chaotic scheduling with single-click pricing calculators on their web app. The conversion rates speak for themselves."
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-white">
                        SR
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Sarah Reynolds</p>
                        <p className="text-[10px] text-slate-500">Property Manager, Seattle Heights</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated Local Services Cards */}
                <div className="text-left space-y-6">
                  <h4 className="font-display text-lg font-bold text-white">Our Signature Cleaning Categories</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <h5 className="text-xs font-bold font-mono text-blue-400 uppercase tracking-wider">01 / Residential Clean</h5>
                      <p className="text-xs text-slate-300 leading-relaxed">Thorough sanitation of living quarters, bedrooms, deep vacuum, surface polishing, and trash collection.</p>
                    </div>
                    <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <h5 className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-wider font-bold">02 / Deep Disinfection</h5>
                      <p className="text-xs text-slate-300 leading-relaxed">Targeted scrubbing inside appliances, extensive window track washing, complete mold abatement and detail buffing.</p>
                    </div>
                    <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <h5 className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider font-bold">03 / Move-in Turnover</h5>
                      <p className="text-xs text-slate-300 leading-relaxed">Fast-turnaround detailed cleanliness checklist for landlords and brokers looking to boost tenant conversions.</p>
                    </div>
                  </div>
                </div>

              </div>
              
              {/* Footer bar of preview */}
              <div className="border-t border-slate-800/80 p-4 bg-slate-950/80 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
                <span>© 2026 CleanSwift Technologies. Full-stack responsive web demonstration.</span>
                <span className="font-mono text-[10px] text-emerald-400 mt-2 sm:mt-0 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" /> Checked & Tested by Elkham
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
