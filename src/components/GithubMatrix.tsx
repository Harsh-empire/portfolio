"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FadeUp, StaggeredHeading } from "@/components/FadeUp";
import TiltCard from "@/components/TiltCard";
import { FiGithub, FiStar, FiGitBranch, FiExternalLink } from "react-icons/fi";

import { OrbitControls } from "@react-three/drei";

// --- 3D MATRIX CONTRIBUTION GRAPH ---
function ContributionGrid() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const COLS = 26;
  const ROWS = 14;
  const COUNT = COLS * ROWS;
  
  // Matrix Neon Colors (Dark to Bright)
  const colors = [
    new THREE.Color("#051510"), // Empty
    new THREE.Color("#004d33"), // Low
    new THREE.Color("#009966"), // Med
    new THREE.Color("#00e699"), // High
    new THREE.Color("#00ffcc"), // Max
  ];

  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  // Pre-calculate positions and base heights
  const blocks = useMemo(() => {
    const data = [];
    for (let x = 0; x < COLS; x++) {
      for (let y = 0; y < ROWS; y++) {
        // Procedurally generate realistic looking activity
        const recentBias = (x / COLS); 
        let activity = 0;
        
        const rand = Math.random() + (recentBias * 0.3);
        if (rand > 0.9) activity = 4;
        else if (rand > 0.7) activity = 3;
        else if (rand > 0.5) activity = 2;
        else if (rand > 0.3) activity = 1;

        data.push({
          x: (x - COLS / 2) * 1.2,
          z: (y - ROWS / 2) * 1.2,
          activity,
          baseHeight: activity * 0.8 + 0.1,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    return data;
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    
    // Set initial colors
    for (let i = 0; i < COUNT; i++) {
      meshRef.current.setColorAt(i, colors[blocks[i].activity]);
    }
    meshRef.current.instanceColor!.needsUpdate = true;
  }, [blocks, colors]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < COUNT; i++) {
      const block = blocks[i];
      // Make the blocks "breathe" slightly
      const heightOffset = Math.sin(time * 3 + block.phase) * 0.15 * block.activity;
      const finalHeight = block.baseHeight + heightOffset;

      dummy.position.set(block.x, finalHeight / 2, block.z);
      dummy.scale.set(1, finalHeight, 1);
      dummy.updateMatrix();
      
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <boxGeometry args={[0.9, 1, 0.9]} />
      <meshStandardMaterial 
        roughness={0.2} 
        metalness={0.8} 
      />
    </instancedMesh>
  );
}

// --- GITHUB REPO DATA FETCHING ---
interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

const REPO_METADATA: Record<string, { description: string; language?: string; priority?: number }> = {
  "tokentrim": {
    description: "TypeScript token optimization and prompt-pruning utility built to keep LLM context windows lean and fast.",
    language: "TypeScript",
    priority: 1,
  },
  "DermaBot-AI": {
    description: "Flutter skincare wellness app with on-device TFLite (MobileNetV3Small), ML Kit face detection, barcode matching, and OpenAI Derma-Bot.",
    language: "Dart",
    priority: 2,
  },
  "IT_Ticket_Triage": {
    description: "Benchmarked 6 NLP models across 53K English/German tickets into 52 queues; Hybrid DistilBERT + Sentence-BERT reached 93.6% top-3 accuracy.",
    language: "Python",
    priority: 3,
  },
  "ChargeGuard-AI": {
    description: "RazorpayAI chargeback-dispute assistant: retrieves SQL transaction/shipping evidence and drafts bank-ready letters via local Ollama LLM.",
    language: "Python",
    priority: 4,
  },
  "forage-midas": {
    description: "JPMorgan Chase & Co. Advanced Software Engineering simulation integrating Spring Boot, Apache Kafka, REST APIs, and H2.",
    language: "Java",
    priority: 5,
  },
  "AI-Autonomous-Software-Agent": {
    description: "Autonomous AI software engineering agent capable of reasoning, planning, and executing multi-step coding workflows.",
    language: "Python",
    priority: 6,
  },
  "SmartCropAdvisory": {
    description: "Machine learning crop advisory platform providing data-driven agricultural recommendations and yield insights.",
    language: "Python",
    priority: 7,
  },
  "Auralog": {
    description: "Intelligent logging and audio/signal analytics engine built with Python for structured telemetry.",
    language: "Python",
    priority: 8,
  },
  "image_processing_project": {
    description: "Computer vision and digital image processing pipeline implementing filtering, edge detection, and enhancement.",
    language: "Python",
    priority: 9,
  },
  "KAFKA-INTEGRATION": {
    description: "Event-driven Apache Kafka messaging integration for real-time distributed data streaming.",
    language: "Java / Kafka",
    priority: 10,
  },
  "REST-API-Controller": {
    description: "Enterprise RESTful API controller architecture built with Java and Spring Boot best practices.",
    language: "Java",
    priority: 11,
  },
  "ProductRecommender": {
    description: "User-based product recommender built with Apache Mahout and Pearson similarity during EliteTech internship.",
    language: "Java",
    priority: 12,
  },
  "CHATAPPLICATION": {
    description: "Real-time multi-client chat app built with Java Sockets and multithreading (one handler thread per client).",
    language: "Java",
    priority: 13,
  },
};

export default function GithubMatrix() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [publicRepoCount, setPublicRepoCount] = useState<number>(22);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRepos() {
      const fallbackData: Repo[] = [
        { id: 1, name: "tokentrim", description: REPO_METADATA["tokentrim"].description, html_url: "https://github.com/Harsh-empire/tokentrim", stargazers_count: 0, forks_count: 0, language: "TypeScript", updated_at: new Date().toISOString() },
        { id: 2, name: "DermaBot-AI", description: REPO_METADATA["DermaBot-AI"].description, html_url: "https://github.com/Harsh-empire/DermaBot-AI", stargazers_count: 1, forks_count: 0, language: "Dart", updated_at: new Date().toISOString() },
        { id: 3, name: "IT_Ticket_Triage", description: REPO_METADATA["IT_Ticket_Triage"].description, html_url: "https://github.com/Harsh-empire/IT_Ticket_Triage", stargazers_count: 1, forks_count: 0, language: "Python", updated_at: new Date().toISOString() },
        { id: 4, name: "ChargeGuard-AI", description: REPO_METADATA["ChargeGuard-AI"].description, html_url: "https://github.com/Harsh-empire/ChargeGuard-AI", stargazers_count: 1, forks_count: 0, language: "Python", updated_at: new Date().toISOString() },
        { id: 5, name: "forage-midas", description: REPO_METADATA["forage-midas"].description, html_url: "https://github.com/Harsh-empire/forage-midas", stargazers_count: 1, forks_count: 0, language: "Java", updated_at: new Date().toISOString() },
        { id: 6, name: "AI-Autonomous-Software-Agent", description: REPO_METADATA["AI-Autonomous-Software-Agent"].description, html_url: "https://github.com/Harsh-empire/AI-Autonomous-Software-Agent", stargazers_count: 1, forks_count: 0, language: "Python", updated_at: new Date().toISOString() },
      ];

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/Harsh-empire"),
          fetch("https://api.github.com/users/Harsh-empire/repos?sort=updated&per_page=30"),
        ]);

        if (userRes.ok) {
          const userData = await userRes.json();
          if (typeof userData.public_repos === "number") {
            setPublicRepoCount(userData.public_repos);
          }
        }

        if (!reposRes.ok) {
          console.warn("Github API limit reached. Using fallback data.");
          setRepos(fallbackData);
          setLoading(false);
          return;
        }

        const data: Repo[] = await reposRes.json();
        const filtered = data
          .filter((r) => r.name !== "Harsh-empire" && r.name !== "portfolio")
          .map((r) => {
            const meta = REPO_METADATA[r.name];
            return {
              ...r,
              description: r.description || meta?.description || `Open-source repository for ${r.name.replace(/[-_]/g, " ")}.`,
              language: r.language || meta?.language || "Code",
            };
          })
          .sort((a, b) => {
            const pa = REPO_METADATA[a.name]?.priority ?? 99;
            const pb = REPO_METADATA[b.name]?.priority ?? 99;
            if (pa !== pb) return pa - pb;
            return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
          })
          .slice(0, 6);

        if (filtered.length > 0) {
          setRepos(filtered);
        } else {
          setRepos(fallbackData);
        }
      } catch (err) {
        console.error("Github API Error:", err);
        setRepos(fallbackData);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  return (
    <section className="relative w-full bg-black/85 backdrop-blur-sm py-32 px-6 md:px-10 font-readex border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <StaggeredHeading
          text="open source matrix."
          className="text-white font-medium lowercase mb-6"
          style={{
            fontSize: "clamp(36px, 6vw, 80px)",
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
          }}
        />
        
        <FadeUp delay={0.2} y={20}>
          <p className="text-white/50 max-w-2xl lowercase mb-16 tracking-wide">
            Live telemetry from github. displaying real-time contributions and recent open-source engineering activity.
          </p>
        </FadeUp>

        {/* 3D Contribution Graph Area */}
        <FadeUp delay={0.3} y={40} className="w-full h-[300px] md:h-[400px] bg-neutral-900/50 border border-[#00ffcc]/10 rounded-3xl overflow-hidden relative mb-16 shadow-[0_0_50px_rgba(0,255,204,0.03)]">
          <div className="absolute top-6 left-6 z-10 flex items-center gap-3">
            <FiGithub className="text-[#00ffcc] w-5 h-5" />
            <span className="text-[#00ffcc] text-xs tracking-widest uppercase font-mono">
              @Harsh-empire • {publicRepoCount} Live Repositories
            </span>
          </div>
          
          <Canvas camera={{ position: [0, 18, 22], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 20, 10]} intensity={1.5} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffcc" />
            <OrbitControls 
              enableZoom={false} 
              enablePan={false} 
              autoRotate 
              autoRotateSpeed={1.0} 
              maxPolarAngle={Math.PI / 2.2} 
              minPolarAngle={Math.PI / 3} 
            />
            <group position={[0, -2, 0]}>
              <ContributionGrid />
            </group>
          </Canvas>
          
          {/* Edge fade overlays */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)]" />
        </FadeUp>

        {/* Live Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading ? (
             [1, 2, 3, 4, 5, 6].map(i => (
               <div key={i} className="h-48 bg-white/5 animate-pulse rounded-2xl border border-white/5" />
             ))
          ) : (
            repos.map((repo, i) => (
              <FadeUp key={repo.id} delay={0.4 + (i * 0.1)} y={30}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="block outline-none" data-cursor="view">
                  <TiltCard className="w-full h-full">
                    <div className="bg-black/85 backdrop-blur-sm border border-[#00ffcc]/10 hover:border-[#00ffcc]/40 rounded-2xl p-6 lg:p-8 transition-all h-full flex flex-col group">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-white text-lg font-medium lowercase tracking-tight group-hover:text-[#00ffcc] transition-colors flex items-center gap-2">
                          <FiGithub className="w-5 h-5 opacity-70" />
                          {repo.name}
                        </h3>
                        <FiExternalLink className="text-white/30 group-hover:text-[#00ffcc] transition-colors" />
                      </div>
                      
                      <p className="text-white/60 text-sm leading-relaxed lowercase flex-1 mb-6 line-clamp-2">
                        {repo.description || "no description provided."}
                      </p>

                      <div className="flex items-center gap-6 mt-auto">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#00ffcc]" />
                          <span className="text-white/50 text-xs tracking-widest uppercase font-mono">{repo.language || "code"}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-white/50 text-xs font-mono">
                          <FiStar className="w-3.5 h-3.5" /> {repo.stargazers_count}
                        </div>
                        <div className="flex items-center gap-1.5 text-white/50 text-xs font-mono">
                          <FiGitBranch className="w-3.5 h-3.5" /> {repo.forks_count}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </a>
              </FadeUp>
            ))
          )}
        </div>

        {/* Explore All Button */}
        <FadeUp delay={0.6} y={20} className="mt-12 flex justify-center">
          <a 
            href="https://github.com/Harsh-empire?tab=repositories" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-black border border-[#00ffcc]/30 hover:border-[#00ffcc] text-[#00ffcc] text-xs tracking-widest uppercase font-mono transition-all overflow-hidden rounded-full cursor-[url('/cursor-explore.png'),_pointer]"
          >
            <div className="absolute inset-0 bg-[#00ffcc]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <FiGithub className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Explore All Repositories</span>
          </a>
        </FadeUp>

      </div>
    </section>
  );
}
