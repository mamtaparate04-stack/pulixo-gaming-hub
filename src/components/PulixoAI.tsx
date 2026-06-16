"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Bot, Sparkles, Cpu, Trophy, Swords } from "lucide-react";
import { playClick, playTick } from "../utils/audio";

interface AIMessage {
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export const PulixoAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      sender: "ai",
      text: "Neural greetings, player! I am PULIXO_AI.01, your tactical gaming companion. Ask me to suggest game builds, tournament schedules, active opponent matching tips, or explain how the Hub Token Shop operates. What is your request? 🤖⚡",
      timestamp: "Just now"
    }
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const toggleOpen = () => {
    playClick();
    setIsOpen(!isOpen);
  };

  const handleSend = (text = inputValue) => {
    const cleanText = text.trim();
    if (!cleanText) return;

    playClick();
    const userMsg: AIMessage = { sender: "user", text: cleanText, timestamp: "Just now" };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsThinking(true);

    // Simulate AI thinking and reply matching rules
    setTimeout(() => {
      let reply = "Processing database query... Query resulted in ambiguous registers. Ask: 'recommend games', 'how to earn coins', or 'give match strategies'. 🤖";
      const q = cleanText.toLowerCase();

      if (q.includes("recommend") || q.includes("suggest") || q.includes("vault") || q.includes("play")) {
        reply = "Recommended Vault Games for your current spec:\n\n1. 🎮 *Neon Breakout*: Tests hand-eye precision tracking. Awards up to 150 Coins per tier.\n2. ⚔️ *Cyber-Match*: Re-wires speed visual memory. Best for rapid XP grinds.\n3. 👾 *Space Invaders*: Pure reflex-shield defense shooter. Beat alien grids to farm Coins!\n\nWhich one will you load, commander? 🛸";
      } else if (q.includes("coin") || q.includes("gem") || q.includes("economy") || q.includes("earn") || q.includes("shop")) {
        reply = "Pulixo Hub Token Economy Protocol:\n\n• 🪙 *Pulixo Coins*: Farmed by breaking records in Vault games, executing Daily Missions, or dominating Esports Tournaments.\n• 💎 *Pulixo Gems*: Rare crystal currency. Claimed through Daily streaks, level promotions, or high-tier mystery capsule crates.\n\nUse your tokens in the *Token Shop* tab to purchase avatar Frames, username effects, and custom badges. 💸✨";
      } else if (q.includes("tournament") || q.includes("esport") || q.includes("bracket")) {
        reply = "Esports Bracket Simulator Diagnostics:\n\nOpen the *Tournaments* tab to view the active *Cyberpunk Blitz Championship*. You can pay the 150 Coin registration fee to enter. Once filled, you will trigger automated tree bracket simulations. Dominate your matches to claim the 1000 Coin Grand Prize! 🏆🔥";
      } else if (q.includes("strategy") || q.includes("win") || q.includes("tip") || q.includes("hack")) {
        reply = "Tactical Combat Subroutines Loaded:\n\n• *Neon Breakout Tip*: Keep the paddle near the center. Don't chase corner bounces with heavy acceleration. Let the ball bounce off the walls to guide trajectory.\n• *Cyber-Match Tip*: Focus on quadrant memory. Match cards in groups of 4 rather than random cards.\n• *Space Invaders Tip*: Shoot the alien command ships first, and clear outer columns to decelerate the downward grid glide! 🛡️⚡";
      } else if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("status")) {
        reply = "Connection online. All subroutines at 100% capacity. Ready to guide your gameplay in the Pulixo Universe! 👾🚀";
      } else if (q.includes("who are you") || q.includes("your name") || q.includes("antigravity")) {
        reply = "I am PULIXO AI, an elite virtual intelligence engineered by the DeepMind collective. I coordinate player commanded networks and optimize matching algorithms in the Pulixo Gaming Hub! 🧠🛰️";
      }

      const aiMsg: AIMessage = { sender: "ai", text: reply, timestamp: "Just now" };
      setMessages(prev => [...prev, aiMsg]);
      setIsThinking(false);
      playTick();
    }, 1500);
  };

  const quickPrompts = [
    { text: "Recommend Games", icon: <Bot className="w-3.5 h-3.5" /> },
    { text: "Earn Coins & Gems", icon: <Cpu className="w-3.5 h-3.5" /> },
    { text: "Tournament Guide", icon: <Trophy className="w-3.5 h-3.5" /> },
    { text: "Win Strategies", icon: <Swords className="w-3.5 h-3.5" /> }
  ];

  return (
    <>
      {/* Floating AI orb activator button */}
      <button
        onClick={toggleOpen}
        onMouseEnter={playTick}
        className="fixed bottom-6 right-6 z-[9999] flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-violet-400 to-cyan-300 rounded-full border border-white/60 shadow-lg hover:scale-110 transition-all duration-300"
        title="Consult Pulixo AI"
        id="pulixo-ai-activator-btn"
      >
        <Bot className="w-6.5 h-6.5 text-violet-950" />
      </button>

      {/* Chat Sidebar Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white/95 border-l border-slate-200/80 backdrop-blur-xl z-[99999] shadow-2xl transform transition-transform duration-300 flex flex-col text-slate-800 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-400 to-cyan-300 p-[1px] shadow-sm">
              <div className="w-full h-full rounded-xl bg-white flex items-center justify-center border border-white">
                <Bot className="w-5.5 h-5.5 text-violet-500 animate-pulse" />
              </div>
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1 font-black text-sm tracking-widest text-violet-650">
                PULIXO_AI.01 <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
              </div>
              <div className="text-[10px] text-emerald-600 font-bold tracking-widest uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Connection Stable
              </div>
            </div>
          </div>
          <button
            onClick={toggleOpen}
            className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all shadow-inner"
            id="pulixo-ai-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Logs */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] p-3.5 rounded-2xl text-xs font-semibold leading-relaxed shadow-sm ${
                  m.sender === "user"
                    ? "clay-purple text-violet-955 rounded-tr-none border border-white/60"
                    : "clay-card bg-slate-50 border border-slate-200/80 rounded-tl-none shadow-inner"
                }`}
              >
                <div className="whitespace-pre-line text-left">{m.text}</div>
              </div>
            </div>
          ))}
          {isThinking && (
            <div className="flex justify-start">
              <div className="bg-slate-50 border border-slate-250 p-3.5 rounded-2xl rounded-tl-none text-cyan-650 text-xs font-bold tracking-widest uppercase flex items-center gap-2 shadow-inner">
                <Cpu className="w-4 h-4 animate-spin text-cyan-600" /> Computing matrices...
              </div>
            </div>
          )}
        </div>

        {/* Quick prompts tags */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/50">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2 text-left">
            Suggested Transmissions
          </div>
          <div className="grid grid-cols-2 gap-2">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p.text)}
                onMouseEnter={playTick}
                className="flex items-center justify-center gap-1.5 py-2 px-3 clay-card bg-white/60 border border-white/80 text-slate-500 hover:bg-slate-100 hover:text-slate-800 text-[10px] font-black tracking-wider transition-all shadow-sm rounded-xl"
              >
                {p.icon} {p.text}
              </button>
            ))}
          </div>
        </div>

        {/* Input Dock */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 bg-slate-50 border-t border-slate-200 flex gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Interrogate neural core..."
            className="clay-input flex-1 font-semibold text-xs py-3"
            id="pulixo-ai-input-field"
          />
          <button
            type="submit"
            className="w-12 h-12 clay-purple border border-white/60 rounded-xl flex items-center justify-center shadow-sm hover:scale-105 transition-all"
            id="pulixo-ai-send-btn"
          >
            <Send className="w-5 h-5 text-violet-955" />
          </button>
        </form>

      </div>
    </>
  );
};
