"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { X, Award, Shield, Code, Server, Brain, Trophy, Briefcase, Sparkles } from "lucide-react";
import { useCyberSound } from "@/hooks/useCyberSound";

export type VaultCategory = "certifications" | "simulations";

interface Certificate {
  id: string;
  category: VaultCategory;
  title: string;
  issuer: string;
  type: string;
  image: string;
  icon: React.ReactNode;
  isVirtualInternship?: boolean;
}

const certificates: Certificate[] = [
  // --- CATEGORY: CERTIFICATIONS (9 items) ---
  {
    id: "cert-1",
    category: "certifications",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    type: "Certification",
    image: "/certs/oracle-ai-foundations.png",
    icon: <Brain className="w-5 h-5" />,
  },
  {
    id: "cert-2",
    category: "certifications",
    title: "Gen AI Engineering Mastermind",
    issuer: "Outskill",
    type: "Certification",
    image: "/certs/outskill-genai-mastermind.png",
    icon: <Brain className="w-5 h-5" />,
  },
  {
    id: "cert-3",
    category: "certifications",
    title: "Generative AI Unleashing",
    issuer: "Infosys Springboard",
    type: "Certification",
    image: "/certs/infosys-genai-unleashing.png",
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    id: "cert-4",
    category: "certifications",
    title: "Java Developer 6-Week Internship",
    issuer: "ELiteTech Intern",
    type: "Internship",
    image: "/certs/elitetech-java-internship.png",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    id: "cert-5",
    category: "certifications",
    title: "TECHNOPIA–2026: Code and Solve Challenge",
    issuer: "Presidency University",
    type: "Competition",
    image: "/certs/presidency-technopia-2026.png",
    icon: <Trophy className="w-5 h-5" />,
  },
  {
    id: "cert-6",
    category: "certifications",
    title: "Certified AI Product & Content Creation Specialist",
    issuer: "be10x",
    type: "Certification",
    image: "/certs/be10x-ai-product-specialist.png",
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    id: "cert-7",
    category: "certifications",
    title: "AI Tools & Claude Workshop",
    issuer: "be10x",
    type: "Workshop",
    image: "/certs/be10x-ai-tools-workshop.png",
    icon: <Brain className="w-5 h-5" />,
  },
  {
    id: "cert-8",
    category: "certifications",
    title: "Getting Started with NodeJS",
    issuer: "Simplilearn",
    type: "Course",
    image: "/certs/simplilearn-nodejs.png",
    icon: <Server className="w-5 h-5" />,
  },
  {
    id: "cert-9",
    category: "certifications",
    title: "E-learning 2026 | Resilience",
    issuer: "Nestlé",
    type: "Course",
    image: "/certs/nestle-resilience.png",
    icon: <Brain className="w-5 h-5" />,
  },

  // --- CATEGORY: SIMULATIONS (8 items) ---
  {
    id: "sim-1",
    category: "simulations",
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co.",
    type: "Simulation",
    image: "/certs/jpmorgan-swe.png",
    icon: <Code className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "sim-2",
    category: "simulations",
    title: "Advanced Software Engineering Job Simulation",
    issuer: "Walmart Global Tech",
    type: "Simulation",
    image: "/certs/walmart-swe.png",
    icon: <Server className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "sim-3",
    category: "simulations",
    title: "Cyber Job Simulation",
    issuer: "Deloitte",
    type: "Simulation",
    image: "/certs/deloitte-cyber.png",
    icon: <Shield className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "sim-4",
    category: "simulations",
    title: "Technology Job Simulation",
    issuer: "Deloitte",
    type: "Simulation",
    image: "/certs/deloitte-tech.png",
    icon: <Code className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "sim-5",
    category: "simulations",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    type: "Simulation",
    image: "/certs/deloitte-data-analytics.png",
    icon: <Code className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "sim-6",
    category: "simulations",
    title: "Cybersecurity Analyst Job Simulation",
    issuer: "TATA (Forage)",
    type: "Simulation",
    image: "/certs/tata-cybersecurity.png",
    icon: <Shield className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "sim-7",
    category: "simulations",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "TATA (Forage)",
    type: "Simulation",
    image: "/certs/tata-genai-analytics.png",
    icon: <Brain className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "sim-8",
    category: "simulations",
    title: "Operations Job Simulation",
    issuer: "Goldman Sachs",
    type: "Simulation",
    image: "/certs/goldman-sachs-operations.png",
    icon: <Server className="w-5 h-5" />,
    isVirtualInternship: true,
  },
];

