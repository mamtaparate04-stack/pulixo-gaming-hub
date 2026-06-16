"use client";

import React, { useState } from "react";
import { useGameHub } from "../../context/GameHubContext";
import { Users, Video, Mic, Plus, Radio, Zap, Settings, ShieldAlert, Play, Send, ChevronRight, X, PhoneOff } from "lucide-react";
import { playClick, playTick } from "../../utils/audio";

export const ArenaTab: React.FC = () => {
  const {
    profile,
    lobbies,
    activeLobby,
    matchingState,
    matchingTimer,
    startMatchmaking,
    cancelMatchmaking,
    createLobby,
    joinLobby,
    leaveLobby
  } = useGameHub();

  const [roomName, setRoomName] = useState("");
  const [roomGame, setRoomGame] = useState("Arena PVP");
  const [roomRegion, setRoomRegion] = useState("US_EAST");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ sender: string; text: string }[]>([
    { sender: "System", text: "Match lobby secured. Voice subroutines online. 📡" },
    { sender: "AeroStrike", text: "Ready to dominate! Make sure to defend the outer ports." }
  ]);

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    playClick();
    createLobby(roomName, roomGame, roomRegion);
    setShowCreateModal(false);
    setRoomName("");
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    playClick();
    const userMsg = { sender: profile.username, text: chatInput.trim() };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");

    // Simulated quick response from lobby buddy
    setTimeout(() => {
      const bots = ["AeroStrike", "ByteVixen", "NeoBlade", "GigaByte"];
      const botName = activeLobby ? activeLobby.creator : bots[Math.floor(Math.random() * bots.length)];
      if (botName === profile.username) return;

      const replies = [
        "Let's go! Loading interceptors.",
        "Ping is stable. 15ms. Ready.",
        "Awesome! I've loaded my reflex builds.",
        "Secure the grid, standard play."
      ];
      setChatMessages(prev => [...prev, { sender: botName, text: replies[Math.floor(Math.random() * replies.length)] }]);
      playTick();
    }, 1200);
  };

  const toggleCreateModal = () => {
    playClick();
    setShowCreateModal(!showCreateModal);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      
      {/* Header section */}
      <div>
        <h2 className="text-xs font-black tracking-widest text-violet-500 uppercase">
          Esports Arena
        </h2>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 mt-1">
          MULTIPLAYER ARENA
        </h1>
        <p className="text-slate-500 text-sm mt-2 max-w-2xl font-semibold">
          Queue up for competitive Ranked matches, create custom game lobbies, coordinate tactical strategies with team voice-channels, and spectate active live matches.
        </p>
      </div>

      {/* MATCHMAKING QUEUE OVERLAY PANEL */}
      {matchingState !== "idle" && (
        <div className="p-8 rounded-3xl clay-card border border-white/80 text-center space-y-6 relative overflow-hidden shadow-lg animate-pulse bg-white/60">
          
          <div className="relative z-10 space-y-4">
            <Radio className="w-16 h-16 text-cyan-600 mx-auto animate-ping" />
            
            <h2 className="text-2xl font-black text-slate-850 tracking-widest uppercase">
              {matchingState === "searching" && "Searching Opponents..."}
              {matchingState === "matched" && "SECURE CHANNEL ESTABLISHED"}
              {matchingState === "countdown" && "LAUNCHING CORE INTERCEPT..."}
            </h2>

            <p className="text-slate-500 text-xs font-bold tracking-widest uppercase">
              {matchingState === "searching" && `Elapse Queue: ${matchingTimer}s // Est: 5s`}
              {matchingState === "matched" && "Opponent Synapses Synced // Handshake stable"}
              {matchingState === "countdown" && "Injecting retro canvas modules..."}
            </p>

            {/* Simulated matching load bars */}
            <div className="w-full max-w-xs mx-auto h-2.5 bg-slate-200 rounded-full overflow-hidden border border-white shadow-inner">
              <div className="h-full bg-gradient-to-r from-cyan-400 to-violet-300 shadow-sm animate-pulse w-full" />
            </div>

            <button
              onClick={() => {
                playClick();
                cancelMatchmaking();
              }}
              className="px-6 py-2.5 clay-pink text-pink-955 border border-white/60 font-black text-xs tracking-wider rounded-xl shadow-sm transition-all uppercase"
              id="arena-cancel-queue-btn"
            >
              Abort Queue
            </button>
          </div>
        </div>
      )}

      {/* LOBBIES SEARCH VIEW SHELL */}
      {matchingState === "idle" && !activeLobby && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/80 pb-4">
            <h2 className="text-sm font-black tracking-wider text-slate-800 uppercase flex items-center gap-2">
              <Radio className="w-5 h-5 text-cyan-650 animate-bounce" /> LIVE LOBBIES
            </h2>
            <div className="flex gap-3 w-full sm:w-auto">
              <button
                onClick={() => {
                  playClick();
                  startMatchmaking("Arena PVP");
                }}
                onMouseEnter={playTick}
                className="flex-1 sm:flex-none px-5 py-2.5 clay-cyan text-cyan-955 border border-white/60 font-black text-xs tracking-wider rounded-xl shadow-sm hover:scale-105 transition-all uppercase"
                id="arena-ranked-queue-btn"
              >
                RANKED MATCH
              </button>
              <button
                onClick={toggleCreateModal}
                onMouseEnter={playTick}
                className="flex-1 sm:flex-none px-5 py-2.5 clay-card border border-white/80 hover:bg-slate-100/50 text-slate-650 font-black text-xs tracking-wider rounded-xl shadow-sm hover:scale-105 transition-all uppercase flex items-center justify-center gap-1.5"
                id="arena-open-create-room-btn"
              >
                <Plus className="w-4 h-4 text-violet-500" /> CREATE ROOM
              </button>
            </div>
          </div>

          {/* Lobbies grid list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lobbies.map((l) => (
              <div
                key={l.id}
                onClick={() => {
                  playClick();
                  joinLobby(l.id);
                }}
                onMouseEnter={playTick}
                className="group cursor-pointer p-5 rounded-3xl clay-card border border-white/85 hover:scale-[1.02] transition-all duration-300 flex justify-between items-center shadow-md"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse animate-bounce" />
                    <h3 className="text-sm font-black text-slate-800 uppercase group-hover:text-cyan-650 transition-colors tracking-wide">
                      {l.name}
                    </h3>
                  </div>
                  <div className="flex gap-2.5 text-[9px] font-bold text-slate-500 tracking-wider">
                    <span className="uppercase bg-slate-100 px-2 py-0.5 border border-slate-200 rounded-full">{l.game}</span>
                    <span className="uppercase bg-slate-100 px-2 py-0.5 border border-slate-200 rounded-full">{l.region}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right shrink-0">
                    <div className="text-xs font-black text-slate-700">
                      {l.playersCount} / {l.maxPlayers}
                    </div>
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                      PLAYERS
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-cyan-500 group-hover:translate-x-0.5 transition-all" />
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* ACTIVE JOINED LOBBY VIEW SHELL */}
      {matchingState === "idle" && activeLobby && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* LOBBY INTERACTIVE VIDEO PANEL */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Screen Box */}
            <div className="p-6 rounded-3xl clay-screen shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[450px]">
              
              {/* Status Header */}
              <div className="flex justify-between items-center relative z-20">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-sm" />
                  <span className="text-xs font-black text-red-650 tracking-wider uppercase">
                    {activeLobby.status === "playing" ? "SECURE FEED BROADCASTING" : "LOBBY LINK STABLE"}
                  </span>
                </div>
                <div className="px-3 py-1 clay-card bg-white/40 border border-white/80 rounded-lg text-[9px] font-bold text-slate-500">
                  PING: 14ms // US_EAST
                </div>
              </div>

              {/* CENTER VIDEOPHONE BROADCAST INTERFACES */}
              <div className="my-8 grid grid-cols-2 gap-4 relative z-20 flex-1">
                
                {/* Channel A (Player) */}
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-inner">
                  <div className="absolute top-2 left-2 flex gap-1">
                    <Video className="w-3.5 h-3.5 text-cyan-600" />
                    <Mic className="w-3.5 h-3.5 text-cyan-600" />
                  </div>
                  
                  {/* Fake camera placeholder */}
                  <div className="w-16 h-16 rounded-full bg-cyan-100 border border-cyan-200 flex items-center justify-center mb-2 shadow-sm">
                    <Users className="w-8 h-8 text-cyan-600 animate-pulse" />
                  </div>

                  <div className="text-xs font-black text-slate-800">
                    {profile.username} (YOU)
                  </div>
                  <div className="text-[9px] text-slate-400 uppercase tracking-widest font-bold mt-1">
                    Neural Link Active
                  </div>
                </div>

                {/* Channel B (Opponent / Partner) */}
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-inner">
                  <div className="absolute top-2 left-2 flex gap-1">
                    <Video className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
                    <Mic className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
                  </div>

                  {/* Fake camera placeholder */}
                  <div className="w-16 h-16 rounded-full bg-pink-100 border border-pink-200 flex items-center justify-center mb-2 shadow-sm">
                    <Users className="w-8 h-8 text-pink-500 animate-pulse" />
                  </div>

                  <div className="text-xs font-black text-slate-800">
                    {activeLobby.creator === profile.username ? "ESL_BOT_X" : activeLobby.creator}
                  </div>
                  <div className="text-[9px] text-slate-400 uppercase tracking-widest font-bold mt-1">
                    Lobby Buddy Online
                  </div>
                </div>

              </div>

              {/* Controls bar */}
              <div className="flex justify-between items-center relative z-20 border-t border-slate-200 pt-4">
                <div className="flex gap-2">
                  <button className="p-2.5 clay-card border border-white/80 hover:bg-slate-100 hover:text-cyan-600 text-slate-500 transition-all rounded-xl shadow-sm">
                    <Video className="w-4 h-4" />
                  </button>
                  <button className="p-2.5 clay-card border border-white/80 hover:bg-slate-100 hover:text-cyan-600 text-slate-500 transition-all rounded-xl shadow-sm">
                    <Mic className="w-4 h-4" />
                  </button>
                  <button className="p-2.5 clay-card border border-white/80 hover:bg-slate-100 hover:text-cyan-600 text-slate-400 transition-all rounded-xl shadow-sm">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex gap-3">
                  {activeLobby.status === "waiting" && activeLobby.creator === profile.username && (
                    <button
                      onClick={() => {
                        playClick();
                        alert("Lobby matchmaking loaded. Syncing core retro canvas components!");
                      }}
                      className="px-6 py-2.5 clay-cyan text-cyan-955 border border-white/60 font-black text-xs tracking-wider rounded-xl shadow-sm hover:scale-105 transition-all uppercase flex items-center gap-1"
                    >
                      <Play className="w-3.5 h-3.5 text-cyan-950 fill-cyan-950" /> START COMPETING
                    </button>
                  )}
                  
                  <button
                    onClick={() => {
                      playClick();
                      leaveLobby();
                    }}
                    className="px-5 py-2.5 clay-pink text-pink-955 border border-white/60 font-black text-xs tracking-wider rounded-xl shadow-sm hover:scale-105 transition-all uppercase flex items-center gap-1.5"
                    id="arena-disconnect-room-btn"
                  >
                    <PhoneOff className="w-3.5 h-3.5 text-pink-950" /> DISCONNECT
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* LOBBY CHATROOM PANEL */}
          <div className="p-5 rounded-3xl clay-card border border-white/80 flex flex-col justify-between h-[450px] shadow-lg">
            <div>
              <h3 className="text-xs font-black text-slate-800 tracking-widest uppercase mb-4 flex items-center gap-1.5">
                <Users className="w-4.5 h-4.5 text-cyan-600 animate-pulse" /> ROOM MESSAGES
              </h3>
              
              {/* Messages list */}
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 text-xs font-semibold scrollbar-thin">
                {chatMessages.map((m, idx) => (
                  <div key={idx} className="space-y-0.5 clay-card bg-white/45 border border-white/80 p-3 rounded-2xl shadow-sm">
                    <div className="flex justify-between items-center text-[9px]">
                      <span className="font-extrabold text-cyan-650">{m.sender}</span>
                      <span className="text-slate-400 font-bold">17:45</span>
                    </div>
                    <p className="text-slate-650 font-semibold leading-relaxed mt-0.5">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Input Dock */}
            <form onSubmit={handleSendChat} className="flex gap-2 pt-4 border-t border-slate-200">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Broadcast frequency..."
                className="clay-input flex-1 font-semibold text-xs py-2.5"
                id="arena-chat-input-field"
              />
              <button
                type="submit"
                className="p-2.5 clay-cyan border border-white/60 flex items-center justify-center shadow-sm hover:scale-105 transition-all rounded-xl"
                id="arena-chat-send-btn"
              >
                <Send className="w-4.5 h-4.5 text-cyan-950" />
              </button>
            </form>

          </div>

        </div>
      )}

      {/* CREATE LOBBY DIALOG MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-slate-900/40 backdrop-blur-md">
          <div className="relative max-w-md w-full mx-4 p-6 rounded-3xl clay-card border border-white/80 shadow-2xl">
            
            <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-5">
              <h3 className="text-md font-black tracking-widest text-slate-800 uppercase flex items-center gap-1.5">
                <Plus className="w-5 h-5 text-violet-500" /> CONSTRUCT CUSTOM LOBBY
              </h3>
              <button
                onClick={toggleCreateModal}
                className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all shadow-inner"
                id="arena-close-create-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRoom} className="space-y-4 text-xs font-semibold">
              
              <div className="space-y-1.5">
                <label className="text-slate-500 font-bold uppercase tracking-wider">Room Designation</label>
                <input
                  type="text"
                  required
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  placeholder="e.g. ESL Retro Cup #12"
                  className="clay-input w-full font-semibold"
                  id="arena-create-room-name-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-500 font-bold uppercase tracking-wider">Target Vault Game</label>
                  <select
                    value={roomGame}
                    onChange={(e) => setRoomGame(e.target.value)}
                    className="clay-input w-full font-semibold bg-white"
                    id="arena-create-room-game-select"
                  >
                    <option value="Arena PVP">Arena PVP</option>
                    <option value="Neon Breakout">Neon Breakout</option>
                    <option value="Cyber-Match">Cyber-Match</option>
                    <option value="Space Invaders">Space Invaders</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500 font-bold uppercase tracking-wider">Geographic Region</label>
                  <select
                    value={roomRegion}
                    onChange={(e) => setRoomRegion(e.target.value)}
                    className="clay-input w-full font-semibold bg-white"
                    id="arena-create-room-region-select"
                  >
                    <option value="US_EAST">US_EAST</option>
                    <option value="EU_WEST">EU_WEST</option>
                    <option value="ASIA_PACIFIC">ASIA_PACIFIC</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 clay-purple text-violet-955 border border-white/60 font-black tracking-widest rounded-2xl shadow-sm transition-all uppercase"
                id="arena-create-room-submit-btn"
              >
                INITIALIZE SECURED CHANNEL
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
