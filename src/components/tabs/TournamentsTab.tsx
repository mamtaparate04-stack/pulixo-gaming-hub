"use client";

import React, { useState } from "react";
import { useGameHub } from "../../context/GameHubContext";
import { Trophy, Coins, PlayCircle, Users, Check } from "lucide-react";
import { playClick, playTick } from "../../utils/audio";

export const TournamentsTab: React.FC = () => {
  const {
    coins,
    tournaments,
    registerForTournament,
    simulateTournamentMatches
  } = useGameHub();

  const [selectedTourneyId, setSelectedTourneyId] = useState<string | null>(null);

  const selectTourney = (id: string) => {
    playClick();
    setSelectedTourneyId(id);
  };

  const handleRegister = (id: string) => {
    playClick();
    const tourney = tournaments.find(t => t.id === id);
    if (!tourney) return;

    if (coins < tourney.entryFee) {
      alert("Registration failed! Insufficient Coins wallet balance.");
      return;
    }

    const success = registerForTournament(id);
    if (success) {
      alert(`Registration approved! Team registered for tournament: '${tourney.name}'! 🏆`);
    }
  };

  const handleSimulate = (id: string) => {
    playClick();
    simulateTournamentMatches(id);
    alert("Simulating tournament rounds... Synapses synced. Check matches to see results!");
  };

  const activeTourney = tournaments.find(t => t.id === selectedTourneyId);

  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      
      {/* Title Header */}
      {!selectedTourneyId && (
        <div>
          <h2 className="text-xs font-black tracking-widest text-violet-500 uppercase">
            Esports Arena Tournaments
          </h2>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 mt-1">
            TOURNAMENT BRACKETS CENTER
          </h1>
          <p className="text-slate-500 text-sm mt-2 max-w-2xl font-semibold">
            Compete in top-tier Esports brackets! Register your team in active championships, qualify through rounds, beat simulated opponents, and earn grand Pulixo Coins prizes.
          </p>
        </div>
      )}

      {/* VIEWPORT SHELL */}
      {!selectedTourneyId ? (
        
        /* TOURNAMENTS LIST */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tournaments.map((t) => (
            <div
              key={t.id}
              onClick={() => selectTourney(t.id)}
              onMouseEnter={playTick}
              className="cursor-pointer p-6 rounded-3xl clay-card border border-white/85 shadow-md flex flex-col justify-between h-80 transition-all duration-350 hover:scale-105"
            >
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[9px] font-black tracking-widest bg-slate-100 px-2.5 py-0.5 border border-slate-200 rounded-full shrink-0 uppercase">
                  <span className="text-slate-500">{t.game}</span>
                  <span className={
                    t.status === "completed" ? "text-slate-500" :
                    t.status === "live" ? "text-pink-600 animate-pulse" :
                    "text-cyan-600"
                  }>{t.status}</span>
                </div>

                <div className="space-y-1.5 text-left">
                  <h3 className="text-md font-black text-slate-805 uppercase tracking-wide">
                    {t.name}
                  </h3>
                  <p className="text-slate-500 text-xs font-semibold">
                    Prize Pool: <span className="font-extrabold text-yellow-600">{t.prizePool}</span>
                  </p>
                </div>

                {/* Team counts */}
                <div className="clay-card bg-white/40 border border-white/80 rounded-2xl p-3.5 flex justify-between items-center text-xs shadow-sm">
                  <span className="text-slate-550 font-bold uppercase tracking-widest flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-cyan-600" /> Registrants:
                  </span>
                  <span className="font-black text-slate-700">
                    {t.registeredCount} / {t.maxTeams} Teams
                  </span>
                </div>
              </div>

              {/* Footer pricing */}
              <div className="border-t border-slate-200/80 pt-4 flex justify-between items-center mt-3">
                <div className="flex items-center gap-1.5 text-xs font-black text-yellow-650">
                  <Coins className="w-4 h-4" /> Fee: {t.entryFee} Coins
                </div>

                {t.status === "completed" ? (
                  <div className="flex items-center gap-1.5 text-xs font-black text-slate-400 uppercase">
                    🏆 TOURNAMENT ENDED
                  </div>
                ) : t.status === "registered" ? (
                  <div className="flex items-center gap-1.5 text-xs font-black text-cyan-650 animate-pulse">
                    <Check className="w-4.5 h-4.5" /> ENROLLED
                  </div>
                ) : t.status === "live" ? (
                  <button className="px-3.5 py-1.5 clay-pink text-pink-955 border border-white/60 font-black text-[10px] rounded-lg shadow-sm transition-all uppercase tracking-wider">
                    SIMULATE BRACKET
                  </button>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRegister(t.id);
                    }}
                    className="px-3.5 py-1.5 clay-purple text-violet-955 border border-white/60 font-black text-[10px] rounded-lg shadow-sm transition-all uppercase tracking-wider"
                  >
                    REGISTER SQUAD
                  </button>
                )}

              </div>

            </div>
          ))}
        </div>

      ) : (
        
        /* ACTIVE CHOSEN BRACKET TREE VIEW */
        <div className="space-y-6 animate-fade-in">
          
          {/* Header back */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/80 pb-4">
            <button
              onClick={() => setSelectedTourneyId(null)}
              onMouseEnter={playTick}
              className="flex items-center gap-2 px-4 py-2 rounded-xl clay-card border border-white/80 hover:bg-slate-50 text-slate-650 hover:text-slate-800 text-xs font-black tracking-wider uppercase shadow-sm transition-all"
              id="tourney-close-bracket-btn"
            >
              Back to Championships
            </button>

            {/* Sim actions */}
            {activeTourney && (activeTourney.status === "live" || activeTourney.status === "registered") && (
              <button
                onClick={() => handleSimulate(activeTourney.id)}
                onMouseEnter={playTick}
                className="px-5 py-2.5 clay-pink text-pink-955 border border-white/60 font-black text-xs tracking-wider rounded-xl shadow-sm hover:scale-105 transition-all uppercase flex items-center gap-1.5"
                id="tourney-sim-btn"
              >
                <PlayCircle className="w-4 h-4 text-pink-950 animate-bounce" /> SIMULATE BRACKET ROUNDS
              </button>
            )}
          </div>

          {activeTourney && (
            <div className="space-y-8">
              
              {/* Tourney Details heading */}
              <div className="p-5 rounded-3xl clay-card border border-white/80 shadow-lg relative overflow-hidden text-left bg-white/70">
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 clay-purple text-violet-955 border border-white/60 rounded-full text-[9px] font-black shadow-sm">
                  Prize: {activeTourney.prizePool}
                </div>
                
                <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                  {activeTourney.game} Cup
                </h2>
                <h1 className="text-xl font-black text-slate-800 tracking-wide uppercase mt-1">
                  {activeTourney.name}
                </h1>
              </div>

              {/* BRACKET DESIGN TREES */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-bold pt-4 relative text-slate-800">
                
                {/* Round 1: Quarterfinals */}
                <div className="space-y-4">
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-slate-200 pb-2 text-left">
                    Round #1 - Quarterfinals
                  </div>
                  <div className="space-y-3">
                    {activeTourney.rounds[0].matches.map((match) => (
                      <div key={match.id} className="p-3.5 clay-card bg-white/60 border border-white/80 rounded-2xl space-y-2 shadow-sm">
                        <div className={`flex justify-between items-center ${match.winner === match.teamA ? "text-cyan-650 font-black" : "text-slate-500"}`}>
                          <span>{match.teamA}</span>
                          <span>{match.scoreA !== undefined ? match.scoreA : "--"}</span>
                        </div>
                        <div className={`flex justify-between items-center ${match.winner === match.teamB ? "text-cyan-650 font-black" : "text-slate-500"}`}>
                          <span>{match.teamB}</span>
                          <span>{match.scoreB !== undefined ? match.scoreB : "--"}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Round 2: Semifinals */}
                <div className="space-y-4 md:pt-16">
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-slate-200 pb-2 text-left">
                    Round #2 - Semifinals
                  </div>
                  <div className="space-y-16">
                    {activeTourney.rounds[1].matches.map((match) => (
                      <div key={match.id} className="p-3.5 clay-card bg-white/60 border border-white/80 rounded-2xl space-y-2 relative shadow-sm">
                        <div className={`flex justify-between items-center ${match.winner === match.teamA ? "text-cyan-650 font-black" : "text-slate-500"}`}>
                          <span>{match.teamA}</span>
                          <span>{match.scoreA !== undefined ? match.scoreA : "--"}</span>
                        </div>
                        <div className={`flex justify-between items-center ${match.winner === match.teamB ? "text-cyan-650 font-black" : "text-slate-500"}`}>
                          <span>{match.teamB}</span>
                          <span>{match.scoreB !== undefined ? match.scoreB : "--"}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Round 3: Grand Finals */}
                <div className="space-y-4 md:pt-36">
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-slate-200 pb-2 text-left">
                    Grand Finals Championship
                  </div>
                  <div>
                    {activeTourney.rounds[2].matches.map((match) => (
                      <div key={match.id} className="p-4 clay-card bg-yellow-50 border border-yellow-350 rounded-3xl space-y-3 relative shadow-md">
                        <div className="text-center text-[10px] text-yellow-600 uppercase tracking-widest border-b border-yellow-200 pb-1.5 mb-2 font-black">
                          🏆 Champion Matchup
                        </div>
                        <div className={`flex justify-between items-center ${match.winner === match.teamA ? "text-yellow-600 font-black" : "text-slate-500"}`}>
                          <span>{match.teamA}</span>
                          <span>{match.scoreA !== undefined ? match.scoreA : "--"}</span>
                        </div>
                        <div className={`flex justify-between items-center ${match.winner === match.teamB ? "text-yellow-600 font-black" : "text-slate-500"}`}>
                          <span>{match.teamB}</span>
                          <span>{match.scoreB !== undefined ? match.scoreB : "--"}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};
