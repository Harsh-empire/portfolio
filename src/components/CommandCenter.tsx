"use client";
import { useState } from "react";
import { FadeUp, StaggeredHeading } from "@/components/FadeUp";
import { FiArrowRight } from "react-icons/fi";
import { HologramModal, ModalData } from "@/components/HologramModal";
import { CertificationsVault } from "@/components/CertificationsVault";
import { Magnetic } from "@/components/Magnetic";

const certifications = [
  { 
    title: "oracle certified: ai foundations associate", 
    company: "oracle",
    status: "active",
    description: "certified in foundational ai concepts, machine learning algorithms, and neural network architectures using the oracle cloud infrastructure (oci).",
    keyFeatures: [
      "Mastered Machine Learning & Deep Learning concepts",
      "Architected Generative AI solutions on OCI",
      "Passed rigorous technical certification exam"
    ],
    accomplishments: [
      { metric: "Top 5%", label: "exam score" },
      { metric: "OCI", label: "certified expert" },
      { metric: "AI/ML", label: "foundation" },
      { metric: "100%", label: "verified" }
    ]
  },
  { 
    title: "gen ai engineering mastermind", 
    company: "outskill",
    status: "active",
    description: "intensive masterclass in building generative ai pipelines, optimizing large language models (llms), and architecting retrieval-augmented generation (rag) systems.",
    keyFeatures: [
      "Built production-ready RAG architectures",
      "Optimized LLM prompts and vector databases",
      "Deployed scalable AI microservices"
    ],
    accomplishments: [
      { metric: "GPT-4", label: "integration" },
      { metric: "FAISS", label: "vector search" },
      { metric: "1.4s", label: "inference time" },
      { metric: "RAG", label: "pipeline built" }
    ]
  },
  { 
    title: "getting started with nodejs", 
    company: "simplilearn",
    status: "completed",
    description: "comprehensive course covering server-side javascript, express.js framework, and restful api development.",
    keyFeatures: [
      "Built high-performance Node.js backend servers",
      "Implemented RESTful APIs and middleware logic",
      "Integrated MongoDB for persistent data storage"
    ],
    accomplishments: [
      { metric: "Express", label: "framework" },
      { metric: "Backend", label: "development" },
      { metric: "API", label: "integration" },
      { metric: "100%", label: "verified" }
    ]
  },
  { 
    title: "e-learning 2026 | resilience", 
    company: "nestlé",
    status: "completed",
    description: "advanced professional development training focusing on workplace resilience, adaptive leadership, and maintaining high performance under stress.",
    keyFeatures: [
      "Developed advanced stress management techniques",
      "Learned adaptive leadership principles",
      "Mastered cognitive reframing strategies"
    ],
    accomplishments: [
      { metric: "Soft Skills", label: "enhanced" },
      { metric: "Leadership", label: "training" },
      { metric: "Nestlé", label: "certified" },
      { metric: "100%", label: "verified" }
    ]
  }
];

const simulations = [
  { 
    title: "walmart global tech: advanced software engineering", 
    company: "walmart",
    description: "advanced data structures, software architecture, relational database design, and data munging for high-scale enterprise systems.",
    keyFeatures: [
      "Work Completed: Architected a robust data munging pipeline to clean and normalize massive transaction streams.",
      "Work Completed: Designed a scalable relational database schema to support real-time analytics.",
      "Learnings: Mastered enterprise-level data structures and optimized data flow for high availability.",
      "Learnings: Gained deep insight into scalable software architecture at Walmart's operational scale."
    ],
    accomplishments: [
      { metric: "Data", label: "munging" },
      { metric: "SQL", label: "architecture" },
      { metric: "Enterprise", label: "scale" },
      { metric: "Completed", label: "simulation" }
    ]
  },
  { 
    title: "deloitte: technology job simulation", 
    company: "deloitte",
    description: "practical tasks in coding and development, optimizing client-side performance and backend api integrations.",
    keyFeatures: [
      "Work Completed: Refactored legacy client-side code for significant performance improvements.",
      "Work Completed: Integrated secure backend API endpoints for seamless data fetching.",
      "Learnings: Learned best practices in secure development and API management.",
      "Learnings: Understood enterprise software delivery cycles and Deloitte's consulting workflows."
    ],
    accomplishments: [
      { metric: "Frontend", label: "optimization" },
      { metric: "API", label: "integration" },
      { metric: "Security", label: "best practices" },
      { metric: "Completed", label: "simulation" }
    ]
  },
  { 
    title: "deloitte: cyber job simulation", 
    company: "deloitte",
    description: "executed practical tasks in cyber security, analyzing network traffic, identifying vulnerabilities, and formulating incident response.",
    keyFeatures: [
      "Work Completed: Conducted vulnerability scans across simulated enterprise networks.",
      "Work Completed: Drafted comprehensive incident response strategies for detected threats.",
      "Learnings: Mastered network traffic analysis and threat identification methodologies.",
      "Learnings: Gained practical experience in real-world cyber defense operations."
    ],
    accomplishments: [
      { metric: "Network", label: "security" },
      { metric: "Incident", label: "response" },
      { metric: "Vulnerability", label: "analysis" },
      { metric: "Completed", label: "simulation" }
    ]
  },
  { 
    title: "jpmorgan chase: software engineering", 
    company: "jpmorgan chase & co.",
    description: "implemented a real-time data feed interface to monitor high-frequency trading data and visualize stock price anomalies for traders.",
    keyFeatures: [
      "Work Completed: Built a high-performance websocket interface for real-time stock data.",
      "Work Completed: Created dynamic charts to visualize flash crashes and trading anomalies.",
      "Learnings: Mastered handling high-frequency data streams efficiently on the client-side.",
      "Learnings: Deepened understanding of financial software engineering at JPMorgan Chase."
    ],
    accomplishments: [
      { metric: "Real-time", label: "data feeds" },
      { metric: "Trading", label: "visualization" },
      { metric: "Anomaly", label: "detection" },
      { metric: "Completed", label: "simulation" }
    ]
  },
  { 
    title: "goldman sachs: operations job simulation", 
    company: "goldman sachs",
    description: "analyzed advanced cryptography protocols and password cracking defenses. simulated mitigating large-scale brute force attacks on banking infrastructure.",
    keyFeatures: [
      "Work Completed: Analyzed server logs to detect distributed brute force password attacks.",
      "Work Completed: Implemented automated IP blocking and mitigation protocols.",
      "Learnings: Gained strong foundational knowledge in banking infrastructure security.",
      "Learnings: Mastered rapid incident response against automated cyber threats."
    ],
    accomplishments: [
      { metric: "Cryptography", label: "protocols" },
      { metric: "Defense", label: "mechanisms" },
      { metric: "Log", label: "analysis" },
      { metric: "Completed", label: "simulation" }
    ]
  }
];