function TiltCard({ cert, onHover }: { cert: Certificate; onHover: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={onHover}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full aspect-[4/3] rounded-2xl cursor-pointer group"
    >
      <div
        className="absolute inset-0 rounded-2xl bg-[#0a0a0a] border border-white/10 overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-colors duration-500 group-hover:border-[#00ffcc]/50"
        style={{ transform: "translateZ(30px)" }}
      >
        <img
          src={cert.image}
          alt={cert.title}
          loading="eager"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${useTransform(mouseXSpring, (v) => (v + 0.5) * 100)}% ${useTransform(mouseYSpring, (v) => (v + 0.5) * 100)}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
          }}
        />

        <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col gap-2">
          <div className="self-start px-2 py-1 bg-[#00ffcc]/10 border border-[#00ffcc]/20 rounded text-[10px] uppercase tracking-wider text-[#00ffcc] font-mono mb-1">
            {cert.isVirtualInternship ? "Virtual Simulation" : cert.type}
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white font-readex leading-tight drop-shadow-md">
            {cert.title}
          </h3>
          <div className="flex items-center gap-2 text-white/70 text-sm font-mono drop-shadow-md">
            {cert.icon}
            <span>{cert.issuer}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function CertificationsVault({
  isOpen,
  onClose,
  category,
}: {
  isOpen: boolean;
  onClose: () => void;
  category: VaultCategory;
}) {
  const [activeCategory, setActiveCategory] = useState<VaultCategory>(category);

  useEffect(() => {
    if (isOpen) {
      setActiveCategory(category);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, category]);

  const { playHoverSound } = useCyberSound();

  const filteredCertificates = certificates.filter(
    (c) => c.category === activeCategory
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-8"
        >
          <div className="w-full max-w-7xl max-h-[90vh] overflow-y-auto custom-scrollbar flex flex-col pb-24 px-4 relative">
            <div className="sticky top-4 right-0 z-[101] flex justify-end mb-8 pointer-events-none">
              <button
                onClick={onClose}
                aria-label="Close vault"
                className="p-3 bg-neutral-900/80 hover:bg-neutral-800 border border-white/10 rounded-full text-white/60 hover:text-white transition-colors pointer-events-auto backdrop-blur-md cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ffcc]/10 border border-[#00ffcc]/20 text-[#00ffcc] text-xs font-mono mb-6 uppercase tracking-widest"
              >
                <Award className="w-3 h-3" />
                {activeCategory === "certifications"
                  ? "Verified Certifications & Awards"
                  : "Verified Forage Job Simulations"}
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-readex font-bold text-white tracking-tight"
              >
                {activeCategory === "certifications"
                  ? "Certifications Vault."
                  : "Simulations Vault."}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/50 text-sm md:text-base font-inter max-w-2xl mx-auto mt-4"
              >
                {activeCategory === "certifications"
                  ? "Professional certifications, internship credentials, competitions, and specialized workshops."
                  : "Hands-on enterprise job simulations completed across top global engineering and consulting firms."}
              </motion.p>

              {/* Category Filter Tabs */}
              <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-white/5 border border-white/10 mt-8">
                <button
                  type="button"
                  onClick={() => setActiveCategory("certifications")}
                  className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer ${
                    activeCategory === "certifications"
                      ? "bg-[#00ffcc] text-black font-semibold"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Certifications (9)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCategory("simulations")}
                  className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-colors cursor-pointer ${
                    activeCategory === "simulations"
                      ? "bg-[#00ffcc] text-black font-semibold"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Simulations (8)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[2000px]">
              {filteredCertificates.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 50, rotateX: 20 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 0.1 + index * 0.05, type: "spring", stiffness: 100 }}
                >
                  <TiltCard cert={cert} onHover={playHoverSound} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
