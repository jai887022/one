import React, { useState, useEffect, useRef } from "react";
import { Terminal, Shield, Cpu, RefreshCw, X } from "lucide-react";

interface CommandLineConsoleProps {
  onClose: () => void;
}

export default function CommandLineConsole({ onClose }: CommandLineConsoleProps) {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<string[]>([
    "NEXUS Core Operating System v2.0.1 (Quant-Ready)",
    "Initializing neural transport layer... SUCCESS",
    "Edge node link state: STABLE [Active: 47/47 nodes]",
    "Type 'help' for available system command directives.",
    ""
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const executeCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    let response: string[] = [];

    switch (cleanCmd) {
      case "help":
        response = [
          `> ${cmd}`,
          "Available directives:",
          "  help     - Show available command directives",
          "  status   - Render network core telemetry and health checks",
          "  sync     - Run zero-latency edge node optimization pulse",
          "  optimize - Upgrade running models to dual-edge neural sync",
          "  clear    - Flush intelligence interface log stack",
          "  exit     - Shutdown intelligence console"
        ];
        break;
      case "status":
        response = [
          `> ${cmd}`,
          "--- NEXUS INTELLIGENCE PORT TELEMETRY ---",
          "SYSTEM INGRESS: Ready / 0.0.0.0:3000",
          "STABILITY PROTOCOL: ACTIVE",
          "NEURAL DECAY RATE: 0.0001%",
          "EDGE CONCURRENT SYNC LAGS: 3.4ms (Avg)",
          "QUANTUM SECURITY STATUS: ARMED & IMMUNE",
          "MODEL INTEGRITY: 100.0% [Stable Dual-Path Neural]"
        ];
        break;
      case "sync":
        response = [
          `> ${cmd}`,
          "Initiating wide edge synchronization pulse...",
          "Locking quantum secure channels...",
          "Adjusting neural alignment weights...",
          "Edge jitter resolved: 100% sync achieved.",
          "Network latency synchronized to <=1.1ms global average."
        ];
        break;
      case "optimize":
        response = [
          `> ${cmd}`,
          "Optimizing dual-path model routing tensors...",
          "Epoch gradient steps scaled: x2.4 speed boost.",
          "Memory storage compressed by 41% via local bit-packing.",
          "Core neural performance is optimized."
        ];
        break;
      case "clear":
        setLogs([]);
        return;
      case "exit":
        onClose();
        return;
      default:
        response = [
          `> ${cmd}`,
          `Directives error: '${cmd}' is unrecognized. Type 'help' for instructions.`
        ];
        break;
    }

    setLogs(prev => [...prev, ...response, ""]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userCommand = input;
    setInput("");

    if (userCommand.trim().toLowerCase() === "sync" || userCommand.trim().toLowerCase() === "optimize") {
      setIsProcessing(true);
      setLogs(prev => [...prev, `> ${userCommand}`, "Connecting to edge grid controllers...", "Running tasks..."]);
      setTimeout(() => {
        executeCommand(userCommand);
        setIsProcessing(false);
      }, 1200);
    } else {
      executeCommand(userCommand);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div id="cli-console" className="flex flex-col h-[420px] bg-slate-950/70 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-2xl text-left shadow-2xl font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-2 text-white/50">
          <Terminal size={14} className="text-blue-400 animate-pulse" />
          <span className="font-semibold text-blue-300">nexus_core_cli // v2.0</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/50"></span>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-md ml-2 transition-colors text-white/40 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Output Console Logs */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1.5 text-zinc-300 scrollbar-thin scrollbar-thumb-white/10">
        {logs.map((log, index) => {
          if (log.startsWith(">")) {
            return (
              <p key={index} className="text-white font-semibold">
                <span className="text-blue-400 mr-2">nexus$</span>
                {log.substring(2)}
              </p>
            );
          }
          if (log.includes("SUCCESS") || log.includes("STABLE") || log.includes("ACTIVE") || log.includes("100%")) {
            return (
              <p key={index} className="text-emerald-400">
                {log}
              </p>
            );
          }
          if (log.includes("error")) {
            return (
              <p key={index} className="text-rose-400">
                {log}
              </p>
            );
          }
          return <p key={index}>{log}</p>;
        })}
        {isProcessing && (
          <div className="flex items-center gap-2 text-blue-400 py-1">
            <RefreshCw size={12} className="animate-spin" />
            <span>Computing edge matrix sync alignment...</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick Access Actions Bar */}
      <div className="px-4 py-2 bg-white/5 border-y border-white/5 flex flex-wrap gap-2 justify-start items-center">
        <span className="text-white/40 text-[10px] mr-1 uppercase font-bold tracking-widest">Directives:</span>
        <button
          onClick={() => executeCommand("status")}
          className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] text-white/80 transition-colors"
          disabled={isProcessing}
        >
          Check Status
        </button>
        <button
          onClick={() => executeCommand("sync")}
          className="px-2 py-1 rounded bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/25 text-[10px] text-blue-300 transition-colors"
          disabled={isProcessing}
        >
          Sync Grid
        </button>
        <button
          onClick={() => executeCommand("optimize")}
          className="px-2 py-1 rounded bg-emerald-500/5 hover:bg-emerald-500/15 border border-emerald-500/20 text-[10px] text-emerald-300 transition-colors"
          disabled={isProcessing}
        >
          Optimize App
        </button>
        <button
          onClick={() => executeCommand("clear")}
          className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 border border-white/15 text-[10px] text-neutral-400 transition-colors ml-auto"
          disabled={isProcessing}
        >
          Clear Logs
        </button>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-3 bg-slate-900/90 border-t border-white/5 flex items-center gap-2">
        <span className="text-blue-400 font-bold text-sm">nexus$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type status, sync, optimize or help..."
          className="flex-1 bg-transparent border-0 outline-0 ring-0 p-0 text-white placeholder-white/30 text-xs focus:ring-0"
          autoFocus
          disabled={isProcessing}
        />
        <button 
          type="submit"
          className="px-3 py-1 rounded bg-white/10 text-white hover:bg-white/20 transition-colors text-[11px] font-semibold"
          disabled={isProcessing}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
