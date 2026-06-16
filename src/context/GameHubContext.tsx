"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { playCoin, playLevelUp, playTick } from "../utils/audio";

// ==========================================
// Interface Definitions
// ==========================================

export interface UserProfile {
  username: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  title: string;
  avatar: string;
  avatarFrame: string; // 'none' | 'cyberpunk' | 'matrix' | 'fire' | 'rainbow'
  nameEffect: string; // 'none' | 'glitch' | 'rainbow'
  streak: number;
  trophies: number;
  wins: number;
  playtime: number; // in minutes
  bio: string;
}

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  status: "online" | "offline" | "away" | "in-game";
  currentActivity?: string;
  badge: string;
}

export interface ChatMessage {
  sender: "user" | "friend" | "system";
  text: string;
  timestamp: string;
}

export interface FeedPost {
  id: string;
  author: string;
  authorAvatar: string;
  authorFrame: string;
  content: string;
  timestamp: string;
  likes: number;
  liked: boolean;
  comments: { author: string; text: string; timestamp: string }[];
}

export interface Lobby {
  id: string;
  name: string;
  creator: string;
  region: string;
  playersCount: number;
  maxPlayers: number;
  status: "waiting" | "playing";
  game: string;
}

export interface Tournament {
  id: string;
  name: string;
  game: string;
  prizePool: string;
  entryFee: number;
  registeredCount: number;
  maxTeams: number;
  status: "upcoming" | "registered" | "live" | "completed";
  rounds: {
    roundName: string;
    matches: {
      id: string;
      teamA: string;
      teamB: string;
      scoreA?: number;
      scoreB?: number;
      winner?: string;
    }[];
  }[];
}

export interface DailyMission {
  id: string;
  text: string;
  target: number;
  current: number;
  rewardCoins: number;
  rewardXP: number;
  completed: boolean;
  claimed: boolean;
}

export interface ShopItem {
  id: string;
  name: string;
  type: "frame" | "effect" | "badge" | "theme";
  price: number;
  currency: "coins" | "gems";
  description: string;
  value: string;
  previewColor?: string;
}

interface GameHubContextType {
  // Profiles & Currencies
  profile: UserProfile;
  coins: number;
  gems: number;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  addGems: (amount: number) => void;
  deductCurrency: (amount: number, type: "coins" | "gems") => boolean;

  // Shop & Customization
  ownedFrames: string[];
  ownedEffects: string[];
  ownedBadges: string[];
  purchaseItem: (item: ShopItem) => boolean;

  // Daily Rewards & Wheel
  lastSpinTime: string | null;
  spinWheel: () => { type: "coins" | "gems" | "badge"; value: number | string; label: string };
  claimDailyStreak: () => void;
  hasClaimedStreak: boolean;
  dailyMissions: DailyMission[];
  incrementMission: (missionId: string, amount?: number) => void;
  claimMissionReward: (missionId: string) => void;
  openMysteryBox: () => { label: string; coins: number; gems: number };
  openLuckyDraw: () => { label: string; rating: number };

  // Social Universe
  friends: Friend[];
  friendRequests: string[];
  messages: Record<string, ChatMessage[]>;
  posts: FeedPost[];
  activeChatFriendId: string | null;
  setActiveChatFriendId: (id: string | null) => void;
  sendChatMessage: (friendId: string, text: string) => void;
  sendFriendRequest: (username: string) => boolean;
  acceptFriendRequest: (friendId: string) => void;
  addPost: (content: string) => void;
  likePost: (postId: string) => void;
  addCommentToPost: (postId: string, commentText: string) => void;

  // Multiplayer Arena
  lobbies: Lobby[];
  activeLobby: Lobby | null;
  matchingState: "idle" | "searching" | "matched" | "countdown";
  matchingTimer: number;
  startMatchmaking: (gameName: string) => void;
  cancelMatchmaking: () => void;
  createLobby: (name: string, gameName: string, region: string) => void;
  joinLobby: (lobbyId: string) => void;
  leaveLobby: () => void;

  // Tournaments
  tournaments: Tournament[];
  registerForTournament: (tournamentId: string) => boolean;
  simulateTournamentMatches: (tournamentId: string) => void;

