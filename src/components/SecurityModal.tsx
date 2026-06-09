import React, { useState, useEffect } from "react";
import { Shield, RefreshCw, X, Check, Lock, ShieldCheck } from "lucide-react";

interface SecurityModalProps {
  onClose: () => void;
}

export default function SecurityModal({ onClose }: SecurityModalProps) {
  const [entropyGrade, setEntropyGrade] = useState(256);
  const [isRotating, setIsRotating] = useState(false);
  const [rotatedKeysCount, setRotatedKeysCount] = useState(1);
  const [cipherLogs, setCipherLogs] = useState<string[]>([
    "Security shield operational: Quantum Immune (Grid L3)",
    "SHA-512 state locked: entropy OK"
  ]);

  const triggerRotation = () => {
    setIsRotating(true);
    setCipherLogs((prev) => [...prev, `Initiating ${entropyGrade}-bit key rotators...`]);

    setTimeout(() => {
      setCipherLogs((prev) => [
        ...prev,
        `rekey: [Consensus Pool Check] confirmed active state`,
        `rekey: Generating dynamic polynomial coefficients...`
      ]);
    }, 600);

    setTimeout(() => {
      const hexKey = Array.from({ length: entropyGrade / 16 }, () =>
        Math.floor(Math.random() * 16).toString(16)
      ).join("").toUpperCase();
      
      setCipherLogs((prev) => [
        ...prev,
        `rekey: ROTATION SUCCESSFUL [Key index: ${rotatedKeysCount + 1}]`,
        `ROTATED_HEX_KEY: ${hexKey.substring(0, 16)}...${hexKey.substring(hexKey.length - 8)}`
      ]);
      setRotatedKeysCount((c) => c + 1);
      setIsRotating(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-lg rounded-3xl bg-slate-900/60 border border-white/10 shadow-2xl p-6 md:p-8 relative backdrop-blur-2xl text-left text-white overflow-hidden">
        {/* Glowing safety orb */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl"></div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-white/50 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300">
              <ShieldCheck size={22} className={isRotating ? "animate-pulse lg:scale-110" : ""} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-display leading-tight">Quantum Shield Hub</h3>
              <p className="text-xs text-white/40">Manage sub-latency encryption layers</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/60">Entropy Complexity Layer</span>
                <span className="font-bold text-emerald-400 font-mono">{entropyGrade}-bit SHA</span>
              </div>
              <div className="flex gap-2">
                {[128, 256, 512].map((bit) => (
                  <button
                    key={bit}
                    onClick={() => setEntropyGrade(bit)}
                    disabled={isRotating}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                      entropyGrade === bit
                        ? "bg-emerald-500/25 border border-emerald-400/30 text-emerald-300"
                        : "bg-white/5 hover:bg-white/10 border border-white/5 text-white/50"
                    }`}
                  >
                    {bit} bit
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-white/50 uppercase tracking-wider block">Shield telemetry stream</span>
              <div className="h-[130px] overflow-y-auto p-3.5 bg-slate-950/60 rounded-2xl border border-white/5 font-mono text-[10px] space-y-1 text-zinc-300 scrollbar-thin">
                {cipherLogs.map((log, idx) => (
                  <p key={idx} className={log.includes("SUCCESS") ? "text-emerald-400 font-bold animate-pulse" : log.startsWith("ROTATED") ? "text-blue-300" : ""}>
                    &gt; {log}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={triggerRotation}
              disabled={isRotating}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg transition-transform hover:scale-[1.01] ${
                isRotating
                  ? "bg-slate-800 text-white/40 cursor-not-allowed"
                  : "bg-white text-slate-950 hover:bg-white/95 shadow-white/5"
              }`}
            >
              <RefreshCw size={13} className={isRotating ? "animate-spin" : ""} />
              <span>{isRotating ? "Refreshing Cipher Matrix..." : "Rotate Endpoint Keys"}</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold transition-colors"
            >
              Secure Lock
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
