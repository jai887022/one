import React, { useState, useEffect } from "react";
import { Play, Pause, RefreshCw, Layers, Shield, Cpu, X, CheckSquare } from "lucide-react";

interface DemoModalProps {
  onClose: () => void;
}

export default function DemoModal({ onClose }: DemoModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [frame, setFrame] = useState(0);
  const [demoState, setDemoState] = useState("transmitting");

  // Run mock analytics frame iterations for visual engagement
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setFrame(f => (f + 1) % 100);
    }, 150);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlayback = () => setIsPlaying(!isPlaying);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-4xl rounded-3xl bg-slate-900/60 border border-white/10 shadow-2xl p-6 md:p-8 relative backdrop-blur-2xl text-left text-white max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="space-y-6">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-[10px] font-bold uppercase tracking-widest text-blue-300">
              Nexus_Vision_Core // Active Telemetry
            </div>
            <h3 className="text-2xl md:text-3xl font-black font-display tracking-tight">Active Neural Transport Demo</h3>
            <p className="text-xs md:text-sm text-white/50">Simulating live decentralized model delivery of v2.0.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Visual Screen Simulator */}
            <div className="md:col-span-2 aspect-video bg-slate-950/80 rounded-2xl relative border border-white/5 overflow-hidden flex flex-col justify-between p-4 font-mono text-[9px] text-zinc-400">
              <div className="absolute inset-0 bg-[radial-gradient(#1e40af_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>

              {/* Simulation metrics header */}
              <div className="flex justify-between items-center relative z-10">
                <span className="text-blue-400 font-bold">MODE: DUAL_HYPER_SYNC</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  L2_STABLE
                </span>
              </div>

              {/* Moving Synaptic Particles Canvas */}
              <div className="flex-1 flex items-center justify-center relative z-10 p-2">
                <svg viewBox="0 0 400 160" className="w-full h-full max-h-[140px]">
                  {/* Nodes and lines */}
                  <g stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1">
                    <line x1="40" y1="80" x2="140" y2="30" />
                    <line x1="40" y1="80" x2="140" y2="130" />
                    <line x1="140" y1="30" x2="260" y2="30" />
                    <line x1="140" y1="130" x2="260" y2="130" />
                    <line x1="140" y1="30" x2="260" y2="130" />
                    <line x1="140" y1="130" x2="260" y2="30" />
                    <line x1="260" y1="30" x2="360" y2="80" />
                    <line x1="260" y1="130" x2="360" y2="80" />
                  </g>

                  {/* Pulsing signal waves overlay */}
                  {isPlaying && (
                    <g fill="#3b82f6" opacity="0.8">
                      <circle r="3.5">
                        <animateMotion
                          dur="2s"
                          repeatCount="indefinite"
                          path="M 40,80 L 140,30 L 260,30 L 360,80"
                        />
                      </circle>
                      <circle r="3" fill="#a855f7">
                        <animateMotion
                          dur="1.7s"
                          repeatCount="indefinite"
                          path="M 40,80 L 140,130 L 260,30 L 360,80"
                        />
                      </circle>
                    </g>
                  )}

                  {/* Nodes */}
                  <circle cx="40" cy="80" r="8" fill="#1e1b4b" stroke="#4f46e5" strokeWidth="1.5" />
                  <circle cx="140" cy="30" r="6" fill="#0f172a" stroke="#fff" strokeWidth="1" />
                  <circle cx="140" cy="130" r="6" fill="#0f172a" stroke="#fff" strokeWidth="1" />
                  <circle cx="260" cy="30" r="6" fill="#0f172a" stroke="#fff" strokeWidth="1" />
                  <circle cx="260" cy="130" r="6" fill="#0f172a" stroke="#fff" strokeWidth="1" />
                  <circle cx="360" cy="80" r="10" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                </svg>
              </div>

              {/* Simulation specs footer */}
              <div className="flex justify-between items-center relative z-10 border-t border-white/5 pt-2">
                <span>BUFFER_ACCUM: {(frame * 1.25).toFixed(2)} GB</span>
                <span>SIGNAL_LATENCY: {isPlaying ? (1.1 + Math.sin(frame) * 0.1).toFixed(3) : "0"}ms</span>
                <span>GRID: {demoState.toUpperCase()}</span>
              </div>
            </div>

              {/* Side controls dashboard */}
            <div className="flex flex-col justify-between p-5 rounded-2xl bg-white/5 border border-white/10">
              <div className="space-y-4">
                <span className="text-[10px] font-black uppercase tracking-wider text-white/40 block">Demo Settings</span>
                
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-white/50 block">SIM TRANSPORT PROTOCOL</label>
                  <select 
                    value={demoState}
                    onChange={(e) => setDemoState(e.target.value)}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-lg p-2 text-xs focus:ring-0 focus:outline-none"
                  >
                    <option value="transmitting">QUANT_HIGH_TUNNEL</option>
                    <option value="optimizing">NEURAL_SPLICE_GRID</option>
                    <option value="paused">ISOLATED_SANDBOX</option>
                  </select>
                </div>

                <div className="p-3 bg-slate-950/40 rounded-xl border border-white/5 text-[10px] space-y-1 leading-relaxed text-slate-300 font-mono">
                  <p>SYS_STABIL: <span className="text-emerald-400">OPTIMAL</span></p>
                  <p>CPU_STRESS: {(14.7 + frame * 0.2).toFixed(1)}%</p>
                  <p>LOSS_RATE: 0.0001%</p>
                </div>
              </div>

              <div className="flex gap-2 mt-6">
                <button
                  onClick={togglePlayback}
                  className="flex-1 py-2 rounded-xl bg-white text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg"
                >
                  {isPlaying ? (
                    <>
                      <Pause size={12} fill="currentColor" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play size={12} fill="currentColor" />
                      <span>Stream</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => setFrame(0)}
                  className="px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-colors flex items-center justify-center"
                  title="Restart Frame Loop"
                >
                  <RefreshCw size={12} className={isPlaying ? "animate-spin" : ""} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
