"use client";

import React, { useState } from "react";
import { useGameHub } from "../../context/GameHubContext";
import { User, Edit3, Save, Sparkles } from "lucide-react";
import { playClick, playTick } from "../../utils/audio";

export const ProfileTab: React.FC = () => {
  const {
    profile,
    updateProfile,
    ownedFrames,
    ownedEffects,
    ownedBadges
  } = useGameHub();

  const [usernameInput, setUsernameInput] = useState(profile.username);
  const [bioInput, setBioInput] = useState(profile.bio);
  const [isEditing, setIsEditing] = useState(false);

  const avatarTemplates = [
    "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=CYBER_RAIDER",
    "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=ZeroCool",
    "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=ByteVixen",
    "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=AeroStrike",
    "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=NeoBlade",
    "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=VoltSpark"
  ];

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    playClick();
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        updateProfile({ avatar: base64 });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    playClick();
    updateProfile({
      username: usernameInput.trim() || profile.username,
      bio: bioInput.trim()
    });
    setIsEditing(false);
  };

  const handleFrameSelect = (frame: string) => {
    playClick();
    updateProfile({ avatarFrame: frame });
  };

  const handleEffectSelect = (effect: string) => {
    playClick();
    updateProfile({ nameEffect: effect });
  };

  const handleBadgeSelect = (badge: string) => {
    playClick();
    updateProfile({ title: badge });
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-800 text-left">
      
      {/* Header Title */}
      <div>
        <h2 className="text-xs font-black tracking-widest text-violet-500 uppercase">
          Player Dossier
        </h2>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 mt-1">
          PERSONAL DOCK ARCHIVE
        </h1>
        <p className="text-slate-500 text-sm mt-2 max-w-2xl font-semibold">
          Customize your visual cybernetic imprint on the hub network. Activate premium avatar border frames, username glow effects, and select active title badges.
        </p>
      </div>

      {/* Main Grid: Info Edit + Frame selector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* EDIT PROFILE INFO */}
        <div className="lg:col-span-2 p-5 rounded-3xl clay-card border border-white/80 space-y-4 shadow-lg">
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <h3 className="text-xs font-black text-slate-800 tracking-widest uppercase flex items-center gap-1.5">
              <User className="w-4.5 h-4.5 text-cyan-600" /> Neural Information
            </h3>
            
            <button
              onClick={() => {
                playClick();
                setIsEditing(!isEditing);
              }}
              className="p-2 rounded-xl border border-slate-250 text-slate-400 hover:bg-slate-50 hover:text-slate-650 transition-all shadow-sm"
              id="profile-toggle-edit-btn"
            >
              <Edit3 className="w-4.5 h-4.5" />
            </button>
          </div>

          {!isEditing ? (
            <div className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-2 gap-4">
                <div className="clay-card bg-white/40 border border-white/60 p-3 rounded-2xl">
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Username</div>
                  <div className="text-sm font-black text-slate-800 mt-1 uppercase tracking-wide">{profile.username}</div>
                </div>
                <div className="clay-card bg-white/40 border border-white/60 p-3 rounded-2xl">
                  <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Active Title</div>
                  <div className="text-sm font-black text-violet-650 mt-1 uppercase tracking-wide">{profile.title}</div>
                </div>
              </div>

              <div className="clay-card bg-white/40 border border-white/60 p-4 rounded-2xl space-y-1">
                <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Bio-Description</div>
                <p className="text-slate-600 text-xs italic font-medium leading-relaxed mt-1">
                  &ldquo;{profile.bio || "No custom bio loaded in implants."}&rdquo;
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4 text-xs font-semibold">
              <div className="space-y-1.5">
                <label className="text-slate-500 font-bold uppercase tracking-wider">Modify Username</label>
                <input
                  type="text"
                  required
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  className="clay-input w-full font-semibold uppercase"
                  id="profile-username-input"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 font-bold uppercase tracking-wider">Implant Bio-Description</label>
                <textarea
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                  rows={3}
                  className="clay-input w-full font-semibold text-xs"
                  id="profile-bio-input"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 clay-cyan text-cyan-955 border border-white/60 font-black rounded-2xl shadow-sm transition-all uppercase tracking-widest flex items-center justify-center gap-1.5"
                id="profile-save-btn"
              >
                <Save className="w-4 h-4 text-cyan-950" /> SAVE BIO DATA
              </button>
            </form>
          )}

        </div>

        {/* PROFILE VISUAL DEMO VIEW */}
        <div className="p-5 rounded-3xl clay-card border border-white/85 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-lg bg-white/60">
          
          <div className={`w-24 h-24 rounded-full p-[2.5px] flex items-center justify-center mb-3 ${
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

          <label className="mb-4 cursor-pointer px-3.5 py-1.5 clay-card border border-white/80 hover:bg-slate-100 text-[10px] font-black text-slate-650 hover:text-slate-805 transition-all uppercase tracking-widest shadow-sm rounded-xl">
            Upload Avatar
            <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
          </label>

          <h2 className={`text-lg font-black tracking-wide uppercase ${
            profile.nameEffect === "glitch" ? "text-pink-650 animate-pulse" :
            profile.nameEffect === "rainbow" ? "text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-green-500 to-cyan-500 animate-pulse font-black" :
            "text-slate-800"
          }`} data-text={profile.username}>
            {profile.username}
          </h2>
          
          <span className="px-2.5 py-0.5 clay-purple border border-white/60 rounded text-[9px] text-violet-955 uppercase font-black tracking-widest mt-1.5 shadow-sm">
            {profile.title}
          </span>
        </div>

      </div>

      {/* INVENTORY COSMETIC ACTIVATION MANAGEMENT */}
      <div className="p-6 rounded-3xl clay-card border border-white/80 space-y-6 shadow-lg bg-white/70">
        <h3 className="text-xs font-black text-slate-850 tracking-widest uppercase mb-2 flex items-center gap-1.5">
          <Sparkles className="w-4.5 h-4.5 text-yellow-500" /> Implant Inventories Configuration
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-semibold">
          
          {/* Avatar Frames lists */}
          <div className="space-y-3 clay-card bg-white/40 border border-white/80 p-4 shadow-sm rounded-2xl">
            <h4 className="text-slate-700 uppercase font-black tracking-wider border-b border-slate-200 pb-2 flex justify-between">
              <span>Avatar Frames</span>
              <span className="text-[10px] text-slate-450 font-bold">{ownedFrames.length} Owned</span>
            </h4>
            <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-thin">
              {ownedFrames.map((f, idx) => (
                <div
                  key={idx}
                  onClick={() => handleFrameSelect(f)}
                  className={`flex justify-between items-center p-2.5 rounded-xl border cursor-pointer transition-all ${
                    profile.avatarFrame === f
                      ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                      : "clay-card bg-white/60 border border-white/80 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  }`}
                >
                  <span className="uppercase text-[10px] font-extrabold tracking-wide">{f === "none" ? "Standard Default" : `${f} frame`}</span>
                  {profile.avatarFrame === f && <span className="text-[9px] font-black uppercase tracking-wider text-violet-950">ACTIVE</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Name effects list */}
          <div className="space-y-3 clay-card bg-white/40 border border-white/80 p-4 shadow-sm rounded-2xl">
            <h4 className="text-slate-700 uppercase font-black tracking-wider border-b border-slate-200 pb-2 flex justify-between">
              <span>Name Glows</span>
              <span className="text-[10px] text-slate-450 font-bold">{ownedEffects.length} Owned</span>
            </h4>
            <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-thin">
              {ownedEffects.map((e, idx) => (
                <div
                  key={idx}
                  onClick={() => handleEffectSelect(e)}
                  className={`flex justify-between items-center p-2.5 rounded-xl border cursor-pointer transition-all ${
                    profile.nameEffect === e
                      ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                      : "clay-card bg-white/60 border border-white/80 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  }`}
                >
                  <span className="uppercase text-[10px] font-extrabold tracking-wide">{e === "none" ? "Standard Default" : `${e} glow`}</span>
                  {profile.nameEffect === e && <span className="text-[9px] font-black uppercase tracking-wider text-violet-950">ACTIVE</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Badge list */}
          <div className="space-y-3 clay-card bg-white/40 border border-white/80 p-4 shadow-sm rounded-2xl">
            <h4 className="text-slate-700 uppercase font-black tracking-wider border-b border-slate-200 pb-2 flex justify-between">
              <span>Title Badges</span>
              <span className="text-[10px] text-slate-450 font-bold">{ownedBadges.length} Owned</span>
            </h4>
            <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-thin">
              {ownedBadges.map((b, idx) => (
                <div
                  key={idx}
                  onClick={() => handleBadgeSelect(b)}
                  className={`flex justify-between items-center p-2.5 rounded-xl border cursor-pointer transition-all ${
                    profile.title === b
                      ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                      : "clay-card bg-white/60 border border-white/80 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  }`}
                >
                  <span className="uppercase text-[10px] font-extrabold tracking-wide">{b}</span>
                  {profile.title === b && <span className="text-[9px] font-black uppercase tracking-wider text-violet-950">ACTIVE</span>}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* CURATED PRESET GALLERY */}
      <div className="p-6 rounded-3xl clay-card border border-white/80 space-y-4 shadow-lg bg-white/70">
        <h3 className="text-xs font-black text-slate-850 tracking-widest uppercase mb-2 flex items-center gap-1.5">
          <Sparkles className="w-4.5 h-4.5 text-cyan-600 animate-pulse" /> Curated Presets Gallery
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {avatarTemplates.map((url, idx) => (
            <div
              key={idx}
              onClick={() => {
                playClick();
                updateProfile({ avatar: url });
              }}
              className={`cursor-pointer p-2 rounded-2xl border transition-all flex items-center justify-center ${
                profile.avatar === url ? "clay-cyan border border-white/60 shadow-sm" : "clay-card bg-white/60 border border-white/80 hover:scale-105 hover:bg-slate-50"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={`Preset ${idx + 1}`} className="w-12 h-12 object-cover" />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
