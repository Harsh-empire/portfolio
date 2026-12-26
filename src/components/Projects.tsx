"use client";
import { useState } from "react";
import TiltCard from "@/components/TiltCard";
import { FadeUp, StaggeredHeading } from "@/components/FadeUp";
import { HologramModal, ModalData } from "@/components/HologramModal";
import LiquidImage from "@/components/LiquidImage";

const projects = [
  {
    title: "aegis: adversarial builder/hacker ide",
    company: "flagship • python / fastapi / ollama",
    description:
      "local-first web ide where an llm generates flask apps, a rule-based fuzzer probes them, and a verified patch gate accepts fixes only if exploits stop reproducing and valid routes still pass.",
    tech: ["python", "fastapi", "ollama", "pytest", "github actions"],
    language: "python",
    image: "/projects/cyber_security.png",
    githubUrl: "https://github.com/Harsh-empire/AI-Autonomous-Software-Agent",
    keyFeatures: [
      "Verified Patch Gate with automatic rollback on failed fixes",
      "100+ automated pytest tests running on Linux & Windows CI",
      "Hardened IDE against path-traversal, cross-site WebSocket & unsafe installs"
    ],
    accomplishments: [
      { metric: "100+", label: "automated tests" },
      { metric: "Zero", label: "unverified patches" },
      { metric: "Local", label: "ollama llm runtime" },
      { metric: "CI/CD", label: "linux & windows" }
    ]
  },
  {
    title: "it support ticket triage",
    company: "ml benchmarking • 53k tickets",
    description:
      "benchmarked six nlp architectures across 53k synthetic english/german support tickets routed into 52 enterprise queues using hybrid distilbert + sentence-bert.",
    tech: ["python", "distilbert", "sentence-bert", "xgboost", "scikit-learn"],
    language: "python",
    image: "/projects/genai_analytics.png",
    githubUrl: "https://github.com/Harsh-empire/IT_Ticket_Triage",
    keyFeatures: [
      "Evaluated TF-IDF + LR/XGBoost, Sentence-BERT, DistilBERT, BERT & Hybrid",
      "Full evaluation suite: accuracy, weighted F1, top-3 accuracy, latency",
      "Routed bilingual English/German tickets across 52 queues"
    ],
    accomplishments: [
      { metric: "74.2%", label: "hybrid accuracy" },
      { metric: "93.6%", label: "top-3 accuracy" },
      { metric: "53K", label: "tickets benchmarked" },
      { metric: "+18.9%", label: "over best baseline" }
    ]
  },
  {
    title: "chargeguard ai",
    company: "razorpayai builder challenge",
    description:
      "chargeback-dispute assistant that queries transaction, shipping, and login evidence via sql and drafts bank-ready dispute letters with a local llm and analyst approval gate.",
    tech: ["python", "fastapi", "streamlit", "sqlite", "ollama"],
    language: "python",
    image: "/projects/cyber_security.png",
    githubUrl: "https://github.com/Harsh-empire/ChargeGuard-AI",
    keyFeatures: [
      "Constrained local LLM to format strictly SQL-retrieved evidence",
      "Deterministic template fallback & mandatory human analyst approval",
      "Eliminates hallucinated facts in bank-ready dispute letters"
    ],
    accomplishments: [
      { metric: "SQL", label: "grounded evidence" },
      { metric: "0", label: "invented facts" },
      { metric: "Local", label: "ollama + fallback" },
      { metric: "FastAPI", label: "dispute backend" }
    ]
  },
  {
    title: "dermabot-ai (dermalab)",
    company: "mobile ai • flutter & tflite",
    description:
      "android skincare wellness app featuring on-device tflite analysis (mobilenetv3small), ml kit face detection, barcode product matching, and an openai-powered assistant with offline fallback.",
    tech: ["flutter", "dart", "tflite", "ml kit", "openai api"],
    language: "dart",
    image: "/projects/genai_analytics.png",
    githubUrl: "https://github.com/Harsh-empire/DermaBot-AI",
    keyFeatures: [
      "On-device MobileNetV3Small inference + ML Kit face detection",
      "Salted PBKDF2 auth & keys stored in flutter_secure_storage",
      "9 unit/widget tests automated via GitHub Actions CI"
    ],
    accomplishments: [
      { metric: "On-Device", label: "tflite inference" },
      { metric: "PBKDF2", label: "salted security" },
      { metric: "Offline", label: "fallback assistant" },
      { metric: "9 Tests", label: "github actions ci" }
    ]
  },
  {
    title: "jpmc forage midas",
    company: "jpmorgan chase simulation",
    description:
      "financial transaction processing service integrating spring boot rest controllers, apache kafka event streams, and relational h2 ledger persistence.",
    tech: ["java", "spring boot", "apache kafka", "rest apis", "h2"],
    language: "java",
    image: "/projects/software_engineering.png",
    githubUrl: "https://github.com/Harsh-empire/forage-midas",
    keyFeatures: [
      "Kafka topic consumers processing live transaction payloads",
      "Spring Boot REST endpoints & H2 relational balance persistence",
      "Concurrent ledger integrity & incentive API integration"
    ],
    accomplishments: [
      { metric: "Kafka", label: "event streaming" },
      { metric: "Spring", label: "rest microservices" },
      { metric: "H2", label: "sql persistence" },
      { metric: "JPMC", label: "forage certified" }
    ]
  },
  {
    title: "bloop — co-op fitness pwa",
    company: "full-stack • react 19 & supabase",
    description:
      "co-op fitness pwa built with react 19, tailwind css, framer motion, and supabase featuring anonymous auth, row-level security (rls), realtime multi-device sync, and schema-level privacy.",
    tech: ["react 19", "tailwind css", "framer motion", "supabase", "pwa"],
    language: "typescript",
    image: "/projects/software_engineering.png",
    githubUrl: "https://github.com/Harsh-empire/Bloop",
    liveUrl: "https://bloop-eight-self.vercel.app",
    keyFeatures: [
      "Anonymous Auth with strict Supabase Row-Level Security (RLS)",
      "Realtime multi-device sync & schema-level privacy isolation",
      "Fluid Framer Motion micro-interactions in an installable PWA"
    ],
    accomplishments: [
      { metric: "RLS", label: "schema privacy" },
      { metric: "Live", label: "realtime sync" },
      { metric: "React 19", label: "modern pwa" },
      { metric: "Vercel", label: "deployed app" }
    ]
  },
  {
    title: "temporal-aware rag",
    company: "newsroom knowledge intelligence",
    description:
      "time-aware retrieval-augmented generation engine for evolving news streams using exponential time-decay scoring and dynamic document deprecation (deprecated / superseded_by).",
    tech: ["python", "rag", "time-decay scoring", "knowledge graph", "llm"],
    language: "python",
    image: "/projects/genai_analytics.png",
    liveUrl: "https://temporal-aware-rag.vercel.app",
    keyFeatures: [
      "Exponential time-decay ranking for fresh breaking-news retrieval",
      "Dynamic deprecation lifecycle (DEPRECATED / superseded_by links)",
      "Prevents stale or contradicted facts in newsroom RAG answers"
    ],
    accomplishments: [
      { metric: "Decay", label: "temporal ranking" },
      { metric: "Zero", label: "stale citations" },
      { metric: "RAG", label: "newsroom intel" },
      { metric: "Vercel", label: "live demo" }
    ]
  },
  {
    title: "tokentrim",
    company: "github • typescript open source",
    description:
      "token optimization and context compression utility built in typescript to reduce llm prompt overhead and keep agentic context windows lean.",
    tech: ["typescript", "llm tooling", "token optimization", "node.js"],
    language: "typescript",
    image: "/projects/software_engineering.png",
    githubUrl: "https://github.com/Harsh-empire/tokentrim",
    liveUrl: "https://tokentrim-ten.vercel.app",
    keyFeatures: [
      "Smart token pruning and prompt compression heuristics",
      "TypeScript-first API for LLM pipelines and CLI workflows",
      "Reduces inference latency and context token spend"
    ],
    accomplishments: [
      { metric: "TS", label: "strict typed" },
      { metric: "LLM", label: "context trimmer" },
      { metric: "Fast", label: "low-overhead pass" },
      { metric: "Live", label: "web app & oss" }
    ]
  }
];

