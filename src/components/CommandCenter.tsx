"use client";
import { useState } from "react";
import { FadeUp, StaggeredHeading } from "@/components/FadeUp";
import { FiArrowRight } from "react-icons/fi";
import { HologramModal, ModalData } from "@/components/HologramModal";
import { CertificationsVault, VaultCategory } from "@/components/CertificationsVault";
import { Magnetic } from "@/components/Magnetic";

const certifications = [
  {
    title: "oracle cloud infrastructure 2025 certified ai foundations associate",
    company: "oracle",
    status: "active",
    description:
      "certified in foundational ai concepts, machine learning algorithms, and neural network architectures using oracle cloud infrastructure (oci).",
    keyFeatures: [
      "Mastered Machine Learning & Deep Learning concepts",
      "Architected Generative AI solutions on OCI",
      "Passed rigorous technical certification exam",
    ],
    accomplishments: [
      { metric: "OCI", label: "certified associate" },
      { metric: "AI/ML", label: "foundations" },
      { metric: "GenAI", label: "cloud workflows" },
      { metric: "100%", label: "verified" },
    ],
  },
  {
    title: "gen ai engineering mastermind",
    company: "outskill",
    status: "active",
    description:
      "intensive masterclass in building generative ai pipelines, optimizing large language models (llms), and architecting retrieval-augmented generation (rag) systems.",
    keyFeatures: [
      "Built production-ready RAG architectures",
      "Optimized LLM prompts and vector databases",
      "Deployed scalable AI microservices",
    ],
    accomplishments: [
      { metric: "LLMs", label: "engineering" },
      { metric: "RAG", label: "pipeline built" },
      { metric: "Vector", label: "search" },
      { metric: "100%", label: "verified" },
    ],
  },
  {
    title: "generative ai unleashing",
    company: "infosys springboard",
    status: "completed",
    description:
      "completed infosys springboard certification covering generative ai foundations, prompt engineering, and enterprise ai workflows.",
    keyFeatures: [
      "Studied Generative AI model architectures and transformers",
      "Applied structured prompting and responsible AI practices",
      "Completed Infosys Springboard technical assessment",
    ],
    accomplishments: [
      { metric: "GenAI", label: "certified" },
      { metric: "Infosys", label: "springboard" },
      { metric: "Prompt", label: "engineering" },
      { metric: "100%", label: "verified" },
    ],
  },
  {
    title: "java developer 6-week internship",
    company: "elitetech intern",
    status: "completed",
    description:
      "completed a 6-week remote java developer internship building a multi-client socket chat application and an apache mahout product recommender.",
    keyFeatures: [
      "Built real-time multi-client chat using Java Sockets & multithreading",
      "Implemented user-based product recommender with Apache Mahout",
      "Applied Pearson similarity for personalized recommendations",
    ],
    accomplishments: [
      { metric: "6 Weeks", label: "internship" },
      { metric: "Java", label: "sockets & threads" },
      { metric: "Mahout", label: "recommender" },
      { metric: "100%", label: "verified" },
    ],
  },
  {
    title: "technopia–2026: code and solve challenge",
    company: "presidency university",
    status: "completed",
    description:
      "competed in presidency university's technopia–2026 algorithmic coding and problem-solving challenge.",
    keyFeatures: [
      "Solved timed algorithmic & data structure challenges",
      "Demonstrated competitive problem-solving under constraints",
      "Awarded certificate of participation/achievement at Presidency University",
    ],
    accomplishments: [
      { metric: "2026", label: "technopia" },
      { metric: "DSA", label: "problem solving" },
      { metric: "Code", label: "challenge" },
      { metric: "100%", label: "verified" },
    ],
  },
  {
    title: "certified ai product & content creation specialist",
    company: "be10x",
    status: "completed",
    description:
      "certified in leveraging modern ai tools for rapid product prototyping, workflow automation, and technical content creation.",
    keyFeatures: [
      "Built automated AI productivity & product workflows",
      "Applied AI tooling to accelerate product iteration",
      "Completed be10x specialist certification track",
    ],
    accomplishments: [
      { metric: "be10x", label: "certified" },
      { metric: "AI", label: "product workflows" },
      { metric: "Auto", label: "automation" },
      { metric: "100%", label: "verified" },
    ],
  },
  {
    title: "ai tools & claude workshop",
    company: "be10x",
    status: "completed",
    description:
      "hands-on workshop focused on claude workflows, structured prompting, and applied ai tooling for engineering productivity.",
    keyFeatures: [
      "Practiced Claude-assisted engineering and analysis workflows",
      "Designed reusable prompt templates and automation pipelines",
      "Completed live workshop deliverables",
    ],
    accomplishments: [
      { metric: "Claude", label: "ai tooling" },
      { metric: "be10x", label: "workshop" },
      { metric: "Prompt", label: "workflows" },
      { metric: "100%", label: "verified" },
    ],
  },
  {
    title: "getting started with nodejs",
    company: "simplilearn",
    status: "completed",
    description:
      "comprehensive course covering server-side javascript, express.js framework, and restful api development.",
    keyFeatures: [
      "Built high-performance Node.js backend servers",
      "Implemented RESTful APIs and middleware logic",
      "Integrated persistent storage with backend services",
    ],
    accomplishments: [
      { metric: "Node.js", label: "runtime" },
      { metric: "Backend", label: "development" },
      { metric: "API", label: "integration" },
      { metric: "100%", label: "verified" },
    ],
  },
  {
    title: "e-learning 2026 | resilience",
    company: "nestlé",
    status: "completed",
    description:
      "professional development training focusing on workplace resilience, adaptive leadership, and maintaining high performance under pressure.",
    keyFeatures: [
      "Developed structured resilience & adaptability practices",
      "Learned collaborative leadership principles",
      "Completed Nestlé 2026 E-learning program",
    ],
    accomplishments: [
      { metric: "2026", label: "program" },
      { metric: "Leadership", label: "training" },
      { metric: "Nestlé", label: "certified" },
      { metric: "100%", label: "verified" },
    ],
  },
];

