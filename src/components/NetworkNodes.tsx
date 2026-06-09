import React, { useState, useEffect } from "react";
import { Globe, RefreshCw, Layers, CheckCircle, Wifi, ShieldAlert } from "lucide-react";

interface EdgeNode {
  city: string;
  region: string;
  lag: number;
  cpu: number;
  status: "idle" | "optimizing" | "synchronized";
}

export default function NetworkNodes() {
  const [nodes, setNodes] = useState<EdgeNode[]>([
    { city: "Tokyo", region: "Asia-Pacific", lag: 14, cpu: 32, status: "synchronized" },
    { city: "London", region: "Europe West", lag: 42, cpu: 56, status: "synchronized" },
    { city: "New York", region: "US East", lag: 18, cpu: 27, status: "synchronized" },
    { city: "Sydney", region: "Australia SE", lag: 58, cpu: 41, status: "synchronized" },
    { city: "Frankfurt", region: "Europe Central", lag: 38, cpu: 62, status: "synchronized" },
    { city: "São Paulo", region: "South America", lag: 65, cpu: 18, status: "synchronized" }
  ]);
  const [isSyncingAll, setIsSyncingAll] = useState(false);
  const [syncPercentage, setSyncPercentage] = useState(100);
  const [syncLogs, setSyncLogs] = useState<string[]>([
    "Edge packet pipeline online & secured",
    "All worldwide routing paths are synchronized"
  ]);

  // Simulate subtle lag fluctuation
  useEffect(() => {
    if (isSyncingAll) return;
    const interval = setInterval(() => {
      setNodes(prev =>
        prev.map(node => ({
          ...node,
          lag: Math.max(2, node.lag + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3)),
          cpu: Math.min(95, Math.max(10, node.cpu + (Math.random() > 0.5 ? 2 : -2) * Math.floor(Math.random() * 4)))
        }))
      );
    }, 2800);
    return () => clearInterval(interval);
  }, [isSyncingAll]);

  const handleSyncPulse = () => {
    setIsSyncingAll(true);
    setSyncPercentage(0);
    setSyncLogs([
      "Triggering deep global alignment sequence (Quantum Tunnel)...",
      "Broadcasting synchronization vectors to edge hubs..."
    ]);

    // Set nodes to optimizing
    setNodes(prev => prev.map(n => ({ ...n, status: "optimizing" })));

    let progress = 0;
    const progressTimer = setInterval(() => {
      progress += 10;
      setSyncPercentage(progress);

      if (progress === 30) {
        setSyncLogs(prev => [...prev, "Synchronized Tokyo core [Latency: 0.8ms]", "Synchronized US East routes [Latency: 1.1ms]"]);
        setNodes(curr => curr.map(n => (n.city === "Tokyo" || n.city === "New York" ? { ...n, lag: 1, status: "synchronized" } : n)));
      }
      if (progress === 60) {
        setSyncLogs(prev => [...prev, "Secured London optical relay [Latency: 1.2ms]", "Aligning Sydney & Frankfurt routers"]);
        setNodes(curr => curr.map(n => (n.city === "London" || n.city === "Frankfurt" ? { ...n, lag: 1, status: "synchronized" } : n)));
      }
      if (progress === 90) {
        setSyncLogs(prev => [...prev, "Stabilizing southern hemisphere channels", "Verifying orbital Byzantine-proof integrity"]);
        setNodes(curr => curr.map(n => (n.city === "Sydney" || n.city === "São Paulo" ? { ...n, lag: 1, status: "synchronized" } : n)));
      }

      if (progress >= 100) {
        clearInterval(progressTimer);
        setIsSyncingAll(false);
        setSyncLogs(prev => [...prev, "SUCCESS: Perfect network coherence accomplished! Global jitter < 0.2ms."]);
        setNodes(curr => curr.map(n => ({ ...n, status: "synchronized" })));
      }
    }, 350);
  };

  return (
    <div id="network-view" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Global Status and Pulse Sync */}
      <div className="lg:col-span-1 p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col text-left text-white justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300">
              <Globe size={20} className={isSyncingAll ? "animate-spin" : ""} />
            </div>
            <div>
              <h4 className="font-bold text-lg font-display leading-tight">Coherence Engine</h4>
              <p className="text-xs text-white/40">Align worldwide node latencies</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/60">Coherence Level</span>
                <span className="font-bold text-emerald-400 font-mono">{syncPercentage}%</span>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${syncPercentage}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-white/50 uppercase tracking-wider block">Pulse Ledger Log</span>
              <div className="h-[140px] overflow-y-auto p-3.5 bg-slate-950/50 rounded-2xl border border-white/5 font-mono text-[10px] space-y-1.5 text-zinc-300 scrollbar-thin">
                {syncLogs.map((log, index) => (
                  <p key={index} className={log.startsWith("SUCCESS") ? "text-emerald-400 font-bold" : log.includes("Synchronized") ? "text-blue-300" : ""}>
                    &gt; {log}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleSyncPulse}
          disabled={isSyncingAll}
          className={`w-full py-3.5 mt-6 px-4 rounded-xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02] ${
            isSyncingAll
              ? "bg-emerald-300/10 text-emerald-200 cursor-not-allowed border border-emerald-500/20"
              : "bg-white text-slate-950 hover:bg-white/90 shadow-white/15"
          }`}
        >
          <RefreshCw size={14} className={isSyncingAll ? "animate-spin" : ""} />
          <span>{isSyncingAll ? "Transmitting Sync Pulse..." : "Overdrive Core Pulse"}</span>
        </button>
      </div>

      {/* Interactive Server Node Grid */}
      <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 text-white">
        {nodes.map((node, index) => (
          <div
            key={index}
            className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl flex flex-col justify-between text-left hover:bg-white/10 transition-all group"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-white/40">{node.region}</span>
                <h5 className="font-extrabold text-xl mt-0.5 tracking-tight">{node.city}</h5>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold">
                <Wifi size={10} className="text-emerald-400 animate-pulse" />
                <span className="font-mono text-white/80">{node.lag} ms</span>
              </div>
            </div>

            {/* Performance Bars */}
            <div className="space-y-3 mt-6">
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-semibold text-white/60">
                  <span>Routing Core Utilization</span>
                  <span>{node.cpu}%</span>
                </div>
                <div className="h-1 w-full bg-white/10 rounded overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      node.cpu > 75 ? "bg-rose-400" : node.cpu > 50 ? "bg-yellow-400" : "bg-blue-400"
                    }`}
                    style={{ width: `${node.cpu}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex justify-between items-center text-[11px] pt-1">
                <span className="text-white/40">Synchronization</span>
                <span
                  className={`font-semibold text-[10px] uppercase px-2 py-0.5 rounded ${
                    node.status === "synchronized"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/10"
                      : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/10"
                  }`}
                >
                  {node.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
