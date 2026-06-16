"use client";

import React, { useState, useEffect } from "react";
import { useGameHub } from "../context/GameHubContext";
import { playClick, playGlitch, playTick } from "../utils/audio";
import { Terminal, ShieldAlert, Cpu, Sparkles } from "lucide-react";

export const LandingExperience: React.FC = () => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    // Simulated load queue
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + step, 100);
      });
    }, 120);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleEnter = () => {
    playGlitch();
    playClick();
    setEntered(true);
    // Let the fade out complete before rendering full shell
    setTimeout(() => {
      if (typeof window !== "undefined") {
        localStorage.setItem("pulixo_entered", "true");
      }
    }, 800);
  };

  if (entered) return null;

  return (
    <div className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-gradient-to-tr from-sky-100 via-purple-100 to-pink-100 overflow-hidden">
      
      {/* Background decorative soft bubbles */}
      <div className="absolute top-12 left-12 w-64 h-64 bg-violet-300/30 rounded-full blur-2xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-12 right-12 w-80 h-80 bg-cyan-300/30 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-36 h-36 bg-pink-200/30 rounded-full blur-xl pointer-events-none animate-pulse" />

      {/* Volumetric Container */}
      <div className="relative z-10 flex flex-col items-center max-w-lg w-full px-6 text-center">
        
        {/* Top active capsule */}
        <div className="flex items-center gap-2 px-4 py-1.5 clay-pink text-pink-900 text-xs font-black tracking-widest uppercase mb-8 shadow-sm border border-white/60">
          <ShieldAlert className="w-3.5 h-3.5" /> PULIXO PROTOCOL ONLINE
        </div>

        {/* Brand Identity */}
        <div className="relative mb-6 select-none">
          <h1 
            className="text-6xl md:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-pink-400 to-cyan-400 uppercase drop-shadow-[0_4px_8px_rgba(0,0,0,0.05)]"
          >
            PULIXO
          </h1>
          <div className="absolute -bottom-2 right-0 bg-[#a5f3fc] text-[#083344] font-black text-[10px] px-3 py-1 tracking-widest rounded-full shadow-sm border border-white/60">
            GAMING HUB
          </div>
        </div>

        <p className="text-violet-650 text-sm font-extrabold tracking-widest uppercase mb-12">
          NEXT-GEN CLAYMORPHIC ESPORTS HUB
        </p>

        {/* Soft Volumetric Clay Panel */}
        <div className="w-full clay-card p-8 shadow-2xl border border-white/80">
          {loadingProgress < 100 ? (
            <div>
              <div className="flex justify-between items-center text-xs font-black text-violet-650 tracking-widest uppercase mb-3">
                <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 animate-spin" /> CALIBRATING SYSTEM...</span>
                <span>{loadingProgress}%</span>
              </div>
              
              {/* Progress bar */}
              <div className="w-full h-3.5 bg-slate-200/80 rounded-full overflow-hidden border border-white p-[1px] shadow-inner">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-violet-400 via-pink-300 to-cyan-300 transition-all duration-150 shadow-sm"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>

              {/* Console log feedback */}
              <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-650 font-medium text-left bg-slate-100/80 p-2.5 rounded-xl border border-slate-200/80">
                <Terminal className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                <span className="truncate">
                  {loadingProgress < 30 && "> Booting premium clay graphics..."}
                  {loadingProgress >= 30 && loadingProgress < 65 && "> Syncing local database and arcade assets..."}
                  {loadingProgress >= 65 && loadingProgress < 90 && "> Formatting user interface containers..."}
                  {loadingProgress >= 90 && "> Welcome. Press start to enter dashboard."}
                </span>
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
              <button
                onClick={handleEnter}
                onMouseEnter={playTick}
                className="w-full py-4 clay-purple text-violet-950 font-black rounded-2xl shadow-md transition-all uppercase tracking-widest flex items-center justify-center gap-2 border border-white/60"
                id="initiate-hub-btn"
              >
                <Sparkles className="w-5 h-5 text-violet-950 animate-bounce" /> ENTER HUB COMMAND <Sparkles className="w-5 h-5 text-violet-950 animate-bounce" />
              </button>
              
              <div className="mt-3 text-[9px] text-slate-500 font-bold tracking-widest uppercase">
                Secured Connection Established
              </div>
            </div>
          )}
        </div>

        {/* Footer aesthetic */}
        <div className="mt-16 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
          SYSTEM_ID: PULIXO_v3.5.0 // DESIGN: CLAYMORPHISM
        </div>

      </div>
    </div>
  );
};
