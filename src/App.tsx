/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, BarChart2, Shield, Menu, X, ArrowRight, Eye, Sparkles, Terminal, Activity, Globe } from "lucide-react";

// Import interactive subcomponents
import CommandLineConsole from "./components/CommandLineConsole";
import NeuralSimulator from "./components/NeuralSimulator";
import NetworkNodes from "./components/NetworkNodes";
import PricingCalculator from "./components/PricingCalculator";
import DemoModal from "./components/DemoModal";
import TrialModal from "./components/TrialModal";
import SecurityModal from "./components/SecurityModal";

type TabState = "product" | "intelligence" | "network" | "pricing";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabState>("product");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Modal toggle states
  const [demoOpen, setDemoOpen] = useState(false);
  const [trialOpen, setTrialOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);

  // Background radial styling to matches the Frosted Glass spec exactly
  const backgroundStyle = {
    backgroundColor: "#0f172a",
    backgroundImage: `
      radial-gradient(at 0% 0%, #1e40af 0px, transparent 50%),
      radial-gradient(at 100% 0%, #701a75 0px, transparent 50%),
      radial-gradient(at 100% 100%, #be185d 0px, transparent 50%),
      radial-gradient(at 0% 100%, #15803d 0px, transparent 50%)
    `,
  };

  return (
    <div 
      style={backgroundStyle} 
      className="min-h-screen w-full font-sans text-white relative overflow-x-hidden flex flex-col justify-between"
    >
      {/* Absolute visual glowing blur blobs underneath */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Header Navigation Bar */}
      <nav id="nexus-nav" className="sticky top-0 z-40 bg-slate-950/20 backdrop-blur-md border-b border-white/10 px-6 md:px-12 py-5 flex items-center justify-between transition-all">
        {/* Brand Logo Identity */}
        <div 
          onClick={() => setActiveTab("product")}
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <span className="font-black text-xl text-white font-display">U</span>
          </div>
          <span className="text-2xl font-black tracking-tighter text-[#5fcc7a] font-display">UMARANI</span>
        </div>

        {/* Desktop Directory Links */}
        <div className="hidden md:flex gap-8 text-sm font-semibold text-white/70">
          <button
            onClick={() => setActiveTab("product")}
            className={`transition-colors hover:text-white cursor-pointer relative py-1 ${activeTab === "product" ? "text-white" : ""}`}
          >
            Product
            {activeTab === "product" && (
              <motion.div layoutId="nav-line" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("intelligence")}
            className={`transition-colors hover:text-white cursor-pointer relative py-1 ${activeTab === "intelligence" ? "text-white" : ""}`}
          >
            Intelligence
            {activeTab === "intelligence" && (
              <motion.div layoutId="nav-line" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("network")}
            className={`transition-colors hover:text-white cursor-pointer relative py-1 ${activeTab === "network" ? "text-white" : ""}`}
          >
            Network
            {activeTab === "network" && (
              <motion.div layoutId="nav-line" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("pricing")}
            className={`transition-colors hover:text-white cursor-pointer relative py-1 ${activeTab === "pricing" ? "text-white" : ""}`}
          >
            Pricing
            {activeTab === "pricing" && (
              <motion.div layoutId="nav-line" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400 rounded-full" />
            )}
          </button>
        </div>

        {/* Desktop CTA Interaction */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => setConsoleOpen(true)}
            className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-lg transition-all font-bold text-xs tracking-tight flex items-center gap-2 cursor-pointer"
          >
            <Terminal size={13} className="text-blue-300" />
            <span>Launch App</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu Panel Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed top-[81px] left-0 right-0 z-35 bg-slate-900/95 backdrop-blur-2xl border-b border-white/10 p-6 flex flex-col gap-4 text-left"
          >
            <button
              onClick={() => { setActiveTab("product"); setMobileMenuOpen(false); }}
              className={`text-sm font-semibold py-2.5 border-b border-white/5 text-left ${activeTab === "product" ? "text-blue-300" : "text-white/60"}`}
            >
              Product
            </button>
            <button
              onClick={() => { setActiveTab("intelligence"); setMobileMenuOpen(false); }}
              className={`text-sm font-semibold py-2.5 border-b border-white/5 text-left ${activeTab === "intelligence" ? "text-blue-300" : "text-white/60"}`}
            >
              Intelligence
            </button>
            <button
              onClick={() => { setActiveTab("network"); setMobileMenuOpen(false); }}
              className={`text-sm font-semibold py-2.5 border-b border-white/5 text-left ${activeTab === "network" ? "text-blue-300" : "text-white/60"}`}
            >
              Network
            </button>
            <button
              onClick={() => { setActiveTab("pricing"); setMobileMenuOpen(false); }}
              className={`text-sm font-semibold py-2.5 border-b border-white/5 text-left ${activeTab === "pricing" ? "text-blue-300" : "text-white/60"}`}
            >
              Pricing
            </button>
            <button 
              onClick={() => { setConsoleOpen(true); setMobileMenuOpen(false); }}
              className="mt-2 py-3 rounded-xl bg-white/10 border border-white/10 text-xs font-bold flex items-center justify-center gap-2"
            >
              <Terminal size={14} className="text-blue-300" />
              <span>Launch App CLI</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Landing / Application Stage */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 py-10 flex flex-col justify-center relative">
        <AnimatePresence mode="wait">
          {activeTab === "product" && (
            <motion.div
              key="product"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-16 py-6 md:py-12"
            >
              {/* Main Hero Panel */}
              <div id="hero-panel" className="text-center flex flex-col items-center">
                <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-blue-300">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  V2.0 Now Live
                </div>

                <h1 className="text-4xl md:text-7xl font-black font-display tracking-tighter leading-none mb-6 drop-shadow-2xl">
                  The Future of <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-300">
                    Fluid Intelligence
                  </span>
                </h1>

                <p className="max-w-2xl text-base md:text-xl text-white/60 mb-10 leading-relaxed font-medium">
                  Synchronize your global operations with our next-generation neural architecture. 
                  Real-time decisions powered by decentralized edge intelligence.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <button
                    onClick={() => setTrialOpen(true)}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-slate-900 font-bold text-base shadow-xl shadow-white/10 hover:scale-[1.04] transition-all cursor-pointer"
                  >
                    Start Free Trial
                  </button>
                  <button
                    onClick={() => setDemoOpen(true)}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/40 border border-white/10 backdrop-blur-2xl text-white font-bold text-base hover:bg-slate-900/60 hover:border-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Eye size={18} className="text-blue-300 animate-[pulse_2s_infinite]" />
                    <span>Watch Demo</span>
                  </button>
                </div>
              </div>

              {/* Three Featured Interactive Cards Grid */}
              <section id="cards-sec" className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
                {/* Hyper-Sync */}
                <div
                  onClick={() => setActiveTab("network")}
                  className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] cursor-pointer transition-all text-left flex flex-col justify-between group h-full"
                >
                  <div>
                    <div className="w-12 h-12 mb-4 rounded-2xl bg-blue-500/30 flex items-center justify-center text-blue-300 group-hover:scale-110 transition-transform">
                      <Zap size={22} className="stroke-[2.5px]" />
                    </div>
                    <h3 className="text-xl font-bold font-display mb-2 text-white">Hyper-Sync</h3>
                    <p className="text-white/40 text-sm leading-relaxed font-medium">
                      Zero-latency synchronization across all edge nodes in your network ecosystem. Check latency curves.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-blue-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                    <span>Explore Endpoints</span>
                    <ArrowRight size={12} />
                  </div>
                </div>

                {/* Deep Analytics */}
                <div
                  onClick={() => setActiveTab("intelligence")}
                  className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] cursor-pointer transition-all text-left flex flex-col justify-between group h-full"
                >
                  <div>
                    <div className="w-12 h-12 mb-4 rounded-2xl bg-purple-500/30 flex items-center justify-center text-purple-300 group-hover:scale-110 transition-transform">
                      <BarChart2 size={22} className="stroke-[2.5px]" />
                    </div>
                    <h3 className="text-xl font-bold font-display mb-2 text-white">Deep Analytics</h3>
                    <p className="text-white/40 text-sm leading-relaxed font-medium">
                      Predictive patterns visualized through our proprietary 12-layer neural renderer. Run model trainer.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-purple-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                    <span>Calibrate Weights</span>
                    <ArrowRight size={12} />
                  </div>
                </div>

                {/* Fortified Security */}
                <div
                  onClick={() => setSecurityOpen(true)}
                  className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] cursor-pointer transition-all text-left flex flex-col justify-between group h-full"
                >
                  <div>
                    <div className="w-12 h-12 mb-4 rounded-2xl bg-emerald-500/30 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform">
                      <Shield size={22} className="stroke-[2.5px]" />
                    </div>
                    <h3 className="text-xl font-bold font-display mb-2 text-white">Fortified Security</h3>
                    <p className="text-white/40 text-sm leading-relaxed font-medium">
                      Quantum-resistant encryption protocols safeguarding every packet in transit. Rotate endpoint keys.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-emerald-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                    <span>Access Crypt Shield</span>
                    <ArrowRight size={12} />
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === "intelligence" && (
            <motion.div
              key="intelligence"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-8"
            >
              <div className="text-center mb-8">
                <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-[10px] font-bold uppercase tracking-widest text-indigo-300">
                  <Activity size={10} /> Neural Workspace Terminal
                </div>
                <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white">
                  Fluid Intelligent Tuning
                </h2>
                <p className="text-sm text-white/50 max-w-lg mx-auto mt-2">
                  Tune localized neural gradients and monitor real-time convergence accuracy metrics.
                </p>
              </div>
              <NeuralSimulator />
            </motion.div>
          )}

          {activeTab === "network" && (
            <motion.div
              key="network"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-8"
            >
              <div className="text-center mb-8">
                <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                  <Globe size={10} /> Edge Distribution Nodes
                </div>
                <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white">
                  Global Coherent Operations
                </h2>
                <p className="text-sm text-white/50 max-w-lg mx-auto mt-2">
                  Inspect regional communication delays, CPU footprints, and broadcast coherence sync beacons.
                </p>
              </div>
              <NetworkNodes />
            </motion.div>
          )}

          {activeTab === "pricing" && (
            <motion.div
              key="pricing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-8"
            >
              <div className="text-center mb-8">
                <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-[10px] font-bold uppercase tracking-widest text-blue-300">
                  <Sparkles size={10} fill="currentColor" /> Predictable SaaS Allocation
                </div>
                <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white">
                  Cohesive Nodes Pricing
                </h2>
                <p className="text-sm text-white/50 max-w-lg mx-auto mt-2">
                  Scale edge deployment vectors flexibly and choose the optimal operational consistency level.
                </p>
              </div>
              <PricingCalculator />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative Brand Bottom Bar */}
      <footer className="w-full border-t border-white/5 px-6 md:px-11 py-6 mt-12 bg-black/10 backdrop-blur-sm relative z-10 text-xs text-white/30 font-medium flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Sovereign Edge Network Online</span>
        </div>
        <p>&copy; 2026 NEXUS FLUID INTELLIGENCE CO. BYZANTINE FAULT IMMUNE PROTOCOLS SECURED.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
          <a href="#" className="hover:text-white/60 transition-colors">Protocol Specs</a>
        </div>
      </footer>

      {/* OVERLAY INTERACTIVE MODALS */}
      {/* Demo Modal */}
      <AnimatePresence>
        {demoOpen && <DemoModal onClose={() => setDemoOpen(false)} />}
      </AnimatePresence>

      {/* Trial Key Generator Modal */}
      <AnimatePresence>
        {trialOpen && <TrialModal onClose={() => setTrialOpen(false)} />}
      </AnimatePresence>

      {/* Cryptographic Security Shield Modal */}
      <AnimatePresence>
        {securityOpen && <SecurityModal onClose={() => setSecurityOpen(false)} />}
      </AnimatePresence>

      {/* Command Line Console Modal (Launch App CLI) */}
      <AnimatePresence>
        {consoleOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="w-full max-w-xl relative">
              <CommandLineConsole onClose={() => setConsoleOpen(false)} />
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