const simulations = [
  {
    title: "jpmorgan chase & co.: software engineering job simulation",
    company: "jpmorgan chase & co.",
    description:
      "completed forage software engineering simulation integrating spring boot, apache kafka message streaming, rest apis, and h2 database persistence.",
    keyFeatures: [
      "Integrated Apache Kafka consumers for financial transaction streams",
      "Built REST API controllers with H2 relational balance persistence",
      "Completed JPMC Midas repository engineering tasks",
    ],
    accomplishments: [
      { metric: "Kafka", label: "event streaming" },
      { metric: "Spring", label: "rest apis" },
      { metric: "H2", label: "sql ledger" },
      { metric: "Completed", label: "simulation" },
    ],
  },
  {
    title: "walmart global tech: advanced software engineering job simulation",
    company: "walmart global tech",
    description:
      "advanced data structures, software architecture, relational database design, and data munging for high-scale enterprise systems.",
    keyFeatures: [
      "Architected a data munging pipeline to clean and normalize transaction streams",
      "Designed a scalable relational database schema for real-time analytics",
      "Applied advanced data structures for enterprise throughput",
    ],
    accomplishments: [
      { metric: "Data", label: "munging" },
      { metric: "SQL", label: "architecture" },
      { metric: "Enterprise", label: "scale" },
      { metric: "Completed", label: "simulation" },
    ],
  },
  {
    title: "deloitte: cyber job simulation",
    company: "deloitte",
    description:
      "executed practical tasks in cyber security, analyzing network telemetry, identifying vulnerabilities, and formulating incident response.",
    keyFeatures: [
      "Conducted vulnerability analysis across simulated enterprise networks",
      "Drafted incident response recommendations for detected threats",
      "Applied security-first enterprise protocols",
    ],
    accomplishments: [
      { metric: "Network", label: "security" },
      { metric: "Incident", label: "response" },
      { metric: "Security", label: "audit" },
      { metric: "Completed", label: "simulation" },
    ],
  },
  {
    title: "deloitte: technology job simulation",
    company: "deloitte",
    description:
      "practical tasks in software development, telemetry unification, and backend service integration.",
    keyFeatures: [
      "Unified multi-format telemetry schemas for client dashboards",
      "Implemented clean backend API integration workflows",
      "Followed Deloitte enterprise delivery standards",
    ],
    accomplishments: [
      { metric: "Telemetry", label: "unification" },
      { metric: "API", label: "integration" },
      { metric: "Deloitte", label: "certified" },
      { metric: "Completed", label: "simulation" },
    ],
  },
  {
    title: "deloitte: data analytics job simulation",
    company: "deloitte (forage)",
    description:
      "analyzed enterprise datasets, built executive dashboards, and surfaced actionable business insights using forensic data analytics.",
    keyFeatures: [
      "Analyzed large operational datasets for anomaly & trend detection",
      "Built structured analytical summaries for stakeholder decisions",
      "Applied Deloitte data modeling best practices",
    ],
    accomplishments: [
      { metric: "Data", label: "analytics" },
      { metric: "BI", label: "dashboards" },
      { metric: "Forage", label: "verified" },
      { metric: "Completed", label: "simulation" },
    ],
  },
  {
    title: "tata: cybersecurity analyst job simulation",
    company: "tata (forage)",
    description:
      "completed identity and access management (iam) fundamentals, iam strategy assessment, and custom iam platform integration tasks.",
    keyFeatures: [
      "Assessed enterprise Identity & Access Management (IAM) posture",
      "Designed custom IAM integration & least-privilege workflows",
      "Aligned access controls with zero-trust principles",
    ],
    accomplishments: [
      { metric: "IAM", label: "strategy" },
      { metric: "Zero-Trust", label: "access control" },
      { metric: "TATA", label: "forage" },
      { metric: "Completed", label: "simulation" },
    ],
  },
  {
    title: "tata: genai powered data analytics job simulation",
    company: "tata (forage)",
    description:
      "performed risk profiling and delinquency prediction using ai-driven predictive modeling and generative ai storytelling reports.",
    keyFeatures: [
      "Performed exploratory data analysis and risk profiling",
      "Built predictive delinquency modeling for collection strategies",
      "Synthesized findings into executive GenAI-assisted reports",
    ],
    accomplishments: [
      { metric: "GenAI", label: "analytics" },
      { metric: "Risk", label: "modeling" },
      { metric: "TATA", label: "forage" },
      { metric: "Completed", label: "simulation" },
    ],
  },
  {
    title: "goldman sachs: operations job simulation",
    company: "goldman sachs",
    description:
      "completed operations job simulation focused on high net worth transaction facilitation, trade settlement workflows, and operational risk controls.",
    keyFeatures: [
      "Facilitated high net worth client transaction & settlement workflows",
      "Verified trade accuracy, compliance checks, and exception handling",
      "Applied institutional operations standards under tight SLAs",
    ],
    accomplishments: [
      { metric: "HNW", label: "transactions" },
      { metric: "Ops", label: "settlement" },
      { metric: "Risk", label: "controls" },
      { metric: "Completed", label: "simulation" },
    ],
  },
];

