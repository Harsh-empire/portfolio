"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiPython,
  SiCplusplus,
  SiTypescript,
  SiTensorflow,
  SiKeras,
  SiScikitlearn,
  SiApachekafka,
  SiSpringboot,
  SiFlask,
  SiReact,
  SiDocker,
  SiMysql,
  SiMongodb,
  SiGit,
  SiOpenai,
} from "react-icons/si";
import { FaJava, FaAws, FaDatabase } from "react-icons/fa";
import { Cloud } from "lucide-react";

type CategoryId = "ai" | "languages" | "backend" | "cloud" | "data";

interface TechNode {
  id: string;
  name: string;
  category: CategoryId;
  ring: 1 | 2 | 3; // 1 = inner, 2 = middle, 3 = outer
  angleDeg: number; // 180 (left) to 0 (right)
  icon: React.ReactNode;
  detail: string;
}

const CATEGORIES: { id: CategoryId; label: string; angleDeg: number; summary: string }[] = [
  { id: "data", label: "Data", angleDeg: 146, summary: "SQLite, SQLAlchemy, MySQL & high-throughput data modeling" },
  { id: "ai", label: "AI & ML", angleDeg: 120, summary: "Transformers, Sentence-BERT, XGBoost, TFLite, ML Kit & Ollama LLMs" },
  { id: "languages", label: "Code", angleDeg: 90, summary: "Python, Java, Dart, TypeScript & SQL core engineering" },
  { id: "backend", label: "Backend", angleDeg: 60, summary: "FastAPI, Flask, Spring Boot, Flutter & Apache Kafka streams" },
  { id: "cloud", label: "Cloud", angleDeg: 34, summary: "Oracle Cloud (OCI), Docker, GitHub Actions CI & pytest" },
];

const TECH_NODES: TechNode[] = [
  // Ring 1 (Innermost)
  { id: "mysql", name: "MySQL", category: "data", ring: 1, angleDeg: 162, icon: <SiMysql />, detail: "Relational schemas & query optimization" },
  { id: "tf", name: "TensorFlow", category: "ai", ring: 1, angleDeg: 132, icon: <SiTensorflow />, detail: "Deep neural network training & inference" },
  { id: "python", name: "Python", category: "languages", ring: 1, angleDeg: 102, icon: <SiPython />, detail: "Primary language for AI agents & ML" },
  { id: "java", name: "Java", category: "languages", ring: 1, angleDeg: 78, icon: <FaJava />, detail: "Enterprise OOP, sockets & Spring backends" },
  { id: "kafka", name: "Apache Kafka", category: "backend", ring: 1, angleDeg: 48, icon: <SiApachekafka />, detail: "Real-time event streaming (JPMC Midas)" },
  { id: "docker", name: "Docker", category: "cloud", ring: 1, angleDeg: 18, icon: <SiDocker />, detail: "Containerized reproducible deployments" },

  // Ring 2 (Middle)
  { id: "mongo", name: "MongoDB", category: "data", ring: 2, angleDeg: 168, icon: <SiMongodb />, detail: "NoSQL document stores for telemetry" },
  { id: "h2", name: "H2 / SQL", category: "data", ring: 2, angleDeg: 148, icon: <FaDatabase />, detail: "In-memory relational testing & JPA" },
  { id: "keras", name: "Keras", category: "ai", ring: 2, angleDeg: 128, icon: <SiKeras />, detail: "Rapid neural architecture prototyping" },
  { id: "genai", name: "GenAI / LLMs", category: "ai", ring: 2, angleDeg: 108, icon: <SiOpenai />, detail: "Autonomous software agents & RAG" },
  { id: "ts", name: "TypeScript", category: "languages", ring: 2, angleDeg: 88, icon: <SiTypescript />, detail: "Type-safe Next.js & full-stack apps" },
  { id: "spring", name: "Spring Boot", category: "backend", ring: 2, angleDeg: 66, icon: <SiSpringboot />, detail: "Production REST API controllers" },
  { id: "flask", name: "Flask", category: "backend", ring: 2, angleDeg: 44, icon: <SiFlask />, detail: "Lightweight ML model serving endpoints" },
  { id: "oci", name: "Oracle OCI", category: "cloud", ring: 2, angleDeg: 24, icon: <Cloud className="w-4 h-4" />, detail: "OCI 2025 AI Foundations Certified" },
  { id: "aws", name: "AWS", category: "cloud", ring: 2, angleDeg: 10, icon: <FaAws />, detail: "Cloud compute & serverless workflows" },

  // Ring 3 (Outer)
  { id: "sklearn", name: "scikit-learn", category: "ai", ring: 3, angleDeg: 142, icon: <SiScikitlearn />, detail: "Predictive risk & classification models" },
  { id: "cpp", name: "C / C++", category: "languages", ring: 3, angleDeg: 112, icon: <SiCplusplus />, detail: "DSA, memory management & systems code" },
  { id: "react", name: "React / Next.js", category: "backend", ring: 3, angleDeg: 72, icon: <SiReact />, detail: "Interactive 3D & WebGL interfaces" },
  { id: "git", name: "Git / GitHub", category: "cloud", ring: 3, angleDeg: 35, icon: <SiGit />, detail: "20+ active repositories @Harsh-empire" },
];

function polarToPercent(angleDeg: number, radiusPct: number) {
  const rad = (angleDeg * Math.PI) / 180;
  // Center is at bottom-center (50%, 92%)
  const x = 50 + Math.cos(rad) * radiusPct;
  const y = 92 - Math.sin(rad) * (radiusPct * 1.45);
  return { x, y };
}