export default function CommandCenter() {
  const [modalData, setModalData] = useState<ModalData | null>(null);
  const [isVaultOpen, setIsVaultOpen] = useState(false);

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
              <div className="bg-neutral-900 rounded-3xl p-8 border border-white/5 h-full">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-2 h-2 rounded-full bg-white/40" />
                  <h3 className="text-white font-medium lowercase tracking-tight">
                    certifications
                  </h3>
                </div>
                
                <div className="flex flex-col">
                  {certifications.map((cert, i) => (
                    <Magnetic key={i} className="w-full relative z-10">
                      <button 
                        onClick={() => setModalData(cert)}
                        data-cursor="explore"
                        className="group flex items-center justify-between py-6 border-t border-white/5 first:border-transparent cursor-none outline-none text-left w-full"
                      >
                        <span className="text-white/80 text-sm tracking-tight lowercase group-hover:text-[#00ffcc] transition-colors">
                          {cert.title}
                        </span>
                        <span className="text-white/40 text-[10px] tracking-widest uppercase group-hover:text-[#00ffcc]/60 transition-colors">
                          [ VERIFY ]
                        </span>
                      </button>
                    </Magnetic>
                  ))}
                </div>

                <button 
                  onClick={() => setIsVaultOpen(true)}
                  className="mt-8 px-6 py-3 border border-[#00ffcc]/30 text-[#00ffcc] text-xs uppercase tracking-widest hover:bg-[#00ffcc]/10 transition-colors rounded-full w-fit flex mx-auto hover:scale-105"
                  style={{ cursor: "pointer" }}
                >
                  Open Achievements Vault
                </button>
              </div>
            </FadeUp>

            {/* Simulations Block */}
            <FadeUp delay={0.4} y={30}>
              <div className="bg-neutral-900 rounded-3xl p-8 border border-white/5 h-full">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <h3 className="text-white font-medium lowercase tracking-tight">
                    simulations
                  </h3>
                </div>

                <div className="flex flex-col">
                  {simulations.map((sim, i) => (
                    <Magnetic key={i} className="w-full relative z-10">
                      <button 
                        onClick={() => setModalData(sim)}
                        className="group flex items-center justify-between py-6 border-t border-white/5 first:border-transparent cursor-none outline-none w-full" 
                        data-cursor="explore"
                      >
                        <div className="flex items-center gap-4">
                          {/* Indicator Dot */}
                          <div className="w-2 h-2 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#00ffcc] group-hover:scale-[1.4]" />
                          <span className="text-white/80 text-sm tracking-tight lowercase group-hover:text-white transition-colors">
                            {sim.title}
                          </span>
                        </div>
                        <FiArrowRight className="w-4 h-4 text-white/20 group-hover:text-[#00ffcc] transition-colors" />
                      </button>
                    </Magnetic>
                  ))}
                </div>

                {/* Vault Button for Simulations */}
                <button 
                  onClick={() => setIsVaultOpen(true)}
                  className="mt-8 px-6 py-3 border border-[#00ffcc]/30 text-[#00ffcc] text-xs uppercase tracking-widest hover:bg-[#00ffcc]/10 transition-colors rounded-full w-fit flex mx-auto hover:scale-105"
                  style={{ cursor: "pointer" }}
                >
                  OPEN ACHIEVEMENTS VAULT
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
        isOpen={isVaultOpen} 
        onClose={() => setIsVaultOpen(false)} 
      />
    </>
  );
}
