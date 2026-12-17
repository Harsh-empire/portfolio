"use client";

import { useState, useEffect, useRef } from "react";
import { Terminal, Play, Code2, AlertTriangle, ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Language = 'python' | 'java' | 'c' | 'cpp' | 'html';

const SNIPPETS: Record<Language, string> = {
  python: `def evaluate_architect(name: str) -> None:
    projects = [
        ("AEGIS IDE", "Verified Patch Gate + 100+ pytest CI"),
        ("Ticket Triage", "93.6% top-3 acc across 53K tickets"),
        ("ChargeGuard AI", "SQL-grounded local Ollama disputes"),
        ("DermaBot-AI", "Flutter + on-device TFLite MobileNetV3"),
    ]

    print(f"=== HARSH KUMAR :: AI ARCHITECT PROFILE ===")
    print(f"Candidate : {name}")
    print(f"GitHub    : github.com/Harsh-empire (22+ repos)")
    print(f"Stack     : Python, Java, Dart/Flutter, FastAPI, Ollama\\n")
    print("Featured Builds:")
    for title, impact in projects:
        print(f"  [OK] {title:<15} -> {impact}")
    print("\\nVerdict: Ready for production AI & backend roles.")

evaluate_architect("Harsh Kumar")`,

  java: `public class Main {
    public static void main(String[] args) {
        String candidate = "Harsh Kumar";
        String[] skills = {"Microservices", "System Design", "Algorithms"};
        
        System.out.println("--- Candidate Evaluation ---");
        System.out.println("Name: " + candidate);
        System.out.println("Role: Software Engineer / AI Architect");
        System.out.println("Status: Outstanding.");
        System.out.println("Action Required: Hire immediately.");
    }
}`,

  cpp: `#include <iostream>
#include <string>

struct Candidate {
    std::string name;
    double ai_expertise_level;
};

int main() {
    Candidate harsh = {"Harsh Kumar", 99.9};
    
    std::cout << "Analyzing profile for: " << harsh.name << std::endl;
    if (harsh.ai_expertise_level > 90.0) {
        std::cout << "Result: Exceptional AI Architect." << std::endl;
        std::cout << "Recommendation: Fast-track to final round." << std::endl;
    }
    return 0;
}`,

  c: `#include <stdio.h>
#include <string.h>

int main() {
    char candidate[] = "Harsh Kumar";
    int years_experience = 2; // High impact years
    
    printf("Evaluating struct: %s\\n", candidate);
    printf("Core Competencies: Data Structures, C, C++, Python\\n");
    printf("Verdict: Highly optimized problem solver.\\n");
    
    return 0;
}`,

  html: `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: monospace; background: #050505; color: #00ffcc; padding: 20px; }
        .card { border: 1px solid #333; padding: 15px; border-radius: 8px; }
        h1 { color: #fff; margin-bottom: 5px; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Harsh Kumar</h1>
        <p>> Role: AI Architect</p>
        <p>> Status: Ready to build the future.</p>
        <button onclick="alert('Interview Scheduled!')">Hire Harsh</button>
    </div>
</body>
</html>`
};

interface LiveCodeTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LiveCodeTerminal({ isOpen, onClose }: LiveCodeTerminalProps) {
  const [language, setLanguage] = useState<Language>('python');
  const [code, setCode] = useState(SNIPPETS.python);
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isError, setIsError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Prevent scrolling and allow Escape key to close when modal is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Update code snippet when language changes
  useEffect(() => {
    setCode(SNIPPETS[language]);
    setOutput(null);
    setIsError(false);
  }, [language]);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput("Executing script...");
    setIsError(false);

    if (language === 'html') {
      // HTML is executed immediately via iframe srcDoc
      setTimeout(() => {
        setOutput(null); 
        setIsRunning(false);
      }, 500);
      return;
    }

    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language })
      });

      const data = await response.json();
      
      if (!response.ok) {
        setIsError(true);
        setOutput(`Execution Error: ${data.error || 'Failed to compile'}`);
        setIsRunning(false);
        return;
      }

      if (data.status !== "0") {
        setIsError(true);
        setOutput(data.compiler_error || data.program_error || data.compiler_message || 'Unknown compilation error.');
      } else {
        setIsError(false);
        setOutput(data.program_output || '(No output)');
      }
    } catch (err: any) {
      setIsError(true);
      setOutput(`Network Error: ${err.message || 'Failed to connect to execution engine'}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 font-readex">
          {/* Blurred Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
            className="max-w-5xl w-full relative z-10 flex flex-col items-center"
          >
            <div className="w-full">
              <div className="w-full rounded-2xl border border-white/20 bg-[#050505]/90 backdrop-blur-2xl overflow-hidden shadow-2xl flex flex-col relative">
                
                {/* Window Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10 gap-4 sm:gap-0">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 group relative">
                      <button onClick={onClose} className="w-3 h-3 rounded-full bg-[#ff5f56] flex items-center justify-center hover:opacity-80 transition-opacity">
                        <span className="opacity-0 group-hover:opacity-100 text-[#500000] text-[8px] font-bold">✕</span>
                      </button>
                      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                      <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                    </div>
                    
                    {/* Language Dropdown */}
                    <div className="relative">
                      <button 
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 text-white/70 hover:text-white font-mono text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md transition-colors border border-white/10"
                      >
                        <Code2 size={14} />
                        <span className="uppercase">{language}</span>
                        <ChevronDown size={14} className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {isDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 w-32 bg-[#0a0a0a] border border-white/10 rounded-md shadow-xl overflow-hidden z-20">
                          {(['python', 'java', 'c', 'cpp', 'html'] as Language[]).map((lang) => (
                            <button
                              key={lang}
                              onClick={() => {
                                setLanguage(lang);
                                setIsDropdownOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2 font-mono text-xs uppercase hover:bg-white/10 transition-colors ${language === lang ? 'text-[#00ffcc] bg-white/5' : 'text-white/60'}`}
                            >
                              {lang}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 ml-auto sm:ml-0">
                    <button 
                      onClick={handleRun}
                      disabled={isRunning}
                      className="flex items-center gap-2 bg-[#00ffcc]/10 hover:bg-[#00ffcc]/20 text-[#00ffcc] px-5 py-2 rounded-full text-xs font-mono transition-colors border border-[#00ffcc]/30 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isRunning ? (
                        <span className="animate-pulse">COMPILING...</span>
                      ) : (
                        <>
                          <Play size={12} fill="currentColor" />
                          EXECUTE
                        </>
                      )}
                    </button>
                    <button
                      onClick={onClose}
                      aria-label="Close terminal"
                      className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                {/* Editor Area */}
                <div className="flex flex-col md:flex-row w-full h-[500px]">
                  
                  {/* Code Input */}
                  <div className="w-full md:w-1/2 h-[250px] md:h-full border-b md:border-b-0 md:border-r border-white/10 relative bg-[#0a0a0a]">
                    <textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      spellCheck={false}
                      className="w-full h-full bg-transparent text-[#e6e6e6] p-6 font-mono text-sm resize-none outline-none focus:outline-none scrollbar-thin scrollbar-thumb-white/10"
                      style={{
                        lineHeight: '1.6',
                        tabSize: 4
                      }}
                    />
                  </div>

                  {/* Console Output */}
                  <div className="w-full md:w-1/2 h-[250px] md:h-full bg-black p-6 font-mono text-sm overflow-y-auto relative">
                    <div className="flex items-center gap-2 text-white/30 mb-4 text-xs font-bold uppercase tracking-widest">
                      <Terminal size={14} /> Output Console
                    </div>
                    
                    {language === 'html' && !output ? (
                      <iframe 
                        ref={iframeRef}
                        srcDoc={code}
                        className="w-full h-[calc(100%-30px)] bg-white rounded-md border-none"
                        sandbox="allow-scripts"
                      />
                    ) : output ? (
                      <pre className={`whitespace-pre-wrap leading-relaxed ${isError ? 'text-[#ff5f56]' : 'text-[#27c93f]'}`}>
                        {isError && (
                          <div className="flex items-center gap-2 mb-2 font-bold bg-[#ff5f56]/10 p-2 rounded text-[#ff5f56]">
                            <AlertTriangle size={16} /> Compilation Error
                          </div>
                        )}
                        {output}
                      </pre>
                    ) : (
                      <div className="text-white/20 italic flex items-center justify-center h-full">
                        Ready to execute. Click EXECUTE.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
