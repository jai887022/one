import React, { useState } from "react";
import { Check, Cpu, Sparkles, Server } from "lucide-react";

export default function PricingCalculator() {
  const [nodes, setNodes] = useState(15);
  const [tier, setTier] = useState<"hobby" | "operator" | "enterprise">("operator");

  // Dynamic pricing factors
  const baseCostPerNode = 4.2;
  const calculateCost = () => {
    if (nodes <= 3) return 0;
    if (nodes > 150) return -1; // custom quote
    return Math.floor(nodes * baseCostPerNode + 29);
  };

  const calculatedCost = calculateCost();

  return (
    <div id="pricing-workspace" className="space-y-12 text-white">
      {/* Dynamic Slide Estimator */}
      <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl text-left max-w-3xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h4 className="font-bold text-xl font-display text-white flex items-center gap-2">
              <Server size={20} className="text-blue-400" />
              Edge Deployment Estimator
            </h4>
            <p className="text-xs text-white/40">Adjust node allocations to calculate real-time rates</p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/25 text-xs font-semibold text-blue-300">
            <Sparkles size={12} className="text-yellow-400" />
            <span>Recommended: Operator Scale</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center font-mono">
            <span className="text-sm text-white/60">Active Decentralized Nodes</span>
            <span className="text-2xl font-black text-indigo-300">{nodes} Nodes</span>
          </div>

          <div className="relative">
            <input
              type="range"
              min="1"
              max="200"
              step="1"
              value={nodes}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setNodes(val);
                if (val <= 3) setTier("hobby");
                else if (val > 150) setTier("enterprise");
                else setTier("operator");
              }}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-400"
            />
            <div className="flex justify-between text-[10px] text-white/35 font-semibold pt-1">
              <span>1 Node (Free Tier)</span>
              <span>75 Nodes</span>
              <span>150 Nodes</span>
              <span>200+ Nodes (Custom)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5">
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Estimated Monthly</span>
            <p className="text-3xl font-extrabold mt-1 font-mono text-white">
              {calculatedCost === 0 ? (
                "Free"
              ) : calculatedCost === -1 ? (
                "Contact"
              ) : (
                <>${calculatedCost}<span className="text-xs font-normal text-white/50">/mo</span></>
              )}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5">
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Coherent Bandwidth</span>
            <p className="text-xl font-bold mt-1.5 font-mono text-emerald-300">
              {nodes <= 3 ? "2 TB / Node" : nodes > 150 ? "Unlimited" : `${Math.floor(nodes * 12 + 100)} TB/mo`}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5">
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider block">Sync Frequency</span>
            <p className="text-xl font-bold mt-1.5 font-mono text-blue-300">
              {nodes <= 3 ? "10 Minutes" : nodes > 150 ? "Quantum Instancy" : "Fast <= 1.2ms Pulse"}
            </p>
          </div>
        </div>
      </div>

      {/* Main Pricing Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
        {/* Hobby Plan */}
        <div
          onClick={() => {
            setTier("hobby");
            setNodes(3);
          }}
          className={`p-6 rounded-3xl backdrop-blur-xl border cursor-pointer transition-all flex flex-col justify-between ${
            tier === "hobby"
              ? "bg-white/10 border-white/30 shadow-2xl scale-[1.01]"
              : "bg-white/5 border-white/10 opacity-70 hover:opacity-90"
          }`}
        >
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h5 className="font-bold text-lg text-white">Edge Hobby</h5>
              {tier === "hobby" && (
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-[10px] font-bold text-indigo-300">
                  Active Focus
                </span>
              )}
            </div>
            <p className="text-white/40 text-xs">For small localized tasks or private sandboxed workflows.</p>
            <div className="pt-2">
              <span className="text-3xl font-black font-mono">$0</span>
              <span className="text-white/40 text-xs font-medium"> / permanent free</span>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs">
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-indigo-400" /> Max 3 active edge nodes
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-indigo-400" /> Standard 10 min sync latency
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-indigo-400" /> SHA-256 local channel
              </li>
            </ul>
          </div>
          <button className="w-full mt-8 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-bold hover:bg-white/20 transition-all">
            Deploy Sandbox
          </button>
        </div>

        {/* Operator Plan */}
        <div
          onClick={() => {
            setTier("operator");
            if (nodes < 4 || nodes > 150) setNodes(45);
          }}
          className={`p-6 rounded-3xl backdrop-blur-xl border cursor-pointer transition-all relative flex flex-col justify-between ${
            tier === "operator"
              ? "bg-white/15 border-blue-400/50 shadow-2xl scale-[1.02] ring-1 ring-blue-400/20"
              : "bg-white/5 border-white/10 opacity-70 hover:opacity-90"
          }`}
        >
          {tier === "operator" && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-blue-500 text-[10px] uppercase font-black text-white tracking-widest shadow-lg shadow-blue-500/20">
              Highly Popular
            </div>
          )}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h5 className="font-bold text-lg text-white">Grid Operator</h5>
              {tier === "operator" && (
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-[10px] font-bold text-blue-300">
                  Active Focus
                </span>
              )}
            </div>
            <p className="text-white/40 text-xs">For global production networks needing zero-latency coordination.</p>
            <div className="pt-2">
              <span className="text-3xl font-black font-mono">
                {nodes <= 3 || nodes > 150 ? "$99" : `$${calculatedCost}`}
              </span>
              <span className="text-white/40 text-xs font-medium"> / custom-scaled</span>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs">
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-emerald-400" /> Up to 150 edge nodes
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-emerald-400" /> Fast &lt;= 1.2ms global sync
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-emerald-400" /> Dual-path neural routing
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-emerald-400" /> 24/7 Core health SLAs
              </li>
            </ul>
          </div>
          <button className="w-full mt-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-505/10 hover:shadow-blue-500/20 transition-all">
            Secure Nodes
          </button>
        </div>

        {/* Enterprise Plan */}
        <div
          onClick={() => {
            setTier("enterprise");
            setNodes(200);
          }}
          className={`p-6 rounded-3xl backdrop-blur-xl border cursor-pointer transition-all flex flex-col justify-between ${
            tier === "enterprise"
              ? "bg-white/10 border-white/30 shadow-2xl scale-[1.01]"
              : "bg-white/5 border-white/10 opacity-70 hover:opacity-90"
          }`}
        >
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h5 className="font-bold text-lg text-white">Quantum Enterprise</h5>
              {tier === "enterprise" && (
                <span className="px-2.5 py-0.5 rounded-full bg-pink-500/10 border border-pink-400/20 text-[10px] font-bold text-pink-300">
                  Active Focus
                </span>
              )}
            </div>
            <p className="text-white/40 text-xs">For critical infrastructure and sovereign military node networks.</p>
            <div className="pt-2">
              <span className="text-3xl font-black font-mono">Custom</span>
              <span className="text-white/40 text-xs font-medium"> / SLA tailored</span>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs">
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-pink-400" /> Infinite active localized nodes
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-pink-400" /> Quantum-resistant key sync
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-pink-400" /> Full Byzantine fault tolerance
              </li>
              <li className="flex items-center gap-2 text-white/70">
                <Check size={12} className="text-pink-400" /> Dedicated edge operations engineer
              </li>
            </ul>
          </div>
          <button className="w-full mt-8 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-bold hover:bg-white/20 transition-all">
            Consult Architect
          </button>
        </div>
      </div>
    </div>
  );
}
