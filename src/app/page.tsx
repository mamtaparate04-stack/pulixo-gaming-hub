"use client";

import React, { useState, useEffect } from "react";
import { useGameHub } from "../context/GameHubContext";
import { LandingExperience } from "../components/LandingExperience";
import { SoundMuteToggle } from "../components/SoundMuteToggle";
import { PulixoAI } from "../components/PulixoAI";
import { playClick, playCoin, playGlow, playTick } from "../utils/audio";
import {
  LayoutDashboard,
  Gamepad2,
  Radio,
  MessageSquare,
  Trophy,
  Coins,
  Gem,
  Sparkles,
  User,
  Crown,
  Gift,
  Zap,
  X,
  BadgeCheck,
  Check
} from "lucide-react";

// Tab imports
import { DashboardTab } from "../components/tabs/DashboardTab";
import { GameVaultTab } from "../components/tabs/GameVaultTab";
import { ArenaTab } from "../components/tabs/ArenaTab";
import { SocialTab } from "../components/tabs/SocialTab";
import { LeaderboardTab } from "../components/tabs/LeaderboardTab";
import { TokenShopTab } from "../components/tabs/TokenShopTab";
import { TournamentsTab } from "../components/tabs/TournamentsTab";
import { ProfileTab } from "../components/tabs/ProfileTab";