  // Mini-Games Scores
  highScores: {
    breakout: number;
    match: number;
    invaders: number;
    pong: number;
    tictactoe: number;
    carrom: number;
    chess: number;
    ttt3d: number;
    racer3d: number;
  };
  saveHighScore: (game: "breakout" | "match" | "invaders" | "pong" | "tictactoe" | "carrom" | "chess" | "ttt3d" | "racer3d", score: number) => void;
  
  // Navigation View Tab
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Level Up Alert Modal
  levelUpAlert: { show: boolean; oldLevel: number; newLevel: number } | null;
  dismissLevelUpAlert: () => void;
}

// ==========================================
// Initial Seed Data
// ==========================================

const INITIAL_PROFILE: UserProfile = {
  username: "CYBER_RAIDER",
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  title: "Initiate",
  avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=CYBER_RAIDER",
  avatarFrame: "none",
  nameEffect: "none",
  streak: 3,
  trophies: 24,
  wins: 12,
  playtime: 145,
  bio: "Dethroning digital cyber gods since 2026. Welcome to my command center.",
};

const INITIAL_FRIENDS: Friend[] = [
  { id: "f1", name: "AeroStrike", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=AeroStrike", status: "in-game", currentActivity: "Neon Breakout", badge: "Pro Gamer" },
  { id: "f2", name: "ByteVixen", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=ByteVixen", status: "online", badge: "Cyber-God" },
  { id: "f3", name: "NeoBlade", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=NeoBlade", status: "away", badge: "Challenger" },
  { id: "f4", name: "GigaByte", avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=GigaByte", status: "offline", badge: "Initiate" },
];

const INITIAL_POSTS: FeedPost[] = [
  {
    id: "p1",
    author: "ByteVixen",
    authorAvatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=ByteVixen",
    authorFrame: "matrix",
    content: "Just smashed a new record in Cyber-Match! Managed to match all 16 memory cards in 21 seconds flat. Try beating that highscore! ⚔️🔥",
    timestamp: "2 hours ago",
    likes: 15,
    liked: false,
    comments: [
      { author: "AeroStrike", text: "Nice work! I'm sitting at 28 seconds right now, coming for your crown soon.", timestamp: "1 hour ago" }
    ]
  },
  {
    id: "p2",
    author: "NeoBlade",
    authorAvatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=NeoBlade",
    authorFrame: "fire",
    content: "Who is up for the Neon Cyber Tournament tonight? Registration entry fee is only 150 Pulixo Coins, the prize pool is 2000 Coins! Let's build a squad in the Arena! 🏆🎮",
    timestamp: "5 hours ago",
    likes: 24,
    liked: false,
    comments: []
  }
];

const INITIAL_LOBBIES: Lobby[] = [
  { id: "l1", name: "🏆 ESL Pro Lobby #01", creator: "AeroStrike", region: "US_EAST", playersCount: 3, maxPlayers: 5, status: "waiting", game: "Arena PVP" },
  { id: "l2", name: "⚡ Retro Grind Room", creator: "SpeedyX", region: "EU_WEST", playersCount: 2, maxPlayers: 4, status: "waiting", game: "Space Invaders" },
  { id: "l3", name: "👾 Cyber Strike Duo", creator: "VibeMaster", region: "ASIA_PACIFIC", playersCount: 1, maxPlayers: 2, status: "waiting", game: "Cyber-Match" }
];

const INITIAL_MISSIONS: DailyMission[] = [
  { id: "m1", text: "Score over 150 points in Neon Breakout", target: 1, current: 0, rewardCoins: 120, rewardXP: 45, completed: false, claimed: false },
  { id: "m2", text: "Claim your Daily Streak Reward in Hub", target: 1, current: 0, rewardCoins: 50, rewardXP: 15, completed: false, claimed: false },
  { id: "m3", text: "Chat with a friend or send a Message", target: 1, current: 0, rewardCoins: 80, rewardXP: 25, completed: false, claimed: false },
  { id: "m4", text: "Acquire any avatar frame in Token Shop", target: 1, current: 0, rewardCoins: 200, rewardXP: 80, completed: false, claimed: false }
];

const INITIAL_TOURNAMENTS: Tournament[] = [
  {
    id: "t1",
    name: "🏆 Cyberpunk Blitz Championship",
    game: "Neon Breakout",
    prizePool: "2,500 Coins + 20 Gems",
    entryFee: 150,
    registeredCount: 7,
    maxTeams: 8,
    status: "upcoming",
    rounds: [
      {
        roundName: "Quarterfinals",
        matches: [
          { id: "m1", teamA: "NeoBlade", teamB: "ByteVixen", winner: undefined },
          { id: "m2", teamA: "AeroStrike", teamB: "GigaByte", winner: undefined },
          { id: "m3", teamA: "ZeroCool", teamB: "VoltSpark", winner: undefined },
          { id: "m4", teamA: "YOU (Registered)", teamB: "ShadowBot", winner: undefined }
        ]
      },
      {
        roundName: "Semifinals",
        matches: [
          { id: "m5", teamA: "TBD 1", teamB: "TBD 2" },
          { id: "m6", teamA: "TBD 3", teamB: "TBD 4" }
        ]
      },
      {
        roundName: "Grand Finals",
        matches: [
          { id: "m7", teamA: "TBD 5", teamB: "TBD 6" }
        ]
      }
    ]
  },
  {
    id: "t2",
    name: "🌌 Galaxy Invaders Esports League",
    game: "Space Invaders",
    prizePool: "5,000 Coins + 50 Gems",
    entryFee: 300,
    registeredCount: 4,
    maxTeams: 8,
    status: "upcoming",
    rounds: [
      {
        roundName: "Quarterfinals",
        matches: [
          { id: "mx1", teamA: "AlphaTeam", teamB: "BetaTeam" },
          { id: "mx2", teamA: "InvaderKing", teamB: "LaserShow" },
          { id: "mx3", teamA: "PixelForce", teamB: "GridRiders" },
          { id: "mx4", teamA: "CosmoDuo", teamB: "StarFighters" }
        ]
      },
      {
        roundName: "Semifinals",
        matches: [
          { id: "mx5", teamA: "TBD 1", teamB: "TBD 2" },
          { id: "mx6", teamA: "TBD 3", teamB: "TBD 4" }
        ]
      },
      {
        roundName: "Grand Finals",
        matches: [
          { id: "mx7", teamA: "TBD 5", teamB: "TBD 6" }
        ]
      }
    ]
  }
];

// ==========================================
// Context Creation & Provider Implementation
// ==========================================

const GameHubContext = createContext<GameHubContextType | undefined>(undefined);

export const GameHubProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Profiles & Balances
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [coins, setCoins] = useState<number>(850);
  const [gems, setGems] = useState<number>(15);

  // Inventories
  const [ownedFrames, setOwnedFrames] = useState<string[]>(["none"]);
  const [ownedEffects, setOwnedEffects] = useState<string[]>(["none"]);
  const [ownedBadges, setOwnedBadges] = useState<string[]>(["Initiate"]);

  // Daily Rewards & Wheel status
  const [lastSpinTime, setLastSpinTime] = useState<string | null>(null);
  const [hasClaimedStreak, setHasClaimedStreak] = useState<boolean>(false);
  const [dailyMissions, setDailyMissions] = useState<DailyMission[]>(INITIAL_MISSIONS);

  // Social Universe
  const [friends, setFriends] = useState<Friend[]>(INITIAL_FRIENDS);
  const [friendRequests, setFriendRequests] = useState<string[]>([]);
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>({
    f1: [
      { sender: "friend", text: "Yo! Ready for a quick game in the Arena? Invite me!", timestamp: "1 hour ago" }
    ],
    f2: [
      { sender: "friend", text: "Hey cyber hero! Smashed any records today?", timestamp: "3 hours ago" }
    ]
  });
  const [posts, setPosts] = useState<FeedPost[]>(INITIAL_POSTS);
  const [activeChatFriendId, setActiveChatFriendId] = useState<string | null>(null);

  // Multiplayer Matchmaker
  const [lobbies, setLobbies] = useState<Lobby[]>(INITIAL_LOBBIES);
  const [activeLobby, setActiveLobby] = useState<Lobby | null>(null);
  const [matchingState, setMatchingState] = useState<"idle" | "searching" | "matched" | "countdown">("idle");
  const [matchingTimer, setMatchingTimer] = useState<number>(0);
  const [matchedGame, setMatchedGame] = useState<string>("");

  // Tournaments
  const [tournaments, setTournaments] = useState<Tournament[]>(INITIAL_TOURNAMENTS);

  // Arcade Highscores
  const [highScores, setHighScores] = useState({ breakout: 0, match: 0, invaders: 0, pong: 0, tictactoe: 0, carrom: 0, chess: 0, ttt3d: 0, racer3d: 0 });

  // Navigation tab status
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  // Level Up modal notifier
  const [levelUpAlert, setLevelUpAlert] = useState<{ show: boolean; oldLevel: number; newLevel: number } | null>(null);

  // ==========================================
  // LocalStorage Loading & Sync
  // ==========================================
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedProfile = localStorage.getItem("pulixo_profile");
      const savedCoins = localStorage.getItem("pulixo_coins");
      const savedGems = localStorage.getItem("pulixo_gems");
      const savedFrames = localStorage.getItem("pulixo_owned_frames");
      const savedEffects = localStorage.getItem("pulixo_owned_effects");
      const savedBadges = localStorage.getItem("pulixo_owned_badges");
      const savedHighScores = localStorage.getItem("pulixo_highscores");
      const savedSpin = localStorage.getItem("pulixo_last_spin");
      const savedMissions = localStorage.getItem("pulixo_missions");
      const savedStreak = localStorage.getItem("pulixo_streak_claimed");
      const savedTourneys = localStorage.getItem("pulixo_tournaments");

      if (savedProfile) setProfile(JSON.parse(savedProfile));
      if (savedCoins) setCoins(parseInt(savedCoins));
      if (savedGems) setGems(parseInt(savedGems));
      if (savedFrames) setOwnedFrames(JSON.parse(savedFrames));
      if (savedEffects) setOwnedEffects(JSON.parse(savedEffects));
      if (savedBadges) setOwnedBadges(JSON.parse(savedBadges));
      if (savedHighScores) setHighScores(JSON.parse(savedHighScores));
      if (savedSpin) setLastSpinTime(savedSpin);
      if (savedStreak) setHasClaimedStreak(savedStreak === "true");
      if (savedMissions) setDailyMissions(JSON.parse(savedMissions));
      if (savedTourneys) setTournaments(JSON.parse(savedTourneys));
    }
  }, []);

  const saveToStorage = (key: string, value: any) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
    }
  };

  // ==========================================
  // Core Profile/Wallets Operations
  // ==========================================
  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => {
      const updated = { ...prev, ...updates };
      saveToStorage("pulixo_profile", updated);
      return updated;
    });
  };

  const addXP = (amount: number) => {
    setProfile(prev => {
      let newXP = prev.xp + amount;
      let newLevel = prev.level;
      let target = prev.xpToNextLevel;
      let leveledUp = false;

      while (newXP >= target) {
        newXP -= target;
        newLevel += 1;
        target = Math.floor(target * 1.5);
        leveledUp = true;
      }

      const updated = {
        ...prev,
        level: newLevel,
        xp: newXP,
        xpToNextLevel: target,
      };

      if (leveledUp) {
        playLevelUp();
        setCoins(c => {
          const updatedCoins = c + 150;
          saveToStorage("pulixo_coins", updatedCoins);
          return updatedCoins;
        });
        setGems(g => {
          const updatedGems = g + 5;
          saveToStorage("pulixo_gems", updatedGems);
          return updatedGems;
        });
        setLevelUpAlert({ show: true, oldLevel: prev.level, newLevel });
      }

      saveToStorage("pulixo_profile", updated);
      return updated;
    });
  };

  const addCoins = (amount: number) => {
    setCoins(prev => {
      const updated = prev + amount;
      saveToStorage("pulixo_coins", updated);
      return updated;
    });
  };

  const addGems = (amount: number) => {
    setGems(prev => {
      const updated = prev + amount;
      saveToStorage("pulixo_gems", updated);
      return updated;
    });
  };

  const deductCurrency = (amount: number, type: "coins" | "gems"): boolean => {
    if (type === "coins") {
      if (coins < amount) return false;
      setCoins(prev => {
        const updated = prev - amount;
        saveToStorage("pulixo_coins", updated);
        return updated;
      });
      return true;
    } else {
      if (gems < amount) return false;
      setGems(prev => {
        const updated = prev - amount;
        saveToStorage("pulixo_gems", updated);
        return updated;
      });
      return true;
    }
  };

  const dismissLevelUpAlert = () => {
    setLevelUpAlert(null);
  };

  // ==========================================
  // Token Shop Customization
  // ==========================================
  const purchaseItem = (item: ShopItem): boolean => {
    const success = deductCurrency(item.price, item.currency);
    if (!success) return false;

    playCoin();
    if (item.type === "frame") {
      setOwnedFrames(prev => {
        const updated = [...prev, item.value];
        saveToStorage("pulixo_owned_frames", updated);
        return updated;
      });
      updateProfile({ avatarFrame: item.value });
      incrementMission("m4");
    } else if (item.type === "effect") {
      setOwnedEffects(prev => {
        const updated = [...prev, item.value];
        saveToStorage("pulixo_owned_effects", updated);
        return updated;
      });
      updateProfile({ nameEffect: item.value });
    } else if (item.type === "badge") {
      setOwnedBadges(prev => {
        const updated = [...prev, item.value];
        saveToStorage("pulixo_owned_badges", updated);
        return updated;
      });
      updateProfile({ title: item.value });
    }
    return true;
  };

  // ==========================================
  // Daily rewards & Mission Engine
  // ==========================================
  const spinWheel = () => {
    const rewards = [
      { type: "coins", value: 100, label: "100 Pulixo Coins" },
      { type: "coins", value: 250, label: "250 Pulixo Coins" },
      { type: "coins", value: 500, label: "500 Pulixo Coins" },
      { type: "gems", value: 3, label: "3 Pulixo Gems" },
      { type: "gems", value: 10, label: "10 Pulixo Gems" },
      { type: "badge", value: "Lucky Glitch", label: "'Lucky Glitch' Badge Title" }
    ] as const;

    const randomIndex = Math.floor(Math.random() * rewards.length);
    const chosen = rewards[randomIndex];

    if (chosen.type === "coins") {
      addCoins(chosen.value);
    } else if (chosen.type === "gems") {
      addGems(chosen.value);
    } else {
      setOwnedBadges(prev => {
        const updated = [...prev, "Lucky Glitch"];
        saveToStorage("pulixo_owned_badges", updated);
        return updated;
      });
      updateProfile({ title: "Lucky Glitch" });
    }

    const now = new Date().toISOString();
    setLastSpinTime(now);
    saveToStorage("pulixo_last_spin", now);
    
    // Auto complete mission
    incrementMission("m2");

    return chosen;
  };

  const claimDailyStreak = () => {
    if (hasClaimedStreak) return;
    playCoin();
    addCoins(150);
    addGems(2);
    setHasClaimedStreak(true);
    saveToStorage("pulixo_streak_claimed", "true");
    updateProfile({ streak: profile.streak + 1 });
  };

  const incrementMission = (missionId: string, amount = 1) => {
    setDailyMissions(prev => {
      const updated = prev.map(m => {
        if (m.id === missionId) {
          const newCount = Math.min(m.current + amount, m.target);
          const completed = newCount >= m.target;
          return { ...m, current: newCount, completed };
        }
        return m;
      });
      saveToStorage("pulixo_missions", updated);
      return updated;
    });
  };

  const claimMissionReward = (missionId: string) => {
    const mission = dailyMissions.find(m => m.id === missionId);
    if (!mission || !mission.completed || mission.claimed) return;

    playCoin();
    addCoins(mission.rewardCoins);
    addXP(mission.rewardXP);

    setDailyMissions(prev => {
      const updated = prev.map(m => (m.id === missionId ? { ...m, claimed: true } : m));
      saveToStorage("pulixo_missions", updated);
      return updated;
    });
  };

  const openMysteryBox = () => {
    const items = [
      { label: "Elite Copper Chest", coins: 80, gems: 1 },
      { label: "Neon Gold Chest", coins: 300, gems: 5 },
      { label: "Infinite Star Capsule", coins: 500, gems: 12 }
    ];
    const roll = Math.random();
    let chest = items[0];
    if (roll > 0.85) chest = items[2];
    else if (roll > 0.5) chest = items[1];

    addCoins(chest.coins);
    addGems(chest.gems);
    addXP(30);

    return chest;
  };

  const openLuckyDraw = () => {
    const titles = ["Aura Slinger", "Glitch Blade", "Ping King", "Zero Frame"];
    const chosenTitle = titles[Math.floor(Math.random() * titles.length)];

    setOwnedBadges(prev => {
      const updated = [...prev, chosenTitle];
      saveToStorage("pulixo_owned_badges", updated);
      return updated;
    });
    updateProfile({ title: chosenTitle });
    addXP(50);

    return { label: chosenTitle, rating: Math.floor(Math.random() * 5) + 95 };
  };

  // ==========================================
  // Social Systems & Interactive AI Bots
  // ==========================================
  const sendFriendRequest = (username: string): boolean => {
    if (!username || username.trim() === "") return false;
    const cleanName = username.trim();
    
    // Avoid duplicates
    if (friends.some(f => f.name.toLowerCase() === cleanName.toLowerCase())) return false;

    // Simulate adding friend after 2 seconds
    setTimeout(() => {
      const newFriend: Friend = {
        id: `f${Date.now()}`,
        name: cleanName,
        avatar: `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${cleanName}`,
        status: "online",
        badge: "Initiate"
      };

      setFriends(prev => [...prev, newFriend]);
    }, 2000);

    return true;
  };

  const acceptFriendRequest = (friendId: string) => {
    setFriendRequests(prev => prev.filter(id => id !== friendId));
  };

  const sendChatMessage = (friendId: string, text: string) => {
    if (!text || text.trim() === "") return;

    // Add user message
    const userMsg: ChatMessage = { sender: "user", text, timestamp: "Just now" };
    setMessages(prev => {
      const chat = prev[friendId] || [];
      return { ...prev, [friendId]: [...chat, userMsg] };
    });

    incrementMission("m3");

    // Simulate friend dynamic reply with typing latency
    setTimeout(() => {
      const targetFriend = friends.find(f => f.id === friendId);
      const friendName = targetFriend ? targetFriend.name : "Friend";
      
      let replyText = `Yo! Sounds cool. I am currently standard testing in ${matchedGame || "the Arena"}. Let's play together soon! 👾`;
      
      const cleanText = text.toLowerCase();
      if (cleanText.includes("hello") || cleanText.includes("hi") || cleanText.includes("hey")) {
        replyText = `Hey there, cyber warrior! Ready to queue up in the Arena today? ⚡`;
      } else if (cleanText.includes("play") || cleanText.includes("match") || cleanText.includes("game")) {
        replyText = `Absolutely! I was just warming up my reflexes. Invite me to a quick match room in the Multiplayer Arena! ⚔️`;
      } else if (cleanText.includes("level") || cleanText.includes("xp") || cleanText.includes("score")) {
        replyText = `Wow, nice stats! You're really climbing up the global esports ranks. Keep that grind going! 🚀`;
      } else if (cleanText.includes("cool") || cleanText.includes("awesome") || cleanText.includes("nice")) {
        replyText = `Haha, right on! Pulixo is definitely the slickest gaming launcher out there. 😎`;
      }

      const botReply: ChatMessage = { sender: "friend", text: replyText, timestamp: "Just now" };
      setMessages(prev => {
        const chat = prev[friendId] || [];
        return { ...prev, [friendId]: [...chat, botReply] };
      });
      playTick();
    }, 1500);
  };

  const addPost = (content: string) => {
    if (!content || content.trim() === "") return;
    const newPost: FeedPost = {
      id: `p${Date.now()}`,
      author: profile.username,
      authorAvatar: profile.avatar,
      authorFrame: profile.avatarFrame,
      content,
      timestamp: "Just now",
      likes: 0,
      liked: false,
      comments: []
    };
    setPosts(prev => [newPost, ...prev]);
    addXP(15);
  };

  const likePost = (postId: string) => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id === postId) {
          const liked = !post.liked;
          const likes = liked ? post.likes + 1 : post.likes - 1;
          return { ...post, liked, likes };
        }
        return post;
      })
    );
  };

  const addCommentToPost = (postId: string, commentText: string) => {
    if (!commentText || commentText.trim() === "") return;
    setPosts(prev =>
      prev.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [
              ...post.comments,
              { author: profile.username, text: commentText, timestamp: "Just now" }
            ]
          };
        }
        return post;
      })
    );
    addXP(5);
  };

  // ==========================================
  // Multiplayer Matching Simulation
  // ==========================================
  const startMatchmaking = (gameName: string) => {
    setMatchedGame(gameName);
    setMatchingState("searching");
    setMatchingTimer(0);
  };

  const cancelMatchmaking = () => {
    setMatchingState("idle");
    setMatchingTimer(0);
  };

  // Dynamic ticking simulation for Matchmaking search queues
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (matchingState === "searching") {
      interval = setInterval(() => {
        setMatchingTimer(t => {
          if (t >= 5) {
            // Found match! Enter countdown
            setMatchingState("matched");
            setTimeout(() => {
              setMatchingState("countdown");
              // Countdown to play
              setTimeout(() => {
                setMatchingState("idle");
                // Launch simulated match room
                const simulatedRoom: Lobby = {
                  id: `l${Date.now()}`,
                  name: `⚔️ Live Match: ${profile.username} vs. Bot_X`,
                  creator: profile.username,
                  region: "US_EAST",
                  playersCount: 2,
                  maxPlayers: 2,
                  status: "playing",
                  game: matchedGame
                };
                setActiveLobby(simulatedRoom);
                setActiveTab("arena");
              }, 3000);
            }, 2000);
            return 5;
          }
          return t + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [matchingState, matchedGame]);

  const createLobby = (name: string, gameName: string, region: string) => {
    const newLobby: Lobby = {
      id: `l${Date.now()}`,
      name: name || `Cyber Arena Lvl ${profile.level}`,
      creator: profile.username,
      region,
      playersCount: 1,
      maxPlayers: 4,
      status: "waiting",
      game: gameName
    };
    setLobbies(prev => [newLobby, ...prev]);
    setActiveLobby(newLobby);
  };

  const joinLobby = (lobbyId: string) => {
    const target = lobbies.find(l => l.id === lobbyId);
    if (!target) return;
    
    const updatedLobby = {
      ...target,
      playersCount: Math.min(target.playersCount + 1, target.maxPlayers)
    };
    setActiveLobby(updatedLobby);
  };

  const leaveLobby = () => {
    setActiveLobby(null);
  };

  // Background simulation generating lobbies randomly for alive ecosystem
  useEffect(() => {
    const interval = setInterval(() => {
      setLobbies(prev => {
        // Randomly add, update or remove lobbies to simulate other active players
        const roll = Math.random();
        if (roll > 0.85 && prev.length < 6) {
          const names = ["AeroStrike", "ByteVixen", "NeoBlade", "GigaByte", "SpeedyX", "L33tGamer"];
          const games = ["Arena PVP", "Space Invaders", "Neon Breakout", "Cyber-Match"];
          const regions = ["US_EAST", "EU_WEST", "ASIA_PACIFIC"];
          const randomName = names[Math.floor(Math.random() * names.length)];
          
          const newLobby: Lobby = {
            id: `l${Date.now()}`,
            name: `👾 ${randomName}'s Speed Vault`,
            creator: randomName,
            region: regions[Math.floor(Math.random() * regions.length)],
            playersCount: Math.floor(Math.random() * 3) + 1,
            maxPlayers: 4,
            status: "waiting",
            game: games[Math.floor(Math.random() * games.length)]
          };
          return [...prev, newLobby];
        } else if (roll < 0.2 && prev.length > 2) {
          return prev.slice(1);
        }
        return prev;
      });
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // ==========================================
  // Esports Tournament Center Bracket Simulators
  // ==========================================
  const registerForTournament = (tournamentId: string): boolean => {
    const tourney = tournaments.find(t => t.id === tournamentId);
    if (!tourney || tourney.status === "registered" || coins < tourney.entryFee) return false;

    // Deduct coins
    deductCurrency(tourney.entryFee, "coins");

    setTournaments(prev =>
      prev.map(t => {
        if (t.id === tournamentId) {
          // Fill registered slot
          const newCount = Math.min(t.registeredCount + 1, t.maxTeams);
          const status = newCount >= t.maxTeams ? "live" : "registered";
          return {
            ...t,
            registeredCount: newCount,
            status: status as any
          };
        }
        return t;
      })
    );

    addXP(30);
    return true;
  };

  const simulateTournamentMatches = (tournamentId: string) => {
    setTournaments(prev =>
      prev.map(t => {
        if (t.id === tournamentId) {
          // Progress brackets randomly
          const updatedRounds = t.rounds.map((round, rIndex) => {
            if (rIndex === 0) {
              // Quarterfinals
              const matches = round.matches.map(m => {
                const scoreA = Math.floor(Math.random() * 5) + 3;
                const scoreB = Math.floor(Math.random() * 5) + 3;
                let winner = scoreA > scoreB ? m.teamA : m.teamB;
                if (m.teamA.includes("YOU")) winner = m.teamA; // Player always wins QF for experience!
                return { ...m, scoreA, scoreB, winner };
              });
              return { ...round, matches };
            } else if (rIndex === 1) {
              // Semifinals
              const matches = [
                { id: "m5", teamA: "YOU (Registered)", teamB: "AeroStrike", scoreA: 5, scoreB: 4, winner: "YOU (Registered)" },
                { id: "m6", teamA: "ZeroCool", teamB: "VoltSpark", scoreA: 3, scoreB: 5, winner: "VoltSpark" }
              ];
              return { ...round, matches };
            } else if (rIndex === 2) {
              // Grand Finals
              const matches = [
                { id: "m7", teamA: "YOU (Registered)", teamB: "VoltSpark", scoreA: 10, scoreB: 9, winner: "YOU (Registered)" }
              ];
              return { ...round, matches };
            }
            return round;
          });

          // Reward prize to user!
          setTimeout(() => {
            playLevelUp();
            addCoins(1000);
            addGems(15);
            addXP(200);
          }, 3000);

          return {
            ...t,
            status: "completed",
            rounds: updatedRounds
          };
        }
        return t;
      })
    );
  };

  // ==========================================
  // Mini-Games High Score Management
  // ==========================================
  const saveHighScore = (game: "breakout" | "match" | "invaders" | "pong" | "tictactoe" | "carrom" | "chess" | "ttt3d" | "racer3d", score: number) => {
    setHighScores(prev => {
      const currentHigh = prev[game];
      if (score > currentHigh) {
        const updated = { ...prev, [game]: score };
        saveToStorage("pulixo_highscores", updated);
        
        // Award XP and coins for scoring new record
        addXP(50);
        addCoins(100);

        return updated;
      }
      return prev;
    });
  };

  // ==========================================
  // Context Value Assembly
  // ==========================================
  const value: GameHubContextType = {
    profile,
    coins,
    gems,
    updateProfile,
    addXP,
    addCoins,
    addGems,
    deductCurrency,

    ownedFrames,
    ownedEffects,
    ownedBadges,
    purchaseItem,

    lastSpinTime,
    spinWheel,
    claimDailyStreak,
    hasClaimedStreak,
    dailyMissions,
    incrementMission,
    claimMissionReward,
    openMysteryBox,
    openLuckyDraw,

    friends,
    friendRequests,
    messages,
    posts,
    activeChatFriendId,
    setActiveChatFriendId,
    sendChatMessage,
    sendFriendRequest,
    acceptFriendRequest,
    addPost,
    likePost,
    addCommentToPost,

    lobbies,
    activeLobby,
    matchingState,
    matchingTimer,
    startMatchmaking,
    cancelMatchmaking,
    createLobby,
    joinLobby,
    leaveLobby,

    tournaments,
    registerForTournament,
    simulateTournamentMatches,

    highScores,
    saveHighScore,

    activeTab,
    setActiveTab,
    
    levelUpAlert,
    dismissLevelUpAlert
  };

  return <GameHubContext.Provider value={value}>{children}</GameHubContext.Provider>;
};

export const useGameHub = () => {
  const context = useContext(GameHubContext);
  if (context === undefined) {
    throw new Error("useGameHub must be used within a GameHubProvider");
  }
  return context;
};
