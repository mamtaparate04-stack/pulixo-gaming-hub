"use client";

import React from "react";
import { useGameHub } from "../../context/GameHubContext";
import { Award, Flame, Trophy, Play, Star, Users, Zap, Coins, Gem, Sparkles, ChevronRight, PlayCircle } from "lucide-react";
import { playClick, playGlow, playTick } from "../../utils/audio";

export const DashboardTab: React.FC = () => {
  const {
    profile,
    coins,
    claimDailyStreak,
    hasClaimedStreak,
    highScores,
    setActiveTab,
    startMatchmaking
  } = useGameHub();

  const xpPercent = Math.min((profile.xp / profile.xpToNextLevel) * 100, 100);

  const handleLaunch = () => {
    playClick();
    setActiveTab("vault");
  };

  const featuredGames = [
    {
      id: "fg1",
      name: "NEON BREAKOUT",
      desc: "Smash bricks in a soft pastel paddle arcade simulator. Awards high coins!",
      genre: "Arcade / Retro",
      players: 1420,
      rating: 4.8,
      image: "https://api.dicebear.com/7.x/shapes/svg?seed=breakout&backgroundColor=fecdd3",
      launchId: "Breakout" as const
    },
    {
      id: "fg2",
      name: "CYBER-MATCH",
      desc: "Neural training game. Pair speed memory cards under intense timers.",
      genre: "Brain / Reflex",
      players: 890,
      rating: 4.9,
      image: "https://api.dicebear.com/7.x/shapes/svg?seed=memory&backgroundColor=cffafe",
      launchId: "Memory Match" as const
    },
    {
      id: "fg3",
      name: "SPACE INVADERS",
      desc: "Defend networks from invaders shooting pixel cyber beams.",
      genre: "Arcade / Shooter",
      players: 2310,
      rating: 4.7,
      image: "https://api.dicebear.com/7.x/shapes/svg?seed=invaders&backgroundColor=fbcfe8",
      launchId: "Space Invaders" as const
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Welcome Header bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xs font-black tracking-widest text-violet-500 uppercase">
            Command Center Dashboard
          </h2>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 mt-1">
            WELCOME BACK,{" "}
            <span className={`inline-block ${
              profile.nameEffect === "rainbow" ? "text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-green-500 to-cyan-500 animate-pulse font-black" : 
              "text-violet-600"
            }`}>
              {profile.username}
            </span>
          </h1>
        </div>

        {/* Rapid matchmaking launcher */}
        <button
          onClick={() => {
            playClick();
            startMatchmaking("Arena PVP");
          }}
          onMouseEnter={playTick}
          className="px-6 py-3.5 clay-purple text-violet-950 font-black text-sm tracking-wider rounded-2xl shadow-sm border border-white/60 hover:scale-105 transition-all flex items-center gap-2"
          id="dash-quick-match-btn"
        >
          <Zap className="w-4 h-4 text-violet-950 animate-bounce" /> INSTANT PVP MATCHMAKING
        </button>
      </div>

      {/* Grid layouts: Player Command Center + Streak System */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* PLAYER COMMAND CENTER CARD (Main card) */}
        <div className="lg:col-span-2 relative p-6 rounded-3xl clay-card border border-white/80 shadow-lg flex flex-col md:flex-row gap-6 items-center md:items-start">
          
          {/* Active status bubble */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 clay-purple text-violet-950 text-[9px] font-black border border-white/60 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> COMMANDER ONLINE
          </div>

          {/* Avatar cosmetic frame wrapper */}
          <div className="relative shrink-0 mt-2">
            <div className={`w-28 h-28 rounded-full p-[3px] flex items-center justify-center ${
              profile.avatarFrame === "cyberpunk" ? "avatar-border-cyberpunk" :
              profile.avatarFrame === "matrix" ? "avatar-border-matrix" :
              profile.avatarFrame === "fire" ? "avatar-border-fire" :
              profile.avatarFrame === "rainbow" ? "avatar-border-rainbow" :
              "avatar-border-default"
            }`}>
              <div className="w-full h-full rounded-full bg-slate-100 overflow-hidden border border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.avatar} alt={profile.username} className="w-full h-full object-cover" />
              </div>
            </div>
            
            {/* Level bubble badge */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-3 py-1.5 clay-purple border border-white/60 rounded-full font-black text-xs text-violet-950 shadow-sm">
              LVL {profile.level}
            </div>
          </div>

          {/* Profile details */}
          <div className="flex-1 space-y-4 w-full text-center md:text-left mt-2">
            <div>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-2">
                <h2 className="text-xl font-black text-slate-800 tracking-wide">
                  {profile.username}
                </h2>
                <span className="px-2.5 py-0.5 clay-purple border border-white/60 text-violet-950 uppercase font-black tracking-widest text-[9px] shadow-sm">
                  {profile.title}
                </span>
              </div>
              <p className="text-slate-500 text-xs mt-1.5 max-w-md italic font-semibold">
                &ldquo;{profile.bio}&rdquo;
              </p>
            </div>

            {/* XP progress bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 tracking-wider">
                <span className="uppercase">XP STATUS</span>
                <span>{profile.xp} / {profile.xpToNextLevel} XP ({Math.floor(xpPercent)}%)</span>
              </div>
              <div className="w-full h-3.5 bg-slate-200/80 rounded-full p-[2px] border border-white shadow-inner">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 shadow-sm"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>

            {/* Micro stats showcases */}
            <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl clay-card border border-white/80 bg-white/40 text-center">
              <div>
                <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Trophies</div>
                <div className="text-sm font-black text-yellow-600 mt-0.5 flex items-center justify-center gap-1">
                  <Trophy className="w-3.5 h-3.5" /> {profile.trophies}
                </div>
              </div>
              <div>
                <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Wins</div>
                <div className="text-sm font-black text-cyan-600 mt-0.5 flex items-center justify-center gap-1">
                  <Award className="w-3.5 h-3.5" /> {profile.wins}
                </div>
              </div>
              <div>
                <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Playtime</div>
                <div className="text-sm font-black text-pink-600 mt-0.5 flex items-center justify-center gap-1">
                  <Play className="w-3.5 h-3.5 rotate-90" /> {profile.playtime}m
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* DAILY REWARD STREAK CARD */}
        <div className="p-6 rounded-3xl clay-card border border-white/80 shadow-lg flex flex-col justify-between relative">
          
          <div className="absolute top-4 right-4">
            <Flame className={`w-5 h-5 ${hasClaimedStreak ? "text-cyan-500 animate-bounce" : "text-slate-350"}`} />
          </div>

          <div className="space-y-2">
            <h2 className="text-[10px] font-black text-cyan-600 tracking-widest uppercase">
              REWARD ACCUMULATOR
            </h2>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">
              {profile.streak} DAY STREAK
            </h1>
            <p className="text-slate-500 text-xs font-semibold leading-relaxed">
              Login daily to claim bonus Coins and rare Gems. Keep the flame burning!
            </p>
          </div>

          {/* Daily streak rewards display */}
          <div className="my-5 clay-card bg-white/40 border border-white/80 p-3 flex justify-between items-center rounded-2xl">
            <div className="flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-yellow-600 animate-pulse" />
              <span className="text-[10px] text-slate-600 font-bold uppercase">STREAK:</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-yellow-600">+150</span>
              <Coins className="w-3.5 h-3.5 text-yellow-600" />
              <span className="text-xs font-black text-cyan-600">+2</span>
              <Gem className="w-3.5 h-3.5 text-cyan-650" />
            </div>
          </div>

          <button
            onClick={claimDailyStreak}
            disabled={hasClaimedStreak}
            onMouseEnter={playTick}
            className={`w-full py-3.5 rounded-2xl font-black text-xs tracking-wider transition-all duration-300 uppercase flex items-center justify-center gap-2 ${
              hasClaimedStreak
                ? "bg-slate-200/50 border border-slate-300 text-slate-400 cursor-not-allowed"
                : "clay-purple text-violet-950 border border-white/60 shadow-sm hover:scale-105"
            }`}
            id="dash-claim-streak-btn"
          >
            {hasClaimedStreak ? "STREAK COMPLETED" : "ACQUIRE STREAK REWARDS"}
          </button>

        </div>

      </div>

      {/* Featured Vault Games Title */}
      <div className="space-y-6">
        <div className="flex justify-between items-end border-b border-slate-200/60 pb-3">
          <h2 className="text-lg font-black tracking-wider text-slate-800 uppercase flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-pink-400" /> TRENDING GAME VAULT
          </h2>
          <button
            onClick={() => {
              playClick();
              setActiveTab("vault");
            }}
            onMouseEnter={playTick}
            className="text-xs font-black text-violet-655 hover:text-violet-800 transition-colors uppercase tracking-wider flex items-center gap-1"
            id="dash-view-all-games-btn"
          >
            ALL ARCHIVES <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Featured Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredGames.map((game) => (
            <div
              key={game.id}
              onClick={handleLaunch}
              onMouseEnter={() => {
                playTick();
                playGlow();
              }}
              className="group cursor-pointer rounded-3xl clay-card border border-white/80 p-5 flex flex-col justify-between gap-4 transition-all duration-350 hover:scale-105"
            >
              
              {/* Game image mockup */}
              <div className="relative h-28 w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 mb-2 z-10 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={game.image} alt={game.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-12 h-12 text-violet-500 drop-shadow-sm" />
                </div>
              </div>

              {/* Details */}
              <div className="space-y-1.5 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-black text-violet-950 tracking-widest uppercase clay-purple px-2 py-0.5 border border-white/60">
                    {game.genre}
                  </span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase flex items-center gap-0.5">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {game.rating}
                  </span>
                </div>

                <h3 className="text-md font-extrabold text-slate-850 tracking-wide uppercase group-hover:text-violet-650 transition-colors">
                  {game.name}
                </h3>
                
                <p className="text-slate-500 text-[11px] font-semibold leading-relaxed line-clamp-2">
                  {game.desc}
                </p>
              </div>

              {/* Card footer details */}
              <div className="flex justify-between items-center border-t border-slate-200/60 pt-3 relative z-10">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-cyan-600" /> {game.players} Active
                </span>
                
                <button
                  className="px-3.5 py-1.5 clay-purple text-violet-950 border border-white/60 text-[9px] font-black transition-all tracking-wider uppercase"
                >
                  PLAY GAME
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Recent Highscores & Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="p-5 rounded-3xl clay-card border border-white/80">
          <h3 className="text-xs font-black text-slate-800 tracking-widest uppercase mb-4 flex items-center gap-1.5">
            <Trophy className="w-4.5 h-4.5 text-yellow-500" /> HIGH SCORES LOGS
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 clay-card bg-white/50 border border-white/80 rounded-2xl">
              <span className="text-[11px] font-extrabold text-slate-600">Neon Breakout</span>
              <span className="text-xs font-black text-pink-650">{highScores.breakout} PTS</span>
            </div>
            <div className="flex justify-between items-center p-3 clay-card bg-white/50 border border-white/80 rounded-2xl">
              <span className="text-[11px] font-extrabold text-slate-600">Cyber-Match (Speed)</span>
              <span className="text-xs font-black text-cyan-650">{highScores.match}s</span>
            </div>
            <div className="flex justify-between items-center p-3 clay-card bg-white/50 border border-white/80 rounded-2xl">
              <span className="text-[11px] font-extrabold text-slate-600">Space Invaders CSS</span>
              <span className="text-xs font-black text-pink-650">{highScores.invaders} PTS</span>
            </div>
            <div className="flex justify-between items-center p-3 clay-card bg-white/50 border border-white/80 rounded-2xl">
              <span className="text-[11px] font-extrabold text-slate-600">Cyber-Pong Arena</span>
              <span className="text-xs font-black text-violet-650">{highScores.pong} PTS</span>
            </div>
            <div className="flex justify-between items-center p-3 clay-card bg-white/50 border border-white/80 rounded-2xl">
              <span className="text-[11px] font-extrabold text-slate-600">Cyber-Grid Tic-Tac-Toe</span>
              <span className="text-xs font-black text-emerald-650">{highScores.tictactoe > 0 ? "RECORDED" : "NO RECORD"}</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-3xl clay-card border border-white/80 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-black text-slate-800 tracking-widest uppercase mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5 text-pink-500" /> TOURNAMENT LEAGUE
            </h3>
            <p className="text-slate-500 text-xs font-semibold leading-relaxed mb-4">
              Enter the ultimate bracket championships in the Tournaments center. Register, join matches, and simulate results to win up to 1000 Pulixo Coins!
            </p>
          </div>
          <button
            onClick={() => {
              playClick();
              setActiveTab("tournaments");
            }}
            onMouseEnter={playTick}
            className="w-full py-3.5 clay-purple text-violet-950 border border-white/60 font-black text-xs tracking-widest uppercase transition-all"
            id="dash-enter-tourney-btn"
          >
            ENTER TOURNAMENT CENTER
          </button>
        </div>
      </div>

    </div>
  );
};
