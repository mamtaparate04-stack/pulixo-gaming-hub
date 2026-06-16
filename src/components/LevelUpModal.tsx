"use client";

import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { Award, Coins, Gem, Sparkles } from "lucide-react";
import { useGameHub } from "../context/GameHubContext";

export const LevelUpModal: React.FC = () => {
  const { levelUpAlert, dismissLevelUpAlert } = useGameHub();

  useEffect(() => {
    if (levelUpAlert?.show) {
      // Explode confetti on Level Up!
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#c4b5fd", "#a5f3fc", "#fbcfe8"]
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#c4b5fd", "#a5f3fc", "#fbcfe8"]
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      
      frame();
    }
  }, [levelUpAlert]);

  if (!levelUpAlert?.show) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-slate-900/40 backdrop-blur-md text-slate-800">
      <div className="relative max-w-md w-full mx-4 p-8 rounded-3xl clay-card border border-white/80 text-center shadow-2xl animate-scale-up">
        
        {/* Volumetric badge icon */}
        <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-tr from-violet-400 via-pink-300 to-cyan-300 flex items-center justify-center p-[1px] shadow-sm mb-6">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center border border-white">
            <Award className="w-12 h-12 text-pink-500 animate-bounce" />
          </div>
        </div>

        <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-pink-400 to-cyan-400 tracking-wider mb-2 uppercase">
          Rank Promoted
        </h1>
        
        <p className="text-slate-500 font-semibold mb-6">
          Your cyber implants have been upgraded. New rank achieved!
        </p>

        {/* Level comparison */}
        <div className="flex items-center justify-center gap-6 mb-8 font-extrabold text-xs">
          <div className="px-4 py-2 rounded-xl clay-card bg-slate-100 border border-slate-200 text-slate-400 font-bold">
            LVL {levelUpAlert.oldLevel}
          </div>
          <div className="text-pink-500 text-3xl font-bold animate-pulse">➜</div>
          <div className="px-5 py-3 rounded-2xl clay-purple border border-white/60 text-violet-955 text-lg font-black shadow-sm">
            LVL {levelUpAlert.newLevel}
          </div>
        </div>

        {/* Unlocked rewards list */}
        <div className="clay-card bg-white/40 border border-white/80 p-4 mb-8">
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 flex items-center justify-center gap-1.5 border-b border-slate-100 pb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600 animate-spin" /> Promoted Perks Unlocked <Sparkles className="w-3.5 h-3.5 text-cyan-600 animate-spin" />
          </div>
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="flex items-center gap-2.5 clay-card bg-white/60 p-2.5 border border-white/60 shadow-sm rounded-xl">
              <div className="w-8 h-8 rounded-xl bg-yellow-100 border border-yellow-250 flex items-center justify-center">
                <Coins className="w-4.5 h-4.5 text-yellow-600 animate-pulse" />
              </div>
              <div>
                <div className="text-[9px] text-slate-400 font-bold uppercase">Coins</div>
                <div className="text-sm font-black text-yellow-600">+150</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 clay-card bg-white/60 p-2.5 border border-white/60 shadow-sm rounded-xl">
              <div className="w-8 h-8 rounded-xl bg-cyan-100 border border-cyan-250 flex items-center justify-center">
                <Gem className="w-4.5 h-4.5 text-cyan-600 animate-pulse" />
              </div>
              <div>
                <div className="text-[9px] text-slate-400 font-bold uppercase">Gems</div>
                <div className="text-sm font-black text-cyan-650">+5</div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={dismissLevelUpAlert}
          className="w-full py-3.5 clay-purple text-violet-955 border border-white/60 font-black rounded-2xl shadow-sm transition-all uppercase tracking-widest"
          id="lvl-up-dismiss-btn"
        >
          ACQUIRE REWARDS
        </button>

      </div>
    </div>
  );
};
