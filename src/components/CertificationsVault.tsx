"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { X, Award, Shield, Code, Server, Brain, Trophy, Briefcase, Sparkles } from "lucide-react";
import { useCyberSound } from "@/hooks/useCyberSound";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  type: string;
  image?: string;
  icon: React.ReactNode;
  isVirtualInternship?: boolean;
}

const certificates: Certificate[] = [
  {
    id: "cert-1",
    title: "Technology Job Simulation",
    issuer: "Deloitte",
    type: "Simulation",
    image: "/certs/deloitte-tech.png",
    icon: <Code className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "cert-2",
    title: "Cyber Job Simulation",
    issuer: "Deloitte",
    type: "Simulation",
    image: "/certs/deloitte-cyber.png",
    icon: <Shield className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "cert-3",
    title: "Advanced Software Engineering",
    issuer: "Walmart Global Tech",
    type: "Simulation",
    image: "/certs/walmart-swe.png",
    icon: <Server className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "cert-4",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    type: "Certification",
    image: "/certs/oracle-ai-foundations.png",
    icon: <Brain className="w-5 h-5" />,
  },
  {
    id: "cert-5",
    title: "Gen AI Engineering Mastermind",
    issuer: "Outskill",
    type: "Certification",
    image: "/certs/outskill-genai-mastermind.png",
    icon: <Brain className="w-5 h-5" />,
  },
  {
    id: "cert-6",
    title: "Getting Started with NodeJS",
    issuer: "Simplilearn",
    type: "Course",
    image: "/certs/simplilearn-nodejs.png",
    icon: <Server className="w-5 h-5" />,
  },
  {
    id: "cert-7",
    title: "E-learning 2026 | Resilience",
    issuer: "Nestlé",
    type: "Course",
    image: "/certs/nestle-resilience.png",
    icon: <Brain className="w-5 h-5" />,
  },
  {
    id: "cert-8",
    title: "Generative AI Unleashing",
    issuer: "Infosys Springboard",
    type: "Certification",
    image: "/certs/infosys-genai-unleashing.png",
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    id: "cert-9",
    title: "Java Developer 6-Week Internship",
    issuer: "ELiteTech Intern",
    type: "Internship",
    image: "/certs/elitetech-java-internship.png",
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    id: "cert-10",
    title: "TECHNOPIA–2026: Code and Solve Challenge",
    issuer: "Presidency University",
    type: "Competition",
    image: "/certs/presidency-technopia-2026.png",
    icon: <Trophy className="w-5 h-5" />,
  },
  {
    id: "cert-11",
    title: "Certified AI Product & Content Creation Specialist",
    issuer: "be10x",
    type: "Certification",
    image: "/certs/be10x-ai-product-specialist.png",
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    id: "cert-12",
    title: "AI Tools & Claude Workshop",
    issuer: "be10x",
    type: "Workshop",
    image: "/certs/be10x-ai-tools-workshop.png",
    icon: <Brain className="w-5 h-5" />,
  },
  {
    id: "cert-13",
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co.",
    type: "Simulation",
    image: "/certs/jpmorgan-swe.png",
    icon: <Code className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "cert-14",
    title: "Cybersecurity Analyst Job Simulation",
    issuer: "TATA (Forage)",
    type: "Simulation",
    image: "/certs/tata-cybersecurity.png",
    icon: <Shield className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "cert-15",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "TATA (Forage)",
    type: "Simulation",
    image: "/certs/tata-genai-analytics.png",
    icon: <Brain className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "cert-16",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    type: "Simulation",
    image: "/certs/deloitte-data-analytics.png",
    icon: <Code className="w-5 h-5" />,
    isVirtualInternship: true,
  },
  {
    id: "cert-17",
    title: "Operations Job Simulation",
    issuer: "Goldman Sachs (Forage)",
    type: "Simulation",
    image: "/certs/goldman-sachs-operations.png",
    icon: <Server className="w-5 h-5" />,
    isVirtualInternship: true,
  }
];

function TiltCard({ cert, onHover }: { cert: Certificate, onHover: () => void }) {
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
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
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
        {/* The Certificate Image (real certificate only, no fake generated artwork) */}
        {cert.image ? (
          <img
            src={cert.image}
            alt={cert.title}
            loading="eager"
            decoding="sync"
            className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-500"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,255,204,0.16),transparent_60%),linear-gradient(135deg,#0d0d0d_0%,#050505_100%)] flex items-start justify-end p-6">
            <span className="px-2.5 py-1 rounded-full border border-[#00ffcc]/30 bg-[#00ffcc]/10 text-[#00ffcc] text-[10px] font-mono uppercase tracking-widest">
              Verified Credential
            </span>
          </div>
        )}
        
        {/* Gradient Overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
        {/* Glass reflection effect */}
        <motion.div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${useTransform(mouseXSpring, v => (v + 0.5) * 100)}% ${useTransform(mouseYSpring, v => (v + 0.5) * 100)}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
          }}
        />

        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col gap-2">
          {cert.isVirtualInternship && (
            <div className="self-start px-2 py-1 bg-[#00ffcc]/10 border border-[#00ffcc]/20 rounded text-[10px] uppercase tracking-wider text-[#00ffcc] font-mono mb-1">
              Virtual Internship
            </div>
          )}
          <h3 className="text-xl font-bold text-white font-readex leading-tight drop-shadow-md">{cert.title}</h3>
          <div className="flex items-center gap-2 text-white/70 text-sm font-mono drop-shadow-md">
            {cert.icon}
            <span>{cert.issuer}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function CertificationsVault({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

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
            {/* Close button inside content area */}
            <div className="sticky top-4 right-0 z-[101] flex justify-end mb-8 pointer-events-none">
              <button
                onClick={onClose}
                className="p-3 bg-neutral-900/80 hover:bg-neutral-800 border border-white/10 rounded-full text-white/60 hover:text-white transition-colors pointer-events-auto backdrop-blur-md"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="text-center mb-16">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ffcc]/10 border border-[#00ffcc]/20 text-[#00ffcc] text-xs font-mono mb-6 uppercase tracking-widest"
              >
                <Award className="w-3 h-3" />
                Verified Credentials
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-readex font-bold text-white tracking-tight"
              >
                The Achievements Vault.
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/50 text-sm md:text-base font-inter max-w-2xl mx-auto mt-4"
              >
                A collection of professional certifications, virtual internships, and completed simulations across top-tier enterprise organizations.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[2000px]">
              {certificates.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 50, rotateX: 20 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, type: "spring", stiffness: 100 }}
                  style={{ perspective: 1000 }}
                >
                  <TiltCard cert={cert} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
