"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { getMutedState, setMutedState, playTick } from "../utils/audio";

export const SoundMuteToggle: React.FC = () => {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(getMutedState());
  }, []);

  const toggleMute = () => {
    const nextState = !muted;
    setMuted(nextState);
    setMutedState(nextState);
    if (!nextState) {
      setTimeout(() => {
        playTick();
      }, 50);
    }
  };

  return (
    <button
      onClick={toggleMute}
      onMouseEnter={playTick}
      className={`relative flex items-center justify-center p-2 rounded-xl border transition-all duration-300 ${
        muted
          ? "clay-card bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-600 shadow-inner"
          : "clay-purple text-violet-955 border border-white/60 hover:scale-105 shadow-sm"
      }`}
      title={muted ? "Unmute UI Sounds" : "Mute UI Sounds"}
      id="sound-mute-toggle-btn"
    >
      {muted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5 animate-pulse" />}
    </button>
  );
};
