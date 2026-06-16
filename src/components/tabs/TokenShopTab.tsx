"use client";

import React, { useState } from "react";
import { useGameHub, ShopItem } from "../../context/GameHubContext";
import { Coins, Gem, Palette, Crown, BadgeCheck, Check } from "lucide-react";
import { playClick, playTick } from "../../utils/audio";

export const TokenShopTab: React.FC = () => {
  const {
    coins,
    gems,
    ownedFrames,
    ownedEffects,
    ownedBadges,
    purchaseItem
  } = useGameHub();

  const [activeCategory, setActiveCategory] = useState<"frame" | "effect" | "badge">("frame");

  const filterCategory = (cat: "frame" | "effect" | "badge") => {
    playClick();
    setActiveCategory(cat);
  };

  // Virtual catalog items
  const shopCatalog: ShopItem[] = [
    // Frames
    { id: "sf1", name: "Cyber Matrix Frame", type: "frame", price: 300, currency: "coins", description: "Enfold your avatar in a moving code-green vertical matrix grid.", value: "matrix" },
    { id: "sf2", name: "Solar Obsidian Frame", type: "frame", price: 450, currency: "coins", description: "A high-frequency blazing obsidian flame effect that wraps around your profile.", value: "fire" },
    { id: "sf3", name: "Rainbow Spectrum Frame", type: "frame", price: 15, currency: "gems", description: "The ultimate luxury cosmic flow cycling smoothly through 7 neon colors.", value: "rainbow" },
    { id: "sf4", name: "Futuristic Glitch Frame", type: "frame", price: 200, currency: "coins", description: "Flickering electric blue and cyberpunk pink visual glitches.", value: "cyberpunk" },
    
    // Effects
    { id: "se1", name: "Glitch Username Effect", type: "effect", price: 250, currency: "coins", description: "Attach continuous CRT visual chromatic splitting to your name in dashboards.", value: "glitch" },
    { id: "se2", name: "Rainbow Username Flow", type: "effect", price: 10, currency: "gems", description: "Converts your nickname text into an active sliding neon gradient prism.", value: "rainbow" },

    // Badges
    { id: "sb1", name: "Cyber-God Badge Title", type: "badge", price: 500, currency: "coins", description: "Instantly unlock the ultimate elite badge title displayed next to your rank.", value: "Cyber-God" },
    { id: "sb2", name: "Challenger Badge Title", type: "badge", price: 250, currency: "coins", description: "A high-contrast badge establishing your arena capabilities.", value: "Challenger" },
    { id: "sb3", name: "Pro Gamer Badge Title", type: "badge", price: 150, currency: "coins", description: "Secure the standard competitive gamer badge title card.", value: "Pro Gamer" }
  ];

  const handlePurchase = (item: ShopItem) => {
    playClick();
    
    // Verify already owned
    const isOwned = 
      (item.type === "frame" && ownedFrames.includes(item.value)) ||
      (item.type === "effect" && ownedEffects.includes(item.value)) ||
      (item.type === "badge" && ownedBadges.includes(item.value));

    if (isOwned) {
      alert(`Access denied. You already own '${item.name}'.`);
      return;
    }

    const success = purchaseItem(item);
    if (success) {
      alert(`Registry approved! Unlocked and automatically equipped cosmetic: '${item.name}'! 🪙✨`);
    } else {
      alert(`Deduction failed! Insufficient ${item.currency === "coins" ? "Pulixo Coins" : "Pulixo Gems"} wallet balances.`);
    }
  };

  const filteredItems = shopCatalog.filter(i => i.type === activeCategory);

  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xs font-black tracking-widest text-violet-500 uppercase">
            Platform Economy Store
          </h2>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 mt-1">
            PULIXO TOKEN SHOP
          </h1>
          <p className="text-slate-500 text-sm mt-2 max-w-2xl font-semibold">
            Upgrade your neural configurations! Spend your hard-earned Pulixo Coins or rare Gems to purchase premium avatar frames, colored username glints, and showcase titles.
          </p>
        </div>

        {/* Category filters bar */}
        <div className="flex gap-2 p-1.5 rounded-2xl clay-card border border-white/80 font-semibold text-xs shadow-sm bg-white/60">
          <button
            onClick={() => filterCategory("frame")}
            className={`px-4 py-2 rounded-xl font-black transition-all flex items-center gap-1 ${
              activeCategory === "frame"
                ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Crown className="w-3.5 h-3.5" /> AVATAR FRAMES
          </button>
          <button
            onClick={() => filterCategory("effect")}
            className={`px-4 py-2 rounded-xl font-black transition-all flex items-center gap-1 ${
              activeCategory === "effect"
                ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Palette className="w-3.5 h-3.5" /> NAME EFFECTS
          </button>
          <button
            onClick={() => filterCategory("badge")}
            className={`px-4 py-2 rounded-xl font-black transition-all flex items-center gap-1.5 ${
              activeCategory === "badge"
                ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <BadgeCheck className="w-3.5 h-3.5" /> TITLE BADGES
          </button>
        </div>
      </div>

      {/* WALLETS DISPLAY HIGHLIGHT */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="p-4 rounded-2xl clay-card border border-white/80 bg-white/60 flex items-center gap-3 shadow-md">
          <div className="w-10 h-10 rounded-xl bg-yellow-100 border border-yellow-200 flex items-center justify-center shrink-0">
            <Coins className="w-5.5 h-5.5 text-yellow-600" />
          </div>
          <div>
            <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">COINS BALANCE</div>
            <div className="text-md font-black text-yellow-600">{coins} COINS</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl clay-card border border-white/80 bg-white/60 flex items-center gap-3 shadow-md">
          <div className="w-10 h-10 rounded-xl bg-cyan-100 border border-cyan-200 flex items-center justify-center shrink-0">
            <Gem className="w-5.5 h-5.5 text-cyan-600 animate-pulse" />
          </div>
          <div>
            <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">GEMS BALANCE</div>
            <div className="text-md font-black text-cyan-650">{gems} GEMS</div>
          </div>
        </div>

      </div>

      {/* ITEMS CATALOG GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          
          // Verify purchase status
          const isOwned = 
            (item.type === "frame" && ownedFrames.includes(item.value)) ||
            (item.type === "effect" && ownedEffects.includes(item.value)) ||
            (item.type === "badge" && ownedBadges.includes(item.value));

          return (
            <div
              key={item.id}
              onClick={() => handlePurchase(item)}
              onMouseEnter={playTick}
              className="group cursor-pointer p-6 rounded-3xl clay-card border border-white/85 shadow-md flex flex-col justify-between h-80 relative overflow-hidden transition-all duration-350 hover:scale-105"
            >
              
              <div className="space-y-4">
                
                {/* Visual Preview Box */}
                <div className="h-24 rounded-2xl bg-slate-100 border border-slate-200/80 flex items-center justify-center relative overflow-hidden shadow-inner">
                  
                  {item.type === "frame" && (
                    <div className={`w-14 h-14 rounded-full p-[2px] flex items-center justify-center ${
                      item.value === "cyberpunk" ? "avatar-border-cyberpunk" :
                      item.value === "matrix" ? "avatar-border-matrix" :
                      item.value === "fire" ? "avatar-border-fire" :
                      item.value === "rainbow" ? "avatar-border-rainbow" :
                      "avatar-border-default"
                    }`}>
                      <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-slate-400 text-[10px] font-black border border-slate-200">
                        PREV
                      </div>
                    </div>
                  )}

                  {item.type === "effect" && (
                    <div className={`text-md font-black uppercase tracking-wider text-center ${
                      item.value === "glitch" ? "text-pink-600" :
                      "text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-green-500 to-cyan-500 animate-pulse font-black"
                    }`} data-text="PREVIEW_NAME">
                      PREVIEW_NAME
                    </div>
                  )}

                  {item.type === "badge" && (
                    <div className="px-3 py-1.5 clay-purple border border-white/60 rounded text-[9px] text-violet-955 font-black tracking-widest uppercase shadow-sm">
                      {item.value}
                    </div>
                  )}

                </div>

                <div className="space-y-1 text-left">
                  <h3 className="text-md font-extrabold text-slate-850 uppercase group-hover:text-violet-650 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-slate-500 text-[11px] font-semibold leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

              </div>

              {/* Price footer */}
              <div className="border-t border-slate-200/80 pt-4 flex justify-between items-center mt-3">
                
                {isOwned ? (
                  <div className="flex items-center gap-1.5 text-xs font-black text-emerald-600">
                    <Check className="w-4.5 h-4.5" /> ACQUIRED
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-sm font-black text-slate-800">
                    <span className={item.currency === "coins" ? "text-yellow-600" : "text-cyan-600"}>
                      {item.price}
                    </span>
                    {item.currency === "coins" ? (
                      <Coins className="w-4 h-4 text-yellow-600" />
                    ) : (
                      <Gem className="w-4 h-4 text-cyan-650 animate-pulse" />
                    )}
                  </div>
                )}

                {!isOwned && (
                  <button
                    className="px-3.5 py-1.5 clay-purple text-violet-955 border border-white/60 font-black text-[9px] rounded-xl transition-all uppercase tracking-wider shadow-sm"
                  >
                    ACQUIRE SKIN
                  </button>
                )}

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
