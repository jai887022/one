import React, { useState, useEffect } from "react";
import { Sliders, Cpu, Activity, Sparkles, Send, Play, CheckCircle2 } from "lucide-react";

export default function NeuralSimulator() {
  const [learningRate, setLearningRate] = useState(0.012);
  const [entropy, setEntropy] = useState(0.42);
  const [layerCount, setLayerCount] = useState(12);
  const [syncProtocol, setSyncProtocol] = useState("Paxos-Edge");
  const [isRunning, setIsRunning] = useState(false);
  const [accuracy, setAccuracy] = useState(84.3);
  const [loss, setLoss] = useState(0.38);
  const [stepRecords, setStepRecords] = useState<{ step: number; acc: number; loss: number }[]>([]);
  const [activeSignalIndex, setActiveSignalIndex] = useState(0);

  // Simulation signal nodes
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSignalIndex(prev => (prev + 1) % 6);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const handleSimulate = () => {
    setIsRunning(true);
    setStepRecords([]);
    setLoss(0.48);
    setAccuracy(72.4);

    let currentStep = 0;
    const stepsTotal = 25;

    const interval = setInterval(() => {
      currentStep++;
      setLoss(prev => Math.max(0.012, +(prev - Math.random() * 0.04 - 0.01).toFixed(4)));
      setAccuracy(prev => Math.min(99.98, +(prev + Math.random() * 2.2 + 0.4).toFixed(2)));

      setStepRecords(prev => [
        ...prev,
        {
          step: currentStep,
          acc: Math.min(99.98, 72.4 + (currentStep * (27.5 / stepsTotal)) + Math.random() * 1.5),
          loss: Math.max(0.012, 0.48 - (currentStep * (0.47 / stepsTotal)) + Math.random() * 0.02)
        }
      ]);

      if (currentStep >= stepsTotal) {
        clearInterval(interval);
        setIsRunning(false);
        setLoss(0.012);
        setAccuracy(99.87);
      }
    }, 120);
  };

  return (
    <div id="neural-workspace" className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-white">
      {/* Parameter Inputs Panel */}
      <div className="lg:col-span-4 p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-6 text-left">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300">
            <Sliders size={20} />
          </div>
          <div>
            <h4 className="font-bold text-lg leading-tight font-display">Tuning Matrix</h4>
            <p className="text-xs text-white/40">Calibrate neural routing parameters</p>
          </div>
        </div>

        <div className="space-y-5 flex-1">
          {/* Learning Rate Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-white/60">Learning Vector Velocity</span>
              <span className="text-indigo-300 font-mono">{learningRate}</span>
            </div>
            <input
              type="range"
              min="0.001"
              max="0.100"
              step="0.001"
              value={learningRate}
              onChange={(e) => setLearningRate(parseFloat(e.target.value))}
              disabled={isRunning}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-400"
            />
          </div>

          {/* Entropy Threshold Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-white/60">Entropy Decay Target</span>
              <span className="text-emerald-300 font-mono">{entropy}</span>
            </div>
            <input
              type="range"
              min="0.10"
              max="1.00"
              step="0.02"
              value={entropy}
              onChange={(e) => setEntropy(parseFloat(e.target.value))}
              disabled={isRunning}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />
          </div>

          {/* Layer Count Dropdown */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-white/60">Neural Engine Layers</label>
            <select
              value={layerCount}
              onChange={(e) => setLayerCount(parseInt(e.target.value))}
              disabled={isRunning}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900/50 border border-white/10 text-xs font-medium focus:outline-none focus:border-indigo-400 transition-colors"
            >
              <option value="6">6-Layer Thin Mesh</option>
              <option value="12">12-Layer Proprietary Grid</option>
              <option value="24">24-Layer Heavy Volumetric</option>
              <option value="48">48-Layer Quantum Deep Stack</option>
            </select>
          </div>

          {/* Decent Sync Protocol */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-white/60">Synchronous Protocol Model</label>
            <select
              value={syncProtocol}
              onChange={(e) => setSyncProtocol(e.target.value)}
              disabled={isRunning}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900/50 border border-white/10 text-xs font-medium focus:outline-none focus:border-indigo-400 transition-colors"
            >
              <option value="Quorum">Quorum Consistency</option>
              <option value="Paxos-Edge">Paxos-Edge (Strict Byzantine Proof)</option>
              <option value="Dynamic-Weight">Dynamic Neural Weight Splice</option>
              <option value="Zero-Jitter">Zero-Jitter Tunnel (L2-Pulse)</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSimulate}
          disabled={isRunning}
          className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02] ${
            isRunning
              ? "bg-indigo-300/10 text-indigo-200 cursor-not-allowed border border-indigo-500/20"
              : "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-indigo-500/20 hover:shadow-indigo-500/30"
          }`}
        >
          {isRunning ? (
            <>
              <Activity className="animate-spin text-indigo-300" size={16} />
              <span>Calibrating Neural Sync Tensors...</span>
            </>
          ) : (
            <>
              <Play fill="currentColor" size={14} className="text-white" />
              <span>Initiate Model Fusion</span>
            </>
          )}
        </button>
      </div>

      {/* Simulator Visual Canvas & Results Panel */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        <div className="flex-1 p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col text-left">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="font-bold text-lg font-display text-white">Neural Synaptic Visualizer</h4>
              <p className="text-xs text-white/40">Watch real-time decentralized synaptic pathway delivery</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-xs font-semibold text-indigo-300">
              <span className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75 ${isRunning ? "duration-500" : ""}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 bg-indigo-500`}></span>
              </span>
              <span>{isRunning ? "Fusion Cycle Iterating" : "Grid Core Idle"}</span>
            </div>
          </div>

          {/* Interactive Neural Net SVG */}
          <div className="relative flex-1 min-h-[220px] bg-slate-950/40 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center">
            {/* Ambient Background Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:16px_16px]"></div>

            <svg viewBox="0 0 500 200" className="w-full h-full max-h-[220px] relative z-10 p-4">
              {/* Synapses lines */}
              <g stroke="currentColor" strokeWidth="0.75" className="text-white/10">
                <line x1="60" y1="100" x2="160" y2="50" />
                <line x1="60" y1="100" x2="160" y2="150" strokeWidth={activeSignalIndex === 1 ? "1.5" : "0.75"} className={activeSignalIndex === 1 ? "text-indigo-400" : ""} />
                
                <line x1="160" y1="50" x2="280" y2="50" />
                <line x1="160" y1="50" x2="280" y2="100" strokeWidth={activeSignalIndex === 2 ? "1.5" : "0.75"} className={activeSignalIndex === 2 ? "text-indigo-400" : ""} />
                <line x1="160" y1="150" x2="280" y2="100" strokeWidth={isRunning ? "1.5" : "0.75"} className={isRunning ? "text-blue-400 opacity-50" : ""} />
                <line x1="160" y1="150" x2="280" y2="150" />

                <line x1="280" y1="50" x2="420" y2="100" strokeWidth={activeSignalIndex === 4 ? "1.5" : "0.75"} className={activeSignalIndex === 4 ? "text-indigo-400 animate-pulse" : ""} />
                <line x1="280" y1="100" x2="420" y2="100" />
                <line x1="280" y1="150" x2="420" y2="100" />
              </g>

              {/* Training Flow Dots Animation */}
              {isRunning && (
                <g fill="#818cf8">
                  <circle r="4" className="animate-pulse">
                    <animateMotion dur="1s" repeatCount="indefinite" path="M60,100 L160,50 L280,100 L420,100" />
                  </circle>
                  <circle r="3.5" fill="#34d399">
                    <animateMotion dur="1.3s" repeatCount="indefinite" path="M60,100 L160,150 L280,50 L420,100" />
                  </circle>
                  <circle r="4" fill="#60a5fa">
                    <animateMotion dur="0.8s" repeatCount="indefinite" path="M160,50 L280,150 L420,100" />
                  </circle>
                </g>
              )}

              {/* Edge Node Points */}
              {/* Input Node */}
              <g transform="translate(60, 100)">
                <circle r="12" className="fill-slate-900 stroke-indigo-500/50" strokeWidth="2" />
                <circle r="6" className={`fill-indigo-400 ${isRunning ? "animate-ping" : ""}`} />
                <text y="-18" textAnchor="middle" fill="rgba(255,255,255,0.4)" className="text-[10px] font-mono font-bold tracking-wider">INPUT_PLANE</text>
              </g>

              {/* Hidden Column 1 */}
              <g transform="translate(160, 50)">
                <circle r="10" className="fill-slate-900 stroke-white/20" />
                <circle r="4" className={`fill-indigo-300 ${activeSignalIndex === 0 ? "scale-125" : ""}`} />
              </g>
              <g transform="translate(160, 150)">
                <circle r="10" className="fill-slate-900 stroke-white/20" />
                <circle r="4" className={`fill-indigo-300 ${activeSignalIndex === 1 ? "scale-125" : ""}`} />
              </g>

              {/* Hidden Column 2 */}
              <g transform="translate(280, 50)">
                <circle r="10" className="fill-slate-900 stroke-white/20" strokeWidth="1.5" />
                <circle r="4" className="fill-pink-400" />
              </g>
              <g transform="translate(280, 100)">
                <circle r="10" className="fill-slate-900 stroke-white/20" />
                <circle r="4" className={`fill-emerald-400 ${activeSignalIndex === 2 ? "scale-125" : ""}`} />
              </g>
              <g transform="translate(280, 150)">
                <circle r="10" className="fill-slate-900 stroke-white/20" />
                <circle r="4" className="fill-indigo-300" />
              </g>

              {/* Output Node */}
              <g transform="translate(420, 100)">
                <circle r="14" className="fill-slate-900 stroke-blue-500/50" strokeWidth="2.5" />
                <circle r="7" className={`fill-indigo-400 ${isRunning ? "animate-pulse" : ""}`} />
                <text y="-20" textAnchor="middle" fill="rgba(255,255,255,0.4)" className="text-[10px] font-mono font-bold tracking-wider">FUSED_OUT</text>
              </g>
            </svg>

            {/* Live Floating Output readout */}
            <div className="absolute bottom-3 right-4 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/10 font-mono text-[10px] text-emerald-400 tracking-tight flex items-center gap-1.5 shadow-md">
              <Sparkles size={11} className="text-yellow-400" />
              <span>Synaptic density: calc({layerCount}x-spline)</span>
            </div>
          </div>
        </div>

        {/* Accuracy and Metrics Board */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg text-left">
            <p className="text-[11px] font-bold text-white/50 tracking-wider uppercase">Active Accuracy</p>
            <p className="text-2xl font-extrabold text-white mt-1 font-mono">{accuracy}%</p>
            <div className="mt-1 h-1 w-full bg-white/10 rounded overflow-hidden">
              <div className="h-full bg-indigo-400 transition-all duration-300" style={{ width: `${accuracy}%` }}></div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg text-left">
            <p className="text-[11px] font-bold text-white/50 tracking-wider uppercase">Friction Loss</p>
            <p className="text-2xl font-extrabold text-indigo-300 mt-1 font-mono">{loss}</p>
            <div className="mt-1 h-1 w-full bg-white/10 rounded overflow-hidden">
              <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${Math.max(0, (1 - loss) * 100)}%` }}></div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg text-left">
            <p className="text-[11px] font-bold text-white/50 tracking-wider uppercase">Epoch Intercept</p>
            <p className="text-2xl font-extrabold text-blue-300 mt-1 font-mono">{isRunning ? stepRecords.length : "Full"}</p>
            <p className="text-[10px] text-white/30 mt-1">Converged steps</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg text-left col-span-2 md:col-span-1">
            <p className="text-[11px] font-bold text-white/50 tracking-wider uppercase">Protocol Sync</p>
            <p className="text-lg font-bold text-emerald-400 mt-1 overflow-hidden text-ellipsis whitespace-nowrap">{syncProtocol}</p>
            <p className="text-[10px] text-white/30 mt-1.5 flex items-center gap-1">
              <CheckCircle2 size={10} className="text-emerald-400" /> Ready for Grid
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