export default function ProjectsSection() {
  const [modalData, setModalData] = useState<ModalData | null>(null);

  return (
    <>
      <section id="work" className="relative w-full bg-black/85 backdrop-blur-sm py-32 px-6 md:px-10 font-readex border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <StaggeredHeading
            text="project matrix."
            className="text-white font-medium lowercase mb-20"
            style={{
              fontSize: "clamp(36px, 6vw, 80px)",
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((project, i) => (
              <FadeUp key={i} delay={0.1 + i * 0.08} y={40}>
                <button
                  onClick={() => setModalData(project)}
                  data-cursor="view"
                  className="block w-full text-left outline-none"
                >
                  <TiltCard className="w-full h-full">
                    <div className="bg-black/85 backdrop-blur-sm border border-white/5 rounded-3xl p-6 lg:p-8 hover:border-white/20 transition-colors h-full flex flex-col group">
                      <div className="w-full h-48 md:h-64 bg-[#050505] rounded-2xl mb-8 overflow-hidden relative border border-white/5 group-hover:border-[#00ffcc]/30 transition-colors">
                        <LiquidImage imageUrl={project.image} />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between mb-4">
                            <h3 className="text-white text-xl lg:text-2xl font-medium tracking-tight lowercase">
                              {project.title}
                            </h3>
                            <span className="text-[#00ffcc]/60 group-hover:text-[#00ffcc] transition-colors whitespace-nowrap ml-4 text-xs font-mono tracking-widest mt-1">
                              [ RUN ]
                            </span>
                          </div>
                          <p className="text-white/60 text-sm leading-relaxed lowercase mb-8">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <div
                              key={tech}
                              className="px-3 py-1.5 rounded-full bg-black border border-white/5 text-white/70 text-[10px] tracking-widest uppercase font-readex"
                            >
                              {tech}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </button>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <HologramModal
        isOpen={!!modalData}
        onClose={() => setModalData(null)}
        data={modalData}
      />
    </>
  );
}
