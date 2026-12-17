"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Terminal, GitBranch, ShieldCheck } from "lucide-react";

interface AgentStep {
  id: number;
  title: string;
  action: string;
  cardHeader: string;
  cardBadge: string;
  cardLines: string[];
  metric: string;
}

const STEPS: AgentStep[] = [
  {
    id: 1,
    title: "Generate Flask Target App",
    action: "ollama_build()",
    cardHeader: "AEGIS IDE / Local LLM Builder",
    cardBadge: "STEP 1 • BUILD",
    cardLines: [
      "$ aegis generate --runtime ollama --framework flask",
      "✓ Synthesized routes, templates & SQLite layer",
      "✓ Mounted isolated sandbox workspace",
    ],
    metric: "1/6",
  },
  {
    id: 2,
    title: "Run Adversarial Fuzzer",
    action: "fuzz_routes()",
    cardHeader: "AEGIS Fuzzer / Security Probe",
    cardBadge: "STEP 2 • PROBE",
    cardLines: [
      "→ Probing path-traversal & cross-site WebSocket vectors",
      "⚠ Exploit reproduced on /api/upload?file=../../etc",
      "→ Capturing deterministic exploit trace",
    ],
    metric: "2/6",
  },
  {
    id: 3,
    title: "Synthesize Security Patch",
    action: "patch_code()",
    cardHeader: "AEGIS Patch Engine / Diff",
    cardBadge: "STEP 3 • PATCH",
    cardLines: [
      "+ Enforced os.path.realpath() & root boundary check",
      "+ Added origin validation on WebSocket handshake",
      "✓ Candidate patch queued for Verified Patch Gate",
    ],
    metric: "3/6",
  },
  {
    id: 4,
    title: "Verified Patch Gate",
    action: "verify_gate()",
    cardHeader: "Patch Gate / Exploit + Regression",
    cardBadge: "STEP 4 • VERIFY",
    cardLines: [
      "✓ Exploit payload blocked (403 Forbidden)",
      "✓ Valid application routes still return 200 OK",
      "✓ Gate passed — failed patches auto-rolled back",
    ],
    metric: "4/6",
  },
  {
    id: 5,
    title: "Execute 100+ Pytest Suite",
    action: "run_pytest()",
    cardHeader: "GitHub Actions / Linux & Windows CI",
    cardBadge: "STEP 5 • CI",
    cardLines: [
      "$ pytest -q --cov=aegis (Linux + Windows)",
      "✓ 104 passed, 0 failed in 2.84s",
      "✓ Zero unsafe dependency-install regressions",
    ],
    metric: "5/6",
  },
  {
    id: 6,
    title: "Ship Verified Release",
    action: "commit_gate()",
    cardHeader: "Verified Build / @Harsh-empire",
    cardBadge: "STEP 6 • SHIPPED",
    cardLines: [
      "✓ Security-hardened Flask app exported",
      "✓ Full audit log & exploit proof archived",
      "Ready for production deployment.",
    ],
    metric: "6/6",
  },
];

