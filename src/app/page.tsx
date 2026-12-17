"use client";
import { useState, useEffect } from "react";
import Hero from "@/components/Hero";
import DigitalBrainSection from "@/components/DigitalBrain";
import ParticleMorphCube from "@/components/ParticleMorphCube";
import TimelineSection from "@/components/Timeline";
import PipelineFlow from "@/components/PipelineFlow";
import LiveCodeTerminal from "@/components/LiveCodeTerminal";
import TerminalTrigger from "@/components/TerminalTrigger";
import InteractiveAgentShowcase from "@/components/InteractiveAgentShowcase";
import ProjectsSection from "@/components/Projects";
import GithubMatrix from "@/components/GithubMatrix";
import CommandCenter from "@/components/CommandCenter";
import RadialTechOrbit from "@/components/RadialTechOrbit";
import SkillsMatrix from "@/components/SkillsMatrix";
import ContactTerminal from "@/components/ContactTerminal";
import FixedVideoBackground from "@/components/FixedVideoBackground";
import Navbar from "@/components/Navbar";
import MarqueeTicker from "@/components/MarqueeTicker";
import { BootSequence } from "@/components/BootSequence";
import { GokuChatBot } from "@/components/GokuChatBot";

export default function Home() {
  const [isBooted, setIsBooted] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black">
      {!isBooted && <BootSequence onComplete={() => setIsBooted(true)} />}
      
      {isBooted && (
        <>
          <FixedVideoBackground />
          <Navbar />
          <div className="w-full relative" style={{ zIndex: 1 }}>
            <Hero />
            <MarqueeTicker />
            <div className="relative">
              <DigitalBrainSection />
              <ParticleMorphCube />
              <TimelineSection />
              <PipelineFlow />
              
              <TerminalTrigger onClick={() => setIsTerminalOpen(true)} />
              <LiveCodeTerminal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
              
              <InteractiveAgentShowcase />
              <ProjectsSection />
              <GithubMatrix />
              <CommandCenter />
              <RadialTechOrbit />
              <SkillsMatrix />
              <ContactTerminal />
              
              {/* Footer */}
              <footer className="w-full py-8 text-center text-white/30 text-xs font-readex border-t border-white/5">
                © 2026 ai architect — designed in the dark.
              </footer>
            </div>
          </div>
          <GokuChatBot />
        </>
      )}
    </main>
  );
}