export default function Home() {
  const {
    profile,
    coins,
    gems,
    activeTab,
    setActiveTab,
    dailyMissions,
    claimMissionReward,
    lastSpinTime,
    spinWheel,
    openMysteryBox,
    openLuckyDraw
  } = useGameHub();

  const [hasEntered, setHasEntered] = useState(false);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinRotation, setSpinRotation] = useState(0);
  const [rewardsAlert, setRewardsAlert] = useState<{ show: boolean; text: string; sub: string } | null>(null);

  // Check if player has already entered landing experience today
  useEffect(() => {
    if (typeof window !== "undefined") {
      const entered = localStorage.getItem("pulixo_entered");
      if (entered === "true") {
        setHasEntered(true);
      }
    }
  }, []);

  const handleTabChange = (tab: string) => {
    playClick();
    setActiveTab(tab);
  };

  const toggleRewardsModal = () => {
    playClick();
    setShowRewardsModal(!showRewardsModal);
  };

  // Spin wheel controller
  const handleSpinWheel = () => {
    if (isSpinning) return;
    
    // Check daily lockout (24 hours cooldown)
    if (lastSpinTime) {
      const hoursSinceSpin = (Date.now() - new Date(lastSpinTime).getTime()) / (1000 * 60 * 60);
      if (hoursSinceSpin < 24) {
        alert("Daily spin is cooling down! Resets in 24 hours.");
        return;
      }
    }

    playClick();
    setIsSpinning(true);
    
    // Animate rotation degrees
    const extraRot = Math.floor(Math.random() * 360) + 1440;
    setSpinRotation(prev => prev + extraRot);

    // Conclude spin
    setTimeout(() => {
      setIsSpinning(false);
      const chosen = spinWheel();
      
      setRewardsAlert({
        show: true,
        text: `ACQUIRED: ${chosen.label.toUpperCase()}!`,
        sub: "Tokens and perks successfully transferred to your local wallet."
      });
      playCoin();
    }, 4500);
  };

  const handleOpenMysteryChest = () => {
    playClick();
    if (coins < 100) {
      alert("Unlocking the mystery capsule requires 100 Pulixo Coins.");
      return;
    }
    const chest = openMysteryBox();
    setRewardsAlert({
      show: true,
      text: `Capsule Unlocked: ${chest.label.toUpperCase()}!`,
      sub: `Perks awarded: +${chest.coins} Coins and +${chest.gems} Gems!`
    });
    playCoin();
  };

  const handleLuckyDraw = () => {
    playClick();
    if (gems < 5) {
      alert("Lucky Draw requires 5 Pulixo Gems credit.");
      return;
    }
    const reward = openLuckyDraw();
    setRewardsAlert({
      show: true,
      text: `Draw Victory: '${reward.label.toUpperCase()}' Badge Unlocked!`,
      sub: `Quality index score: ${reward.rating}%. Equipped automatically in your settings.`
    });
    playCoin();
  };

  // Nav list configurations
  const sideNavItems = [
    { id: "dashboard", name: "Command Center", icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: "vault", name: "Game Vault", icon: <Gamepad2 className="w-5 h-5" /> },
    { id: "arena", name: "Esports Arena", icon: <Radio className="w-5 h-5" /> },
    { id: "social", name: "Social Portal", icon: <MessageSquare className="w-5 h-5" /> },
    { id: "leaderboard", name: "Global Ladder", icon: <Trophy className="w-5 h-5" /> },
    { id: "shop", name: "Token Shop", icon: <Crown className="w-5 h-5" /> },
    { id: "tournaments", name: "Esports Brackets", icon: <Zap className="w-5 h-5" /> },
    { id: "profile", name: "Dossier Profile", icon: <User className="w-5 h-5" /> }
  ];

  return (
    <div className="relative min-h-screen flex flex-col z-10 bg-transparent">
      
      {/* Dynamic cinematic entrance */}
      {!hasEntered && <LandingExperience />}

      {/* Premium layout structure shell */}
      <div className="flex-grow flex flex-col md:flex-row min-h-screen">
        
        {/* LEFT FLOATING SIDEBAR NAVIGATION */}
        <aside className="w-full md:w-64 md:h-[calc(100vh-32px)] md:sticky md:top-4 shrink-0 flex flex-col justify-between z-40 p-5 m-4 md:mr-0 clay-card border border-white/60">
          
          <div className="space-y-6">
            
            {/* Soft Clay Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-400 via-pink-300 to-cyan-300 p-[1px] shadow-sm">
                <div className="w-full h-full rounded-xl bg-white flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-violet-500 animate-pulse" />
                </div>
              </div>
              <div>
                <h1 className="text-lg font-black tracking-wider text-slate-800 uppercase">
                  PULIXO
                </h1>
                <span className="text-[9px] text-violet-500 font-extrabold tracking-widest uppercase block">
                  GAMING HUB
                </span>
              </div>
            </div>

            {/* Sidebar selection tabs */}
            <nav className="space-y-1 text-xs">
              {sideNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  onMouseEnter={playTick}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all duration-300 font-extrabold ${
                    activeTab === item.id
                      ? "clay-purple text-violet-950 shadow-sm border border-white/60"
                      : "bg-transparent border-transparent text-slate-650 hover:text-slate-850 hover:bg-slate-200/50"
                  }`}
                  id={`side-nav-btn-${item.id}`}
                >
                  <span className={activeTab === item.id ? "text-violet-950" : "text-slate-500"}>
                    {item.icon}
                  </span>
                  <span className="uppercase tracking-wider text-left">{item.name}</span>
                </button>
              ))}
            </nav>

          </div>

          {/* Footer controls & dossier banner */}
          <div className="mt-8 pt-4 border-t border-slate-200/80 space-y-4">
            <div className="flex items-center gap-3">
              
              {/* Mini avatar */}
              <div className={`w-10 h-10 rounded-full p-[1.5px] shrink-0 ${
                profile.avatarFrame === "cyberpunk" ? "avatar-border-cyberpunk" :
                profile.avatarFrame === "matrix" ? "avatar-border-matrix" :
                profile.avatarFrame === "fire" ? "avatar-border-fire" :
                profile.avatarFrame === "rainbow" ? "avatar-border-rainbow" :
                "avatar-border-default"
              }`}>
                <div className="w-full h-full rounded-full bg-slate-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={profile.avatar} alt={profile.username} className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="truncate">
                <h4 className="text-xs font-black text-slate-800 truncate">
                  {profile.username}
                </h4>
                <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest truncate block">
                  LVL {profile.level} {profile.title}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center text-[9px] font-bold text-slate-500">
              <span>HUB SECURED</span>
              <SoundMuteToggle />
            </div>
          </div>

        </aside>

        {/* MASTER RIGHT CONTENT SHELL VIEWPORT */}
        <div className="flex-1 flex flex-col min-h-screen relative z-10 overflow-x-hidden">
          
          {/* HEADER MAIN STATUS FLOATING BAR */}
          <header className="p-4 m-4 mb-2 clay-card border border-white/60 z-30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
            
            {/* Left XP bar monitor */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="px-4 py-2.5 clay-purple text-violet-950 font-black text-xs rounded-xl shadow-sm border border-white/60 shrink-0">
                LVL {profile.level}
              </div>
              <div className="flex-grow sm:w-44 space-y-1">
                <div className="flex justify-between text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  <span>EXP progress</span>
                  <span>{Math.floor((profile.xp / profile.xpToNextLevel) * 100)}%</span>
                </div>
                <div className="w-full h-3 bg-slate-200/80 rounded-full p-[1px] border border-white shadow-inner">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 shadow-sm"
                    style={{ width: `${Math.min((profile.xp / profile.xpToNextLevel) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right currency wallets + Daily spinning activator */}
            <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
              
              {/* Daily Spinner activator */}
              <button
                onClick={toggleRewardsModal}
                onMouseEnter={playTick}
                className="px-4 py-2.5 clay-pink hover:scale-105 transition-all text-pink-950 font-black text-xs tracking-wider rounded-xl shadow-sm border border-white/60 uppercase flex items-center gap-1.5"
                id="header-daily-spin-btn"
              >
                <Gift className="w-4 h-4 text-pink-950" /> SPIN WHEEL
              </button>

              <div className="flex items-center gap-2">
                {/* Coins Wallet */}
                <div className="flex items-center gap-1.5 px-3.5 py-2.5 clay-card border border-white/60 hover:scale-100 hover:transform-none shadow-sm rounded-xl">
                  <Coins className="w-4 h-4 text-yellow-600 animate-pulse shrink-0" />
                  <span className="text-xs font-black text-yellow-700">
                    {coins}
                  </span>
                </div>

                {/* Gems Wallet */}
                <div className="flex items-center gap-1.5 px-3.5 py-2.5 clay-card border border-white/60 hover:scale-100 hover:transform-none shadow-sm rounded-xl">
                  <Gem className="w-4 h-4 text-cyan-600 animate-pulse shrink-0" />
                  <span className="text-xs font-black text-cyan-700">
                    {gems}
                  </span>
                </div>
              </div>

            </div>

          </header>

          {/* DOCK CONTENT VIEWPORTS */}
          <div className="flex-grow p-4 md:p-6 max-w-6xl w-full mx-auto relative z-20 overflow-y-auto max-h-[calc(100vh-100px)] scrollbar-thin">
            {activeTab === "dashboard" && <DashboardTab />}
            {activeTab === "vault" && <GameVaultTab />}
            {activeTab === "arena" && <ArenaTab />}
            {activeTab === "social" && <SocialTab />}
            {activeTab === "leaderboard" && <LeaderboardTab />}
            {activeTab === "shop" && <TokenShopTab />}
            {activeTab === "tournaments" && <TournamentsTab />}
            {activeTab === "profile" && <ProfileTab />}
          </div>

        </div>

      </div>

      {/* Floating AI Chat core activator */}
      <PulixoAI />

      {/* DAILY SPIN WHEEL & REWARDS MODAL */}
      {showRewardsModal && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-slate-900/40 backdrop-blur-md">
          <div className="relative max-w-4xl w-full mx-4 p-6 rounded-3xl clay-card border border-white/80 shadow-2xl flex flex-col md:flex-row gap-8 max-h-[90vh] overflow-y-auto">
            
            {/* Interactive svg spinner */}
            <div className="flex-1 flex flex-col items-center justify-center relative space-y-4 mt-4">
              
              {/* Spinner dial indicator */}
              <div className="absolute top-1 z-30 text-pink-500 animate-bounce text-3xl font-black rotate-180">
                ▼
              </div>

              {/* Wheel circle */}
              <div 
                className="w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-white/80 relative overflow-hidden transition-all duration-[4500ms] shadow-lg"
                style={{
                  transform: `rotate(${spinRotation}deg)`,
                  transitionTimingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)",
                  backgroundImage: "conic-gradient(from 0deg, #fbcfe8 0deg 60deg, #c4b5fd 60deg 120deg, #a5f3fc 120deg 180deg, #a7f3d0 180deg 240deg, #fef08a 240deg 300deg, #fbcfe8 300deg 360deg)"
                }}
                id="spin-wheel-circle-svg"
              >
                
                {/* SVG text indicators overlay */}
                <div className="absolute inset-0 flex items-center justify-center font-black text-[10px] text-violet-950">
                  <div className="absolute rotate-[30deg] translate-y-[-100px] tracking-widest uppercase">100 Coins</div>
                  <div className="absolute rotate-[90deg] translate-y-[-100px] tracking-widest uppercase">3 Gems</div>
                  <div className="absolute rotate-[150deg] translate-y-[-100px] tracking-widest uppercase">500 Coins</div>
                  <div className="absolute rotate-[210deg] translate-y-[-100px] tracking-widest uppercase">10 Gems</div>
                  <div className="absolute rotate-[270deg] translate-y-[-100px] tracking-widest uppercase">Badge!</div>
                  <div className="absolute rotate-[330deg] translate-y-[-100px] tracking-widest uppercase">250 Coins</div>
                </div>

              </div>

              <button
                onClick={handleSpinWheel}
                disabled={isSpinning}
                onMouseEnter={playTick}
                className={`px-8 py-3.5 clay-pink text-pink-950 border border-white/60 font-black rounded-2xl shadow-sm transition-all uppercase tracking-widest text-xs ${
                  isSpinning ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
                }`}
                id="rewards-spin-wheel-btn"
              >
                {isSpinning ? "SPINNING WHEEL..." : "SPIN DAILY WHEEL"}
              </button>

              <div className="text-[10px] text-slate-500 font-bold tracking-widest uppercase text-center mt-1">
                24H COOLDOWN TIMER ACTIVE
              </div>
            </div>

            {/* Daily Chests & Daily Missions checklist */}
            <div className="flex-1 space-y-6 flex flex-col justify-between">
              
              <div className="flex justify-between items-center border-b border-slate-200/80 pb-3">
                <h3 className="text-md font-black tracking-widest text-slate-800 uppercase flex items-center gap-1.5">
                  <Gift className="w-5 h-5 text-violet-500" /> DAILY REWARDS ARCHIVES
                </h3>
                <button
                  onClick={toggleRewardsModal}
                  className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all shadow-inner"
                  id="rewards-close-modal-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Capsule chests buys */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                
                {/* Coin chest capsule */}
                <div className="p-4 clay-card bg-white/60 border border-white/80 rounded-2xl space-y-2 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Mystery Box</span>
                    <Coins className="w-4 h-4 text-yellow-600" />
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    Unlock capsule for high coins and gems!
                  </p>
                  <button
                    onClick={handleOpenMysteryChest}
                    className="w-full py-2.5 clay-yellow text-amber-950 font-black rounded-xl border border-white/60 transition-all text-[10px]"
                  >
                    100 COINS
                  </button>
                </div>

                {/* Gems chest capsule */}
                <div className="p-4 clay-card bg-white/60 border border-white/80 rounded-2xl space-y-2 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Lucky Draw</span>
                    <Gem className="w-4 h-4 text-cyan-600" />
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    Win exclusive badges & rating scores!
                  </p>
                  <button
                    onClick={handleLuckyDraw}
                    className="w-full py-2.5 clay-cyan text-cyan-950 font-black rounded-xl border border-white/60 transition-all text-[10px]"
                  >
                    5 GEMS
                  </button>
                </div>

              </div>

              {/* Daily Missions checklist */}
              <div className="space-y-3">
                <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest border-b border-slate-200/80 pb-2">
                  Daily Neural Missions
                </div>
                
                <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1 scrollbar-thin text-xs font-semibold">
                  {dailyMissions.map((m) => (
                    <div key={m.id} className="flex justify-between items-center p-3 clay-card bg-white/50 border border-white/80 rounded-2xl">
                      <div className="space-y-0.5 max-w-[70%]">
                        <p className={`font-extrabold text-slate-700 leading-tight ${m.completed ? "line-through text-slate-400" : ""}`}>
                          {m.text}
                        </p>
                        <div className="text-[9px] text-slate-400 font-bold">
                          Progress: {m.current} / {m.target} // +{m.rewardCoins} Coins
                        </div>
                      </div>
                      
                      {m.claimed ? (
                        <span className="text-[9px] font-black text-slate-450 uppercase tracking-widest mr-1">CLAIMED</span>
                      ) : m.completed ? (
                        <button
                          onClick={() => claimMissionReward(m.id)}
                          className="px-3 py-1.5 clay-yellow text-amber-950 font-black text-[9px] rounded-lg shadow-sm border border-white/60 animate-pulse uppercase tracking-wider"
                        >
                          CLAIM
                        </button>
                      ) : (
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mr-1">LOCKED</span>
                      )}

                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* FLOAT SUCCESS ALERT REVEALS OVERLAY */}
      {rewardsAlert?.show && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-slate-900/40 backdrop-blur-md">
          <div className="relative max-w-sm w-full mx-4 p-6 rounded-3xl clay-card border border-white/80 text-center shadow-2xl animate-scale-up">
            
            <h2 className="text-xl font-black text-cyan-600 uppercase tracking-wider mb-2">
              REWARD UNLOCKED!
            </h2>
            <p className="text-md font-extrabold text-slate-800 uppercase mt-4">
              {rewardsAlert.text}
            </p>
            <p className="text-slate-500 text-xs mt-2 leading-relaxed font-semibold">
              {rewardsAlert.sub}
            </p>

            <button
              onClick={() => setRewardsAlert(null)}
              className="w-full mt-6 py-3.5 clay-purple text-violet-950 border border-white/60 font-black rounded-2xl shadow-sm transition-all"
              id="rewards-alert-dismiss-btn"
            >
              CONFIRM TRANSFER
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
