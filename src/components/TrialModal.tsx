import React, { useState } from "react";
import { Check, Shield, Copy, X, Key, Terminal, ArrowRight } from "lucide-react";

interface TrialModalProps {
  onClose: () => void;
}

export default function TrialModal({ onClose }: TrialModalProps) {
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("APAC_Tokyo_01");
  const [phase, setPhase] = useState<"fill" | "generating" | "completed">("fill");
  const [generatedKey, setGeneratedKey] = useState("");
  const [copystate, setCopystate] = useState("Copy Access Key");
  const [logs, setLogs] = useState<string[]>([]);
  const [agreementChecked, setAgreementChecked] = useState(false);

  const startKeyGeneration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !agreementChecked) return;

    setPhase("generating");
    setLogs(["Registering client email credential...", "Reaching out to consensus edge pools..."]);

    setTimeout(() => {
      setLogs(prev => [...prev, "consensus: OK (Byzantine Quorum accepted)", "Spinning up dedicated virtual routing partition..."]);
    }, 600);

    setTimeout(() => {
      setLogs(prev => [...prev, `Assigning cluster region index: ${region}`, "Injecting secure dual-path routing binaries..."]);
    }, 1200);

    setTimeout(() => {
      const mockKey = `NXS_KEY_${Math.random().toString(36).substring(2, 10).toUpperCase()}_${region.toUpperCase()}_SECURE`;
      setGeneratedKey(mockKey);
      setLogs(prev => [...prev, "Locking local environment key... READY"]);
      setPhase("completed");
    }, 2000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedKey);
    setCopystate("Copied Key!");
    setTimeout(() => setCopystate("Copy Access Key"), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-lg rounded-3xl bg-slate-900/60 border border-white/10 shadow-2xl p-6 md:p-8 relative backdrop-blur-2xl text-left text-white overflow-hidden">
        {/* Decorative corner glows */}
        <div className="absolute -top-16 -right-16 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-white/50 hover:text-white relative z-20"
        >
          <X size={20} />
        </button>

        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-500 shadow-md">
              <Key size={18} className="text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-display leading-tight">Deploy Edge Workspace</h3>
              <p className="text-xs text-white/40">Launch a secure 14-day Nexus sandbox partition</p>
            </div>
          </div>

          {phase === "fill" && (
            <form onSubmit={startKeyGeneration} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-white/50 block uppercase tracking-wider">Corporate Hub Mail</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950/50 border border-white/10 text-xs font-semibold focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/20 transition-all text-white placeholder-white/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-white/50 block uppercase tracking-wider">Consensus Cluster Region</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950/50 border border-white/10 text-xs font-semibold focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/20 transition-all text-white"
                >
                  <option value="APAC_Tokyo_01">APAC (Tokyo, Japan - Alpha Cluster)</option>
                  <option value="US_Virginia_02">US_EAST (N. Virginia - Beta Cluster)</option>
                  <option value="EU_Frankfurt_09">EMEA (Frankfurt, Germany - Gamma Cluster)</option>
                  <option value="SA_Brazil_04">AMER_SOUTH (São Paulo, Brazil - Theta Cluster)</option>
                </select>
              </div>

              <div className="flex items-start gap-2.5 pt-1.5">
                <input
                  type="checkbox"
                  id="agreements"
                  checked={agreementChecked}
                  onChange={(e) => setAgreementChecked(e.target.checked)}
                  className="mt-0.5 rounded border-white/10 bg-slate-950/40 text-blue-500 focus:ring-0"
                />
                <label htmlFor="agreements" className="text-[10px] text-white/40 leading-normal select-none">
                  I accept the Nexus distributed operations policy, including terms covering Byzantine fault resistance telemetry feedback.
                </label>
              </div>

              <button
                type="submit"
                disabled={!agreementChecked || !email}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 mt-2 shadow-lg transition-transform hover:scale-[1.01] ${
                  agreementChecked && email
                    ? "bg-white text-slate-950 hover:bg-white/95 shadow-white/5"
                    : "bg-white/5 text-white/30 cursor-not-allowed border border-white/5 hover:scale-100"
                }`}
              >
                <span>Provision Node Access Key</span>
                <ArrowRight size={14} />
              </button>
            </form>
          )}

          {phase === "generating" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-blue-400 font-mono text-xs">
                <Terminal size={14} className="animate-pulse" />
                <span>Generating secure registration keypairs...</span>
              </div>
              <div className="p-4 bg-slate-950/60 rounded-2xl border border-white/5 font-mono text-[10px] text-slate-300 space-y-1 h-[140px] overflow-y-auto scrollbar-thin">
                {logs.map((log, i) => (
                  <p key={i} className={log.includes("consen") ? "text-blue-300" : log.includes("READY") ? "text-emerald-400" : ""}>
                    &gt; {log}
                  </p>
                ))}
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-[pulse_1.5s_infinite]"></div>
              </div>
            </div>
          )}

          {phase === "completed" && (
            <div className="space-y-5 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/25 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                <Check size={24} className="stroke-[3px]" />
              </div>

              <div>
                <h4 className="font-extrabold text-lg text-white font-display">Workspace Key Provisioned</h4>
                <p className="text-xs text-white/40 mt-1 leading-relaxed">
                  Use this dedicated authorization vector to login or boot localized edge nodes.
                </p>
              </div>

              <div className="p-4 bg-slate-950/60 border border-white/5 rounded-2xl text-left space-y-2 relative">
                <span className="text-[9px] font-bold text-white/40 block uppercase tracking-wider">CLUSTER_ACCESS_SECRET</span>
                <p className="font-mono text-xs text-white bg-slate-900 border border-white/5 p-2 rounded-lg break-all select-all font-semibold">
                  {generatedKey}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className="flex-1 py-3 px-4 rounded-xl bg-white text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
                >
                  <Copy size={13} />
                  <span>{copystate}</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold transition-colors"
                >
                  Close Funnel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