export default function RadialTechOrbit() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>("ai");
  const [hoveredNode, setHoveredNode] = useState<TechNode | null>(null);
  const [orbitTime, setOrbitTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle active category every 2 seconds when not hovered
  useEffect(() => {
    if (isPaused) return;
    const catTimer = setInterval(() => {
      setActiveCategory((prev) => {
        const idx = CATEGORIES.findIndex((c) => c.id === prev);
        return CATEGORIES[(idx + 1) % CATEGORIES.length].id;
      });
    }, 2000);
    return () => clearInterval(catTimer);
  }, [isPaused]);

  // Smooth continuous orbital glide along the semi-circular arcs (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    let rafId: number;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setOrbitTime((prev) => prev + dt);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  const ringRadii: Record<1 | 2 | 3, number> = {
    1: 27,
    2: 36,
    3: 45,
  };

  const currentCat = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-black/90 border-t border-white/5 py-28 px-4 md:px-10 font-readex overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[#00ffcc] text-xs font-mono uppercase tracking-widest block mb-3">
              // unified engineering ecosystem
            </span>
            <h2 className="text-white font-medium lowercase text-4xl md:text-6xl tracking-tighter">
              radial tech orbit.
            </h2>
          </div>
          <p className="text-white/50 text-sm max-w-md lowercase leading-relaxed">
            hover over any discipline or node to inspect the core languages, frameworks, and cloud infrastructure powering my builds.
          </p>
        </div>

        {/* Semi-Circle Orbit Stage */}
        <div className="relative w-full h-[360px] sm:h-[460px] md:h-[520px] rounded-3xl border border-white/10 bg-[#050505] overflow-hidden select-none">
          {/* Concentric Semi-Circular Arcs */}
          <svg
            viewBox="0 0 1000 560"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="xMidYMax meet"
          >
            {[170, 270, 360, 450].map((r, idx) => (
              <path
                key={r}
                d={`M ${500 - r} 515 A ${r} ${r} 0 0 1 ${500 + r} 515`}
                fill="none"
                stroke={idx === 0 ? "rgba(0,255,204,0.22)" : "rgba(255,255,255,0.07)"}
                strokeWidth="1.5"
                strokeDasharray={idx === 0 ? "6 6" : undefined}
              />
            ))}
          </svg>

          {/* Subtle Center Glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[360px] h-[180px] bg-[#00ffcc]/10 blur-[90px] rounded-full pointer-events-none" />

          {/* Category Labels along Inner Arc */}
          {CATEGORIES.map((cat) => {
            const pos = polarToPercent(cat.angleDeg, 18.5);
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onMouseEnter={() => {
                  setActiveCategory(cat.id);
                  setHoveredNode(null);
                }}
                onClick={() => setActiveCategory(cat.id)}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "text-[#ff6b35] bg-[#ff6b35]/10 border border-[#ff6b35]/40 scale-110 shadow-[0_0_20px_rgba(255,107,53,0.25)]"
                    : "text-white/60 hover:text-white bg-black/50 border border-transparent"
                }`}
              >
                {cat.label}
              </button>
            );
          })}

          {/* Orbiting Tech Nodes */}
          {TECH_NODES.map((node, idx) => {
            // Smooth oscillating glide along each concentric arc (each ring moves at a gentle different phase)
            const speed = node.ring === 1 ? 0.55 : node.ring === 2 ? -0.42 : 0.32;
            const swayDeg = Math.sin(orbitTime * speed + idx * 0.25) * 6.5;
            const liveAngle = Math.min(170, Math.max(10, node.angleDeg + swayDeg));
            const pos = polarToPercent(liveAngle, ringRadii[node.ring]);
            const isHighlighted =
              hoveredNode?.id === node.id ||
              (!hoveredNode && activeCategory === node.category);

            return (
              <motion.button
                key={node.id}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.03, duration: 0.4 }}
                onMouseEnter={() => {
                  setHoveredNode(node);
                  setActiveCategory(node.category);
                }}
                onMouseLeave={() => setHoveredNode(null)}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-base sm:text-lg transition-all duration-300 cursor-pointer ${
                  isHighlighted
                    ? "bg-[#141414] border-2 border-[#ff6b35] text-[#00ffcc] scale-115 shadow-[0_0_24px_rgba(255,107,53,0.4)] z-30"
                    : "bg-[#0d0d0d]/90 border border-white/10 text-white/45 hover:text-white hover:border-white/30"
                }`}
                aria-label={node.name}
              >
                {node.icon}
              </motion.button>
            );
          })}

          {/* Floating Tooltip / Center Readout */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 w-[85%] max-w-xs pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={hoveredNode ? hoveredNode.id : activeCategory || "default"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="bg-black/85 backdrop-blur-xl border border-white/15 rounded-2xl px-5 py-3.5 text-center shadow-2xl"
              >
                {hoveredNode ? (
                  <>
                    <div className="flex items-center justify-center gap-2 text-[#00ffcc] text-xs font-mono uppercase tracking-widest mb-1">
                      <span>{hoveredNode.name}</span>
                    </div>
                    <p className="text-white/75 text-xs lowercase">{hoveredNode.detail}</p>
                  </>
                ) : (
                  <>
                    <div className="text-[#ff6b35] text-xs font-mono uppercase tracking-widest mb-1">
                      {currentCat?.label || "Tech Stack"}
                    </div>
                    <p className="text-white/75 text-xs lowercase">
                      {currentCat?.summary}
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
