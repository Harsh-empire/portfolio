"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, RefreshCw, Tag, Eye, Rocket } from "lucide-react";

const STAGES = [
  {
    id: "validate",
    title: "Validate",
    subtitle: "Schema & security gates per stream",
    icon: ShieldCheck,
    side: "left" as const,
  },
  {
    id: "process",
    title: "Process",
    subtitle: "Clean, tokenize, & structure payloads",
    icon: Cpu,
    side: "right" as const,
  },
  {
    id: "sync",
    title: "Sync",
    subtitle: "Kafka & REST real-time orchestration",
    icon: RefreshCw,
    side: "left" as const,
  },
  {
    id: "label",
    title: "Train & Tune",
    subtitle: "ML feature engineering & embeddings",
    icon: Tag,
    side: "right" as const,
  },
  {
    id: "review",
    title: "Review",
    subtitle: "Automated benchmark & accuracy audit",
    icon: Eye,
    side: "left" as const,
  },
];

export default function PipelineFlow() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % (STAGES.length + 1));
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full bg-black/85 backdrop-blur-sm border-t border-white/5 py-28 px-6 md:px-10 font-readex overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Editorial Intro */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <div className="text-[#ff6b35] text-[11px] font-mono uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff6b35] animate-pulse" />
            / architecture pipeline
          </div>
          <h2 className="text-white font-medium lowercase text-4xl md:text-6xl tracking-tighter leading-[0.98] mb-6">
            real-world engineering for physical &amp; frontier ai.
          </h2>
          <p className="text-white/55 text-sm md:text-base leading-relaxed lowercase mb-8 max-w-md">
            from raw telemetry ingestion and kafka streams to validated machine learning inference—every system is built with automated quality gates and continuous feedback loops.
          </p>

          {/* Modality Pills */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-md">
            {[
              "Event Streams (Kafka)",
              "NLP & GenAI Agents",
              "REST Microservices",
              "OCI & Cloud Deploy",
            ].map((item) => (
              <div
                key={item}
                className="px-4 py-3 rounded-xl border border-white/10 bg-[#0a0a0a] text-white/75 text-xs font-mono lowercase hover:border-[#00ffcc]/40 transition-colors"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Animated S-Curve SVG Pipeline */}
        <div className="lg:col-span-7 relative rounded-3xl border border-white/10 bg-[#050505] p-6 sm:p-10 overflow-hidden">
          {/* Input Stream Header */}
          <div className="flex items-center justify-center gap-6 sm:gap-10 mb-6 text-[10px] font-mono uppercase tracking-widest text-white/40">
            {["Telemetry", "Code", "Streams", "Logs"].map((src, i) => (
              <div key={src} className="flex flex-col items-center gap-2">
                <div className="w-7 h-7 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-[#00ffcc]">
                  <span className="text-[10px]">{i + 1}</span>
                </div>
                <span>{src}</span>
              </div>
            ))}
          </div>

          {/* Pipeline Stages with S-Curve SVG */}
          <div className="relative max-w-lg mx-auto py-4">
            {/* Animated Vertical S-Curve & Feedback Path */}
            <svg
              viewBox="0 0 400 540"
              className="absolute inset-0 w-full h-full pointer-events-none"
              fill="none"
            >
              {/* Base S-Curve Path */}
              <path
                id="pipeline-curve"
                d="M 200 10 L 200 55 C 200 85, 110 85, 110 120 C 110 155, 290 155, 290 205 C 290 255, 110 255, 110 305 C 110 355, 290 355, 290 405 C 290 455, 200 455, 200 495 L 200 530"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2"
              />
              {/* Animated Flowing Pulse */}
              <motion.path
                d="M 200 10 L 200 55 C 200 85, 110 85, 110 120 C 110 155, 290 155, 290 205 C 290 255, 110 255, 110 305 C 110 355, 290 355, 290 405 C 290 455, 200 455, 200 495 L 200 530"
                stroke="url(#pulseGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="60 340"
                animate={{ strokeDashoffset: [400, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
              />
              {/* Dashed Feedback Loop */}
              <path
                d="M 330 430 L 365 430 L 365 115 L 330 115"
                stroke="rgba(255,107,53,0.45)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x="375"
                y="275"
                fill="rgba(255,107,53,0.7)"
                fontSize="9"
                fontFamily="monospace"
                transform="rotate(90 375 275)"
                letterSpacing="3"
              >
                FEEDBACK LOOP
              </text>
              <defs>
                <linearGradient id="pulseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00ffcc" />
                  <stop offset="100%" stopColor="#ff6b35" />
                </linearGradient>
              </defs>
            </svg>

            {/* Stage Cards */}
            <div className="relative z-10 flex flex-col gap-6 py-4">
              {STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = activeStage === idx;
                return (
                  <div
                    key={stage.id}
                    onMouseEnter={() => setActiveStage(idx)}
                    className={`flex items-center gap-4 cursor-pointer transition-all duration-300 ${
                      stage.side === "left"
                        ? "justify-start sm:pl-4"
                        : "justify-end sm:pr-10"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-4 px-4 py-3 rounded-2xl border backdrop-blur-md transition-all duration-300 max-w-[260px] ${
                        isActive
                          ? "bg-[#121212] border-[#ff6b35]/60 shadow-[0_0_25px_rgba(255,107,53,0.2)] scale-[1.03]"
                          : "bg-black/80 border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                          isActive
                            ? "bg-[#ff6b35]/15 border-[#ff6b35] text-[#ff6b35]"
                            : "bg-white/5 border-white/15 text-[#00ffcc]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-white text-sm font-medium lowercase">
                          {stage.title}
                        </div>
                        <div className="text-white/45 text-[11px] lowercase leading-snug">
                          {stage.subtitle}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Final Deliver Button */}
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveStage(STAGES.length);
                    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  onMouseEnter={() => setActiveStage(STAGES.length)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-full border transition-all duration-300 cursor-pointer active:scale-95 ${
                    activeStage === STAGES.length
                      ? "bg-[#00ffcc]/15 border-[#00ffcc] text-[#00ffcc] shadow-[0_0_25px_rgba(0,255,204,0.3)] scale-105"
                      : "bg-[#0a0a0a] border-white/20 hover:border-[#00ffcc]/60 text-white/85 hover:text-[#00ffcc]"
                  }`}
                >
                  <Rocket className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase tracking-widest">
                    Deliver • Production Signal →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
