"use client";

import React, { useState } from "react";
import { useGameHub } from "../../context/GameHubContext";
import { Trophy, Award, Clock, Target } from "lucide-react";
import { playClick, playTick } from "../../utils/audio";

export const LeaderboardTab: React.FC = () => {
  const { profile } = useGameHub();
  const [filter, setFilter] = useState<"all" | "weekly" | "daily">("all");

  const filterTab = (type: "all" | "weekly" | "daily") => {
    playClick();
    setFilter(type);
  };

  // Seeded mock users for rank list
  const seedRankList = [
    { rank: 1, name: "ByteVixen", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=ByteVixen", frame: "matrix", title: "Cyber-God", wins: 284, playtime: 3140, trophies: 840, xp: 9480 },
    { rank: 2, name: "NeoBlade", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=NeoBlade", frame: "fire", title: "Challenger", wins: 212, playtime: 2450, trophies: 690, xp: 7540 },
    { rank: 3, name: "AeroStrike", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=AeroStrike", frame: "cyberpunk", title: "Pro Gamer", wins: 189, playtime: 1980, trophies: 580, xp: 6120 },
    { rank: 4, name: "VoltSpark", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=VoltSpark", frame: "none", title: "Pro Gamer", wins: 124, playtime: 1450, trophies: 410, xp: 4890 },
    { rank: 5, name: "ZeroCool", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=ZeroCool", frame: "none", title: "Challenger", wins: 98, playtime: 1120, trophies: 320, xp: 3980 },
    { rank: 6, name: "ShadowBot", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=ShadowBot", frame: "none", title: "Initiate", wins: 76, playtime: 870, trophies: 240, xp: 2890 },
    { rank: 7, name: "L33tGamer", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=L33tGamer", frame: "none", title: "Initiate", wins: 54, playtime: 640, trophies: 180, xp: 1950 }
  ];

  // Insert player into rank list based on trophies
  const playerRankItem = {
    rank: 8,
    name: `${profile.username} (YOU)`,
    avatar: profile.avatar,
    frame: profile.avatarFrame,
    title: profile.title,
    wins: profile.wins,
    playtime: profile.playtime,
    trophies: profile.trophies,
    xp: profile.level * 450 + profile.xp
  };

  const finalRankList = [...seedRankList, playerRankItem].sort((a, b) => b.trophies - a.trophies);
  // Re-map ranks after sort
  finalRankList.forEach((item, idx) => {
    item.rank = idx + 1;
  });

  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xs font-black tracking-widest text-violet-500 uppercase">
            Global Leaderboards
          </h2>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 mt-1">
            ESPORTS RANK LADDER
          </h1>
          <p className="text-slate-500 text-sm mt-2 max-w-2xl font-semibold">
            Review the highest performing operations in the Pulixo Gaming Hub. Beat games, register high scores, unlock trophies, and climb to the top of the Cyber-God ranks!
          </p>
        </div>

        {/* Filters bar */}
        <div className="flex gap-2 p-1.5 rounded-2xl clay-card border border-white/80 font-semibold text-xs shadow-sm bg-white/60">
          <button
            onClick={() => filterTab("all")}
            className={`px-4 py-2 rounded-xl font-black transition-all ${
              filter === "all"
                ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            ALL-TIME
          </button>
          <button
            onClick={() => filterTab("weekly")}
            className={`px-4 py-2 rounded-xl font-black transition-all ${
              filter === "weekly"
                ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            WEEKLY
          </button>
          <button
            onClick={() => filterTab("daily")}
            className={`px-4 py-2 rounded-xl font-black transition-all ${
              filter === "daily"
                ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            DAILY
          </button>
        </div>
      </div>

      {/* TOP 3 PODIUM HERO AWARDS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 items-end">
        {finalRankList.slice(0, 3).map((u) => {
          const isUser = u.name.includes("YOU");
          
          return (
            <div
              key={u.rank}
              className={`p-6 rounded-3xl relative flex flex-col items-center justify-between text-center overflow-hidden border shadow-lg transition-all duration-300 ${
                u.rank === 1
                  ? "bg-yellow-50/80 border-yellow-300 h-96 shadow-xl md:order-2"
                  : u.rank === 2
                  ? "bg-slate-50/80 border-slate-350 h-80 shadow-lg md:order-1"
                  : "bg-amber-50/60 border-amber-250 h-72 shadow-lg md:order-3"
              }`}
            >
              
              {/* Medal Indicator Badge */}
              <div className="absolute top-4 left-4">
                <span className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-xs border shadow-sm ${
                  u.rank === 1 ? "clay-yellow text-amber-955 border border-white/60 font-black shadow-sm" :
                  u.rank === 2 ? "clay-card bg-slate-200 text-slate-700 border border-slate-300" :
                  "clay-card bg-amber-100 text-amber-700 border border-amber-300"
                }`}>
                  #{u.rank}
                </span>
              </div>

              <div className="space-y-4 pt-6">
                
                {/* Avatar Frame visualizer */}
                <div className={`w-20 h-20 rounded-full p-[2.5px] mx-auto flex items-center justify-center ${
                  u.frame === "cyberpunk" ? "avatar-border-cyberpunk" :
                  u.frame === "matrix" ? "avatar-border-matrix" :
                  u.frame === "fire" ? "avatar-border-fire" :
                  u.frame === "rainbow" ? "avatar-border-rainbow" :
                  "avatar-border-default"
                }`}>
                  <div className="w-full h-full rounded-full bg-slate-100 overflow-hidden border border-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={u.avatar} alt={u.name} className="w-full h-full object-cover" />
                  </div>
                </div>

                <div>
                  <h3 className={`text-md font-black tracking-wide uppercase ${isUser ? "text-pink-600 font-extrabold" : "text-slate-800"}`}>
                    {u.name}
                  </h3>
                  <span className="px-2.5 py-0.5 clay-purple border border-white/60 text-violet-955 uppercase font-black tracking-widest text-[9px] shadow-sm block w-max mx-auto mt-1">
                    {u.title}
                  </span>
                </div>

              </div>

              {/* Stats showcase panel */}
              <div className="w-full grid grid-cols-2 gap-2 p-3 rounded-2xl clay-card border border-white/80 bg-white/40 text-center text-xs mt-4">
                <div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Trophies</div>
                  <div className="text-sm font-black text-yellow-600 mt-0.5 flex items-center justify-center gap-0.5">
                    <Trophy className="w-3.5 h-3.5" /> {u.trophies}
                  </div>
                </div>
                <div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Wins</div>
                  <div className="text-sm font-black text-cyan-650 mt-0.5 flex items-center justify-center gap-0.5">
                    <Award className="w-3.5 h-3.5" /> {u.wins}
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* LADDER DETAIL LIST (Ranks 4+) */}
      <div className="p-5 rounded-3xl clay-card border border-white/80 overflow-hidden shadow-lg">
        <h3 className="text-xs font-black text-slate-800 tracking-widest uppercase mb-4 flex items-center gap-1.5">
          <Target className="w-4.5 h-4.5 text-cyan-600" /> FULL LADDER GRID REGISTER
        </h3>

        {/* Responsive Table header */}
        <div className="grid grid-cols-12 px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl font-bold text-[10px] text-slate-500 tracking-wider uppercase mb-3 shadow-inner">
          <div className="col-span-1 text-center">Rank</div>
          <div className="col-span-4 pl-2">Cyber Athlete</div>
          <div className="col-span-2 text-center">Wins</div>
          <div className="col-span-2 text-center">Playtime</div>
          <div className="col-span-3 text-right">Trophies</div>
        </div>

        {/* Scroll list */}
        <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1 scrollbar-thin">
          {finalRankList.slice(3).map((u) => {
            const isUser = u.name.includes("YOU");
            
            return (
              <div
                key={u.rank}
                onMouseEnter={playTick}
                className={`grid grid-cols-12 items-center px-4 py-3.5 rounded-2xl border text-xs transition-all duration-300 ${
                  isUser
                    ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                    : "clay-card bg-white/40 border border-white/60 hover:bg-slate-50"
                }`}
              >
                
                {/* Rank */}
                <div className="col-span-1 text-center font-black text-slate-500">
                  #{u.rank}
                </div>

                {/* Athlete name + Frame */}
                <div className="col-span-4 pl-2 flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full p-[1.5px] flex items-center justify-center shrink-0 ${
                    u.frame === "cyberpunk" ? "avatar-border-cyberpunk" :
                    u.frame === "matrix" ? "avatar-border-matrix" :
                    u.frame === "fire" ? "avatar-border-fire" :
                    u.frame === "rainbow" ? "avatar-border-rainbow" :
                    "avatar-border-default"
                  }`}>
                    <div className="w-full h-full rounded-full bg-slate-100 overflow-hidden border border-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={u.avatar} alt={u.name} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="truncate text-left">
                    <h4 className={`font-black tracking-wide uppercase truncate ${isUser ? "text-pink-600 font-extrabold" : "text-slate-800"}`}>
                      {u.name}
                    </h4>
                    <span className="text-[8px] text-slate-500 font-bold tracking-widest uppercase truncate block mt-0.5">
                      {u.title}
                    </span>
                  </div>
                </div>

                {/* Wins */}
                <div className="col-span-2 text-center font-black text-cyan-650">
                  {u.wins} W
                </div>

                {/* Playtime */}
                <div className="col-span-2 text-center text-slate-550 font-bold flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" /> {u.playtime}m
                </div>

                {/* Trophies */}
                <div className="col-span-3 text-right font-black text-yellow-600 flex items-center justify-end gap-1.5">
                  {u.trophies} <Trophy className="w-4 h-4 text-yellow-500 shrink-0" />
                </div>

              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
