"use client";

import { motion } from "framer-motion";
import { Terminal, ChevronRight } from "lucide-react";

interface TerminalTriggerProps {
  onClick: () => void;
}

export default function TerminalTrigger({ onClick }: TerminalTriggerProps) {
  return (
    <div className="w-full py-12 flex justify-center items-center relative z-10 font-mono">
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="group relative flex items-center gap-4 bg-black/60 backdrop-blur-xl border border-white/10 hover:border-[#00ffcc]/50 px-8 py-4 rounded-full overflow-hidden transition-colors"
      >
        {/* Glow effect behind */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00ffcc]/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        
        {/* Icon */}
        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#00ffcc] group-hover:bg-[#00ffcc]/10 transition-colors">
          <Terminal size={18} />
        </div>

        {/* Text */}
        <div className="flex flex-col text-left">
          <span className="text-[#00ffcc] text-[10px] tracking-widest uppercase">System Interaction</span>
          <span className="text-white text-sm font-medium tracking-tight">Access Live Terminal</span>
        </div>

        <ChevronRight className="text-white/20 group-hover:text-[#00ffcc] ml-4 transition-colors" size={16} />
      </motion.button>
    </div>
  );
}