export default function InteractiveAgentShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STEPS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentStep = STEPS[activeIndex];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-[#050505] border-t border-white/5 py-28 px-6 md:px-10 font-readex overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <span className="text-[#00ffcc] text-xs font-mono uppercase tracking-widest block mb-3">
            // aegis adversarial verification loop
          </span>
          <h2 className="text-white font-medium lowercase text-4xl md:text-6xl tracking-tighter mb-4">
            autonomous execution.
          </h2>
          <p className="text-white/55 text-sm md:text-base max-w-xl lowercase leading-relaxed">
            how aegis builds, fuzzes, patches, and gates llm-generated apps with 100+ automated pytest checks before any fix is accepted.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0a0a0a] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Step-by-Step Checklist */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-white/40 mb-4 pb-3 border-b border-white/10">
              <span>TASK • VERIFIED PATCH GATE</span>
              <span className="text-[#00ffcc]">STEP {currentStep.metric}</span>
            </div>

            <div className="flex flex-col gap-2.5">
              {STEPS.map((step, idx) => {
                const isDone = idx < activeIndex;
                const isActive = idx === activeIndex;
                return (
                  <button
                    type="button"
                    key={step.id}
                    onClick={() => {
                      setIsPaused(true);
                      setActiveIndex(idx);
                    }}
                    className={`relative z-20 w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#151515] border-[#ff6b35]/60 shadow-[0_0_20px_rgba(255,107,53,0.15)]"
                        : isDone
                        ? "bg-white/[0.02] border-white/10 opacity-85"
                        : "bg-transparent border-white/5 opacity-50 hover:opacity-80"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-[#00ffcc] shrink-0" />
                      ) : isActive ? (
                        <span className="w-4 h-4 rounded-full border-2 border-[#ff6b35] flex items-center justify-center shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b35] animate-ping" />
                        </span>
                      ) : (
                        <Circle className="w-4 h-4 text-white/30 shrink-0" />
                      )}
                      <span
                        className={`text-sm lowercase ${
                          isActive ? "text-white font-medium" : "text-white/75"
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-white/40 hidden sm:inline">
                      {step.action}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-xs font-mono">Checks:</span>
                <div className="flex items-center gap-1.5">
                  {STEPS.map((s, idx) => (
                    <span
                      key={s.id}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        idx <= activeIndex ? "bg-[#00ffcc]" : "bg-white/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <span className="text-white font-mono text-lg font-medium">
                {currentStep.metric}
              </span>
            </div>
          </div>

          {/* Right: 3D Perspective Tilted Floating Card Stack */}
          <div
            className="lg:col-span-7 relative h-[360px] sm:h-[420px] flex items-center justify-center"
            style={{ perspective: "1200px" }}
          >
            <div className="absolute w-72 h-72 bg-[#00ffcc]/10 blur-[100px] rounded-full pointer-events-none" />

            <motion.div
              animate={{
                rotateY: -12,
                rotateX: 8,
                y: 26,
                x: 18,
                scale: 0.92,
              }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              className="absolute w-[90%] max-w-md h-[250px] rounded-2xl border border-white/10 bg-[#111111]/90 p-6 shadow-2xl pointer-events-none"
            >
              <div className="flex items-center justify-between text-white/30 text-[10px] font-mono mb-4">
                <span className="flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5" /> Harsh-empire/aegis
                </span>
                <span>CI / PYTEST</span>
              </div>
              <div className="space-y-2.5">
                <div className="h-2.5 w-3/4 bg-white/10 rounded" />
                <div className="h-2.5 w-1/2 bg-white/5 rounded" />
                <div className="h-2.5 w-5/6 bg-white/5 rounded" />
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                onClick={() => {
                  setIsPaused(true);
                  setActiveIndex((prev) => (prev + 1) % STEPS.length);
                }}
                initial={{ opacity: 0, rotateY: -18, rotateX: 12, y: 20, scale: 0.94 }}
                animate={{ opacity: 1, rotateY: -10, rotateX: 6, y: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -4, rotateX: 2, y: -20, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 240, damping: 24 }}
                className="relative z-10 w-[92%] max-w-md rounded-2xl border border-[#00ffcc]/30 bg-[#070707]/95 backdrop-blur-xl p-6 shadow-[0_25px_70px_rgba(0,0,0,0.9)] cursor-pointer"
              >
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#ff6b35]/15 text-[#ff6b35] border border-[#ff6b35]/30">
                    {currentStep.cardBadge}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-white text-sm font-medium mb-4">
                  <Terminal className="w-4 h-4 text-[#00ffcc]" />
                  <span className="font-mono text-xs text-white/85">
                    {currentStep.cardHeader}
                  </span>
                </div>

                <div className="bg-black/80 rounded-xl border border-white/10 p-4 font-mono text-xs space-y-2.5 mb-4">
                  {currentStep.cardLines.map((line, i) => (
                    <motion.div
                      key={line}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.12 }}
                      className={
                        line.startsWith("✓")
                          ? "text-[#27c93f]"
                          : line.startsWith("+")
                          ? "text-[#00ffcc]"
                          : line.startsWith("⚠")
                          ? "text-[#ffbd2e]"
                          : "text-white/75"
                      }
                    >
                      {line}
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-white/40">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00ffcc]" />
                    Verified Patch Gate
                  </span>
                  <span>Click card or any step</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