export default function CommandCenter() {
  const [modalData, setModalData] = useState<ModalData | null>(null);
  const [vaultCategory, setVaultCategory] = useState<VaultCategory | null>(null);

  return (
    <>
      <section className="relative w-full bg-black/85 backdrop-blur-sm py-32 px-6 md:px-10 font-readex border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <StaggeredHeading
            text="command center."
            className="text-white font-medium lowercase mb-20"
            style={{
              fontSize: "clamp(36px, 6vw, 80px)",
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Certifications Block */}
            <FadeUp delay={0.2} y={30}>
              <div className="bg-neutral-900 rounded-3xl p-8 border border-white/5 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-2 h-2 rounded-full bg-white/40" />
                  <h3 className="text-white font-medium lowercase tracking-tight">
                    certifications ({certifications.length})
                  </h3>
                </div>

                <div className="flex flex-col flex-1">
                  {certifications.map((cert, i) => (
                    <Magnetic key={i} className="w-full relative z-10">
                      <button
                        onClick={() => setModalData(cert)}
                        data-cursor="explore"
                        className="group flex items-center justify-between py-5 border-t border-white/5 first:border-transparent cursor-pointer outline-none text-left w-full"
                      >
                        <span className="text-white/80 text-sm tracking-tight lowercase group-hover:text-[#00ffcc] transition-colors pr-4">
                          {cert.title}
                        </span>
                        <span className="text-white/40 text-[10px] tracking-widest uppercase group-hover:text-[#00ffcc]/60 transition-colors shrink-0">
                          [ VERIFY ]
                        </span>
                      </button>
                    </Magnetic>
                  ))}
                </div>

                <button
                  onClick={() => setVaultCategory("certifications")}
                  className="mt-8 px-6 py-3 border border-[#00ffcc]/30 text-[#00ffcc] text-xs uppercase tracking-widest hover:bg-[#00ffcc]/10 transition-colors rounded-full w-fit flex mx-auto hover:scale-105 cursor-pointer"
                >
                  Open Certifications Vault
                </button>
              </div>
            </FadeUp>

            {/* Simulations Block */}
            <FadeUp delay={0.4} y={30}>
              <div className="bg-neutral-900 rounded-3xl p-8 border border-white/5 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <h3 className="text-white font-medium lowercase tracking-tight">
                    simulations ({simulations.length})
                  </h3>
                </div>

                <div className="flex flex-col flex-1">
                  {simulations.map((sim, i) => (
                    <Magnetic key={i} className="w-full relative z-10">
                      <button
                        onClick={() => setModalData(sim)}
                        className="group flex items-center justify-between py-5 border-t border-white/5 first:border-transparent cursor-pointer outline-none text-left w-full"
                        data-cursor="explore"
                      >
                        <div className="flex items-center gap-4 pr-4">
                          <div className="w-2 h-2 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#00ffcc] group-hover:scale-[1.4] shrink-0" />
                          <span className="text-white/80 text-sm tracking-tight lowercase group-hover:text-white transition-colors">
                            {sim.title}
                          </span>
                        </div>
                        <FiArrowRight className="w-4 h-4 text-white/20 group-hover:text-[#00ffcc] transition-colors shrink-0" />
                      </button>
                    </Magnetic>
                  ))}
                </div>

                <button
                  onClick={() => setVaultCategory("simulations")}
                  className="mt-8 px-6 py-3 border border-[#00ffcc]/30 text-[#00ffcc] text-xs uppercase tracking-widest hover:bg-[#00ffcc]/10 transition-colors rounded-full w-fit flex mx-auto hover:scale-105 cursor-pointer"
                >
                  Open Simulations Vault
                </button>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <HologramModal
        isOpen={!!modalData}
        onClose={() => setModalData(null)}
        data={modalData}
      />

      <CertificationsVault
        isOpen={vaultCategory !== null}
        onClose={() => setVaultCategory(null)}
        category={vaultCategory ?? "certifications"}
      />
    </>
  );
}
