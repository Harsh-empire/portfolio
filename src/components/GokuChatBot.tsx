"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";

interface Message {
  role: "user" | "ai";
  content: string;
}

type GokuState = "idle" | "waving" | "powering-up" | "chat-open";

export function GokuChatBot() {
  const [gokuState, setGokuState] = useState<GokuState>("idle");
  const [isOpen, setIsOpen] = useState(false);
  const [hasWaved, setHasWaved] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: "Hey! I'm Goku — Harsh's AI buddy. Ask me anything about his skills, projects, or how to reach him!" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Wave on first load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasWaved && !isOpen) {
        setGokuState("waving");
        setHasWaved(true);
        setTimeout(() => {
          if (!isOpen) setGokuState("idle");
        }, 2500);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [hasWaved, isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleHover = () => {
    if (!isOpen && gokuState !== "powering-up") {
      setGokuState("waving");
    }
  };

  const handleHoverEnd = () => {
    if (!isOpen && gokuState !== "powering-up") {
      setGokuState("idle");
    }
  };

  const handleClick = () => {
    if (isOpen) {
      setIsOpen(false);
      setGokuState("idle");
      return;
    }
    
    // Power up animation, then open chat
    setGokuState("powering-up");
    setTimeout(() => {
      setIsOpen(true);
      setGokuState("chat-open");
    }, 1800);
  };

  const handleClose = () => {
    setIsOpen(false);
    setGokuState("idle");
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim().toLowerCase();
    setMessages(prev => [...prev, { role: "user", content: input }]);
    setInput("");

    setTimeout(() => {
      let response = "Hmm, I'm not sure about that. Try asking about Harsh's 'skills', 'experience', 'projects', or how to 'contact' him!";
      
      if (userMessage.includes("skill") || userMessage.includes("tech") || userMessage.includes("stack")) {
        response = "Harsh's power level is over 9000! His skills include AI/ML Architecture, Python, Next.js, Three.js, and building insane 3D web experiences. He's basically the Super Saiyan of coding! 💪";
      } else if (userMessage.includes("experience") || userMessage.includes("work") || userMessage.includes("intern")) {
        response = "Harsh has trained at JPMorgan Chase (data analytics), Deloitte (cyber security), and Walmart Global Tech (software engineering). Each internship was like a new form — he keeps getting stronger! 🔥";
      } else if (userMessage.includes("project") || userMessage.includes("built") || userMessage.includes("portfolio")) {
        response = "Check out the Project Matrix section above! Harsh built enterprise RAG pipelines, predictive analytics systems, and this very portfolio with WebGL shaders and 3D physics. Pretty epic, right? ⚡";
      } else if (userMessage.includes("hire") || userMessage.includes("contact") || userMessage.includes("email") || userMessage.includes("reach")) {
        response = "Want to team up? Scroll down to the Contact Terminal or email Harsh directly at harahkr2004@gmail.com. He's always ready for the next challenge! 🤝";
      } else if (userMessage.includes("hello") || userMessage.includes("hi") || userMessage.includes("hey") || userMessage.includes("sup")) {
        response = "Hey there! Great to meet you! I'm here to tell you all about Harsh Kumar — the AI Architect. What do you wanna know? 😄";
      } else if (userMessage.includes("goku") || userMessage.includes("dragon ball") || userMessage.includes("saiyan")) {
        response = "You know it! I'm Goku, here to protect this portfolio from boring designs! Just like I never stop training, Harsh never stops building. We're kindred spirits! 🐉";
      } else if (userMessage.includes("who") || userMessage.includes("about") || userMessage.includes("harsh")) {
        response = "Harsh Kumar is an AI Architect and Full-Stack Engineer. He builds production-grade AI systems, WebGL experiences, and enterprise software. This guy's potential is limitless — just like a Saiyan! 🌟";
      }
      
      setMessages(prev => [...prev, { role: "ai", content: response }]);
    }, 800);
  };

  return (
    <>
      {/* Goku Character */}
      <motion.div
        className="fixed bottom-6 right-6 z-[90] cursor-pointer select-none"
        onMouseEnter={handleHover}
        onMouseLeave={handleHoverEnd}
        onClick={handleClick}
        animate={{
          y: gokuState === "powering-up" ? 0 : (gokuState === "waving" ? [0, -15, 0, -10, 0] : [0, -10, 0]),
        }}
        transition={{
          y: gokuState === "waving" 
            ? { duration: 1.2, ease: "easeInOut" } 
            : { duration: 4, ease: "easeInOut", repeat: Infinity },
        }}
        style={{ cursor: "pointer", perspective: 1000 }}
      >
        {/* Speech bubble on wave */}
        <AnimatePresence>
          {gokuState === "waving" && !isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 10 }}
              className="absolute -top-12 -left-12 z-10 bg-white text-black text-sm font-bold px-4 py-2 rounded-xl shadow-lg whitespace-nowrap"
              style={{ fontFamily: "sans-serif" }}
            >
              Hi! 👋
              <div className="absolute bottom-[-6px] right-8 w-3 h-3 bg-white rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Goku Image */}
        <motion.div 
          className="relative w-48 h-64 md:w-56 md:h-72"
          animate={{
            filter: gokuState === "powering-up"
              ? "drop-shadow(0 0 25px rgba(0, 150, 255, 0.8))"
              : gokuState === "waving"
              ? "drop-shadow(0 0 15px rgba(0, 255, 204, 0.6))"
              : "drop-shadow(0 0 8px rgba(0, 255, 204, 0.3))"
          }}
          transition={{ duration: 0.5 }}
        >
          {gokuState === "powering-up" ? (
            // Power-up GIF
            <motion.img
              key="powerup"
              src="/goku-powerup.gif"
              alt="Goku powering up"
              className="w-full h-full object-contain object-bottom origin-bottom"
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.15, 1.05, 1.2, 1] }}
              transition={{ duration: 1.8 }}
            />
          ) : (
            // Idle / Waving image (mimicking video movement)
            <motion.img
              key="idle"
              src="/goku-idle.png"
              alt="Goku"
              className="w-full h-full object-contain object-bottom origin-bottom"
              animate={{
                y: gokuState === "waving" ? [0, -8, 0] : [0, -4, 0],
                rotateZ: gokuState === "waving" ? [0, -2, 2, -1, 1, 0] : [0, 0.5, -0.5, 0],
                scaleY: gokuState === "waving" ? [1, 1.03, 1] : [1, 1.015, 1],
                scaleX: gokuState === "waving" ? [1, 1.01, 1] : [1, 1.005, 1],
              }}
              transition={{ 
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                rotateZ: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                scaleY: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                scaleX: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
              }}
            />
          )}
        </motion.div>

        {/* Power level indicator during power-up */}
        <AnimatePresence>
          {gokuState === "powering-up" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="absolute -left-32 top-1/2 -translate-y-1/2 text-[#00aaff] text-xs font-mono tracking-widest uppercase whitespace-nowrap"
              style={{ textShadow: "0 0 10px rgba(0, 150, 255, 0.8)" }}
            >
              POWER: 9001+
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-32 right-6 z-[91] w-[340px] md:w-[380px] h-[460px] bg-black/95 backdrop-blur-xl border border-[#00ffcc]/20 rounded-2xl shadow-[0_0_40px_rgba(0,255,204,0.1)] flex flex-col overflow-hidden font-mono"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#00ffcc]/15 bg-[#00ffcc]/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-[#00ffcc]/30 bg-black">
                  <img src="/goku-idle.png" alt="Goku" className="w-full h-full object-contain object-top" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-medium">Goku AI</h4>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00ffcc] animate-pulse" />
                    <span className="text-[#00ffcc]/60 text-[10px] uppercase tracking-widest">online</span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-1.5 text-white/40 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i === messages.length - 1 ? 0.1 : 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#00ffcc]/15 text-[#00ffcc] border border-[#00ffcc]/20 rounded-br-sm"
                        : "bg-white/5 text-white/80 border border-white/10 rounded-bl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-3 border-t border-[#00ffcc]/15 bg-[#00ffcc]/5">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Goku anything..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-[#00ffcc]/30 transition-colors"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-[#00ffcc]/15 hover:bg-[#00ffcc]/25 border border-[#00ffcc]/20 rounded-xl text-[#00ffcc] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
