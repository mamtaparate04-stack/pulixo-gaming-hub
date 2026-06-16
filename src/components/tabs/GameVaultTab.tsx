"use client";

import React, { useState, useEffect, useRef } from "react";
import { useGameHub } from "../../context/GameHubContext";
import { Play, Award, Coins, ChevronLeft, HelpCircle, Gamepad2, Star, Send, X, Maximize2, Minimize2 } from "lucide-react";
import { playClick, playCoin, playGlow, playTick } from "../../utils/audio";
import confetti from "canvas-confetti";

export const GameVaultTab: React.FC = () => {
  const { addXP, addCoins, saveHighScore, highScores, incrementMission, profile } = useGameHub();
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  
  // Game state controllers
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameState, setGameState] = useState<"idle" | "playing" | "gameover" | "won">("idle");
  const [currentScore, setCurrentScore] = useState(0);
  const [earnedCoins, setEarnedCoins] = useState(0);
  
  // Game mode configurations
  const [gameMode, setGameMode] = useState<"bot" | "local">("bot");
  const [pongDifficulty, setPongDifficulty] = useState<"easy" | "medium" | "hard">("medium");

  // References for Canvas games
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  // Fullscreen support
  const screenRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!screenRef.current) return;
    playClick();
    if (!document.fullscreenElement) {
      screenRef.current.requestFullscreen().catch((err) => {
        console.error("Error enabling fullscreen:", err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // ----------------------------------------------------
  // Esports Chat Sidebar state variables
  // ----------------------------------------------------
  interface ChatMsg {
    sender: string;
    text: string;
    isOpponent: boolean;
  }
  const [vaultChat, setVaultChat] = useState<ChatMsg[]>([]);
  const [vaultChatInput, setVaultChatInput] = useState("");

  // ----------------------------------------------------
  // Game 2: Memory Match state variables
  // ----------------------------------------------------
  interface MemoryCard {
    id: number;
    symbol: string;
    isFlipped: boolean;
    isMatched: boolean;
  }
  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>([]);
  const [selectedCardIds, setSelectedCardIds] = useState<number[]>([]);
  const [memoryTimer, setMemoryTimer] = useState(0);
  const [memoryIntervalId, setMemoryIntervalId] = useState<any>(null);

  const symbols = ["🏆", "💎", "👾", "⚔️", "🔥", "🚀", "⚡", "🛸"];

  // ----------------------------------------------------
  // Game 5: Tic-Tac-Toe state variables
  // ----------------------------------------------------
  const [tttBoard, setTttBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [tttIsXNext, setTttIsXNext] = useState(true);
  const [tttWinner, setTttWinner] = useState<string | null>(null);

  // ----------------------------------------------------
  // Game 7: Chess 3D state variables
  // ----------------------------------------------------
  interface ChessPiece {
    type: "p" | "r" | "n" | "b" | "q" | "k";
    color: "w" | "b";
  }
  type ChessBoard = (ChessPiece | null)[][];
  const [chessBoard, setChessBoard] = useState<ChessBoard>([]);
  const [selectedChessPiece, setSelectedChessPiece] = useState<{ r: number; c: number } | null>(null);
  const [chessValidMoves, setChessValidMoves] = useState<{ r: number; c: number }[]>([]);
  const [chessTurn, setChessTurn] = useState<"w" | "b">("w");
  const [chessWinner, setChessWinner] = useState<string | null>(null);

  // ----------------------------------------------------
  // Game 8: Cyber-Grid 3D state variables
  // ----------------------------------------------------
  const [ttt3dBoard, setTtt3dBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [ttt3dIsXNext, setTtt3dIsXNext] = useState(true);
  const [ttt3dWinner, setTtt3dWinner] = useState<string | null>(null);
  const [ttt3dHoveredCell, setTtt3dHoveredCell] = useState<number | null>(null);

  // ----------------------------------------------------
  // Game 9: Nova-Racer 3D state variables
  // ----------------------------------------------------
  const [racerSpeed, setRacerSpeed] = useState(0);

  // ==========================================
  // Opponent Banter trigger helper
  // ==========================================
  const triggerOpponentBanter = (text: string, delay = 800) => {
    const oppName = vaultChat[0]?.sender || "VoltSpark";
    setTimeout(() => {
      setVaultChat(prev => [...prev, { sender: oppName, text, isOpponent: true }]);
      playTick();
    }, delay);
  };

  const handleSendVaultChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vaultChatInput.trim()) return;
    playClick();

    const text = vaultChatInput.trim();
    setVaultChat(prev => [...prev, { sender: profile.username, text, isOpponent: false }]);
    setVaultChatInput("");

    // Opponent replies based on context keywords
    let reply = "Calculated shots only! 👍";
    const q = text.toLowerCase();
    if (q.includes("gg")) {
      reply = "GG! Let's see who holds the record.";
    } else if (q.includes("easy") || q.includes("win")) {
      reply = "Easy? Wait till I take my strike! 💀";
    } else if (q.includes("lucky") || q.includes("hacks")) {
      reply = "Pure physics calculation, no luck here! 👑";
    } else if (q.includes("hi") || q.includes("hello")) {
      reply = "Greetings! Let's compete.";
    } else if (q.includes("noob")) {
      reply = "Check the ladder before you speak! 😂";
    }

    triggerOpponentBanter(reply, 1000);
  };

  const handleSendEmoji = (emoji: string) => {
    playClick();
    setVaultChat(prev => [...prev, { sender: profile.username, text: emoji, isOpponent: false }]);

    const replies: Record<string, string> = {
      "🔥": "😮 Let's go!",
      "💀": "👍 Smashed it!",
      "👑": "👑 capture the crown!",
      "😮": "🔥 close strike!",
      "GG": "GG wp!",
      "👍": "👍 nice coordinates!",
      "🎉": "🎉 victory awaits!"
    };
    triggerOpponentBanter(replies[emoji] || "👍", 800);
  };

  // ==========================================
  // Neon Breakout Arcade Game Logic
  // ==========================================
  const startBreakout = () => {
    setGameState("playing");
    setCurrentScore(0);
    setEarnedCoins(0);
    triggerOpponentBanter("Brick grids online! Prepare to deflect. 🎮", 500);

    // Initial canvas calibration
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = 480;
      canvas.height = 320;

      let paddleWidth = 75;
      let paddleHeight = 10;
      let paddleX = (canvas.width - paddleWidth) / 2;

      let ballRadius = 6;
      let x = canvas.width / 2;
      let y = canvas.height - 30;
      let dx = 2.5 * (Math.random() > 0.5 ? 1 : -1);
      let dy = -2.5;

      let brickRowCount = 4;
      let brickColumnCount = 6;
      let brickWidth = 65;
      let brickHeight = 16;
      let brickPadding = 8;
      let brickOffsetTop = 30;
      let brickOffsetLeft = 22;

      interface Brick {
        x: number;
        y: number;
        status: number;
        color: string;
      }
      const bricks: Brick[][] = [];
      const brickColors = ["#f87171", "#c084fc", "#f472b6", "#22d3ee"];

      for (let c = 0; c < brickColumnCount; c++) {
        bricks[c] = [];
        for (let r = 0; r < brickRowCount; r++) {
          bricks[c][r] = { x: 0, y: 0, status: 1, color: brickColors[r] };
        }
      }

      let rightPressed = false;
      let leftPressed = false;

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Right" || e.key === "ArrowRight") rightPressed = true;
        else if (e.key === "Left" || e.key === "ArrowLeft") leftPressed = true;
      };

      const handleKeyUp = (e: KeyboardEvent) => {
        if (e.key === "Right" || e.key === "ArrowRight") rightPressed = false;
        else if (e.key === "Left" || e.key === "ArrowLeft") leftPressed = false;
      };

      const handleMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        const relativeX = ((e.clientX - rect.left) / (rect.width || 1)) * canvas.width;
        if (relativeX > 0 && relativeX < canvas.width) {
          paddleX = relativeX - paddleWidth / 2;
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("keyup", handleKeyUp);
      canvas.addEventListener("mousemove", handleMouseMove);

      let score = 0;

      const drawBall = () => {
        ctx.beginPath();
        ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
        ctx.fillStyle = "#475569";
        ctx.fill();
        ctx.closePath();
      };

      const drawPaddle = () => {
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(paddleX, canvas.height - paddleHeight - 5, paddleWidth, paddleHeight, 5) : ctx.rect(paddleX, canvas.height - paddleHeight - 5, paddleWidth, paddleHeight);
        ctx.fillStyle = "#a78bfa";
        ctx.fill();
        ctx.closePath();
      };

      const drawBricks = () => {
        for (let c = 0; c < brickColumnCount; c++) {
          for (let r = 0; r < brickRowCount; r++) {
            if (bricks[c][r].status === 1) {
              let brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
              let brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
              bricks[c][r].x = brickX;
              bricks[c][r].y = brickY;
              
              ctx.beginPath();
              ctx.roundRect ? ctx.roundRect(brickX, brickY, brickWidth, brickHeight, 4) : ctx.rect(brickX, brickY, brickWidth, brickHeight);
              ctx.fillStyle = bricks[c][r].color;
              ctx.fill();
              ctx.closePath();
            }
          }
        }
      };

      const collisionDetection = () => {
        for (let c = 0; c < brickColumnCount; c++) {
          for (let r = 0; r < brickRowCount; r++) {
            let b = bricks[c][r];
            if (b.status === 1) {
              if (x > b.x && x < b.x + brickWidth && y > b.y && y < b.y + brickHeight) {
                dy = -dy;
                b.status = 0;
                score += 15;
                setCurrentScore(score);
                playTick();
                
                // Win
                if (score === brickRowCount * brickColumnCount * 15) {
                  setGameState("won");
                  const coinsWon = Math.floor(score / 2);
                  setEarnedCoins(coinsWon);
                  addCoins(coinsWon);
                  addXP(40);
                  saveHighScore("breakout", score);
                  
                  if (score > 150) incrementMission("m1");

                  triggerOpponentBanter("Incredible! You cleared the entire matrix! 🎉", 200);
                  confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
                  playCoin();
                  cancelAnimationFrame(animationRef.current!);
                  return;
                }
              }
            }
          }
        }
      };

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        drawBricks();
        drawBall();
        drawPaddle();
        collisionDetection();

        if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
          dx = -dx;
          playTick();
        }

        if (y + dy < ballRadius) {
          dy = -dy;
          playTick();
        } else if (y + dy > canvas.height - ballRadius - 10) {
          if (x > paddleX && x < paddleX + paddleWidth) {
            dy = -dy;
            playTick();
          } else {
            // Defeat
            setGameState("gameover");
            const coinsWon = Math.max(Math.floor(score / 5), 5);
            setEarnedCoins(coinsWon);
            addCoins(coinsWon);
            addXP(10);
            saveHighScore("breakout", score);
            
            if (score > 150) incrementMission("m1");

            triggerOpponentBanter("Fell off the grid! Aborted. 💀", 200);
            cancelAnimationFrame(animationRef.current!);
            return;
          }
        }

        if (rightPressed && paddleX < canvas.width - paddleWidth) {
          paddleX += 5;
        } else if (leftPressed && paddleX > 0) {
          paddleX -= 5;
        }

        x += dx;
        y += dy;

        animationRef.current = requestAnimationFrame(draw);
      };

      draw();
    }, 100);
  };

  // ==========================================
  // Cyber-Match Card Match Game Logic
  // ==========================================
  const startMemoryGame = () => {
    setGameState("playing");
    setCurrentScore(0);
    setEarnedCoins(0);
    setMemoryTimer(0);
    setSelectedCardIds([]);
    triggerOpponentBanter("Visual memory test started. Match fast! 🧠", 500);

    const deck: MemoryCard[] = [...symbols, ...symbols].map((symbol, idx) => ({
      id: idx,
      symbol,
      isFlipped: false,
      isMatched: false
    }));

    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    setMemoryCards(deck);

    if (memoryIntervalId) clearInterval(memoryIntervalId);
    const interval = setInterval(() => {
      setMemoryTimer(prev => prev + 0.1);
    }, 100);
    setMemoryIntervalId(interval);
  };

  const handleCardClick = (id: number) => {
    if (selectedCardIds.length >= 2) return;
    const card = memoryCards.find(c => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    playTick();

    setMemoryCards(prev => prev.map(c => (c.id === id ? { ...c, isFlipped: true } : c)));
    const newSelected = [...selectedCardIds, id];
    setSelectedCardIds(newSelected);

    if (newSelected.length === 2) {
      const [cardA, cardB] = newSelected.map(selId => memoryCards.find(c => c.id === selId)!);
      
      if (cardA.symbol === cardB.symbol) {
        setTimeout(() => {
          setMemoryCards(prev => prev.map(c => (c.id === cardA.id || c.id === cardB.id ? { ...c, isMatched: true } : c)));
          setSelectedCardIds([]);
          playCoin();
          
          setMemoryCards(prev => {
            const allMatched = prev.every(c => c.isMatched || c.id === cardA.id || c.id === cardB.id);
            if (allMatched) {
              clearInterval(memoryIntervalId);
              setGameState("won");
              
              const finishTime = memoryTimer;
              const bonus = finishTime < 25 ? 200 : finishTime < 45 ? 100 : 50;
              setEarnedCoins(bonus);
              addCoins(bonus);
              addXP(50);
              saveHighScore("match", Math.round(finishTime));

              triggerOpponentBanter(`Synchronized! Completed in ${finishTime.toFixed(1)}s! 🎉`, 200);
              confetti({ particleCount: 70, spread: 50, origin: { y: 0.6 } });
            }
            return prev;
          });
        }, 600);
      } else {
        setTimeout(() => {
          setMemoryCards(prev => prev.map(c => (c.id === cardA.id || c.id === cardB.id ? { ...c, isFlipped: false } : c)));
          setSelectedCardIds([]);
        }, 1000);
      }
    }
  };

  // ==========================================
  // Space Invaders CSS Laser Game Logic
  // ==========================================
  const startSpaceInvaders = () => {
    setGameState("playing");
    setCurrentScore(0);
    setEarnedCoins(0);
    triggerOpponentBanter("Dodge spikes and shoot deep! Invaders drop. 👾", 500);

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = 480;
      canvas.height = 320;

      let shipWidth = 26;
      let shipHeight = 15;
      let shipX = (canvas.width - shipWidth) / 2;
      let shipSpeed = 4;

      interface Laser {
        x: number;
        y: number;
        active: boolean;
      }
      const lasers: Laser[] = [];

      interface Invader {
        x: number;
        y: number;
        width: number;
        height: number;
        alive: boolean;
      }
      const invaders: Invader[] = [];
      const rows = 3;
      const cols = 7;
      const invaderWidth = 24;
      const invaderHeight = 16;
      const invaderPadding = 12;
      const invOffsetLeft = 40;
      const invOffsetTop = 30;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          invaders.push({
            x: c * (invaderWidth + invaderPadding) + invOffsetLeft,
            y: r * (invaderHeight + invaderPadding) + invOffsetTop,
            width: invaderWidth,
            height: invaderHeight,
            alive: true
          });
        }
      }

      let invaderDirection = 1;
      let invaderSpeed = 0.5;
      let invaderDrop = 6;

      let leftPressed = false;
      let rightPressed = false;
      let spacePressed = false;
      let lastShotTime = 0;

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "ArrowLeft" || e.key === "Left") leftPressed = true;
        if (e.key === "ArrowRight" || e.key === "Right") rightPressed = true;
        if (e.key === " " || e.key === "Spacebar") {
          spacePressed = true;
          e.preventDefault();
        }
      };

      const handleKeyUp = (e: KeyboardEvent) => {
        if (e.key === "ArrowLeft" || e.key === "Left") leftPressed = false;
        if (e.key === "ArrowRight" || e.key === "Right") rightPressed = false;
        if (e.key === " " || e.key === "Spacebar") spacePressed = false;
      };

      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("keyup", handleKeyUp);

      let score = 0;

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (leftPressed && shipX > 0) shipX -= shipSpeed;
        if (rightPressed && shipX < canvas.width - shipWidth) shipX += shipSpeed;

        const now = Date.now();
        if (spacePressed && now - lastShotTime > 300) {
          lasers.push({
            x: shipX + shipWidth / 2 - 1.5,
            y: canvas.height - shipHeight - 12,
            active: true
          });
          lastShotTime = now;
          playTick();
        }

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(shipX, canvas.height - 10);
        ctx.lineTo(shipX + shipWidth / 2, canvas.height - 10 - shipHeight);
        ctx.lineTo(shipX + shipWidth, canvas.height - 10);
        ctx.closePath();
        ctx.fillStyle = "#f472b6";
        ctx.fill();
        ctx.restore();

        lasers.forEach(laser => {
          if (!laser.active) return;
          laser.y -= 5;
          ctx.save();
          ctx.fillStyle = "#06b6d4";
          ctx.fillRect(laser.x, laser.y, 3, 8);
          ctx.restore();
        });

        let touchWall = false;
        invaders.forEach(inv => {
          if (!inv.alive) return;
          inv.x += invaderSpeed * invaderDirection;

          if (inv.x + inv.width > canvas.width - 20 || inv.x < 20) {
            touchWall = true;
          }
        });

        if (touchWall) {
          invaderDirection *= -1;
          invaders.forEach(inv => {
            if (inv.alive) inv.y += invaderDrop;
          });
        }

        let invadersLeft = 0;
        invaders.forEach(inv => {
          if (!inv.alive) return;
          invadersLeft++;

          ctx.save();
          ctx.fillStyle = "#34d399";
          ctx.beginPath();
          ctx.roundRect ? ctx.roundRect(inv.x, inv.y, inv.width, inv.height, 4) : ctx.rect(inv.x, inv.y, inv.width, inv.height);
          ctx.fill();
          ctx.closePath();
          
          ctx.fillStyle = "#334155";
          ctx.fillRect(inv.x + 5, inv.y + 5, 3, 3);
          ctx.fillRect(inv.x + inv.width - 8, inv.y + 5, 3, 3);
          ctx.restore();

          if (inv.y + inv.height > canvas.height - 25) {
            setGameState("gameover");
            const coinsWon = Math.max(Math.floor(score / 5), 5);
            setEarnedCoins(coinsWon);
            addCoins(coinsWon);
            addXP(10);
            saveHighScore("invaders", score);
            triggerOpponentBanter("Overrun! Invasion successful! 💀", 200);
            cancelAnimationFrame(animationRef.current!);
            return;
          }
        });

        lasers.forEach(laser => {
          if (!laser.active) return;
          invaders.forEach(inv => {
            if (inv.alive && laser.x > inv.x && laser.x < inv.x + inv.width && laser.y > inv.y && laser.y < inv.y + inv.height) {
              inv.alive = false;
              laser.active = false;
              score += 20;
              setCurrentScore(score);
              playTick();
            }
          });
        });

        lasers.forEach((laser, idx) => {
          if (laser.y < 0) lasers.splice(idx, 1);
        });

        if (invadersLeft === 0) {
          setGameState("won");
          const coinsWon = Math.floor(score / 2);
          setEarnedCoins(coinsWon);
          addCoins(coinsWon);
          addXP(50);
          saveHighScore("invaders", score);
          
          triggerOpponentBanter("Grid secured! Awesome shooting! 🎉", 200);
          confetti({ particleCount: 75, spread: 60, origin: { y: 0.6 } });
          playCoin();
          cancelAnimationFrame(animationRef.current!);
          return;
        }

        animationRef.current = requestAnimationFrame(draw);
      };

      draw();
    }, 100);
  };

  // ==========================================
  // Cyber-Pong (AI & Pass-and-Play) Game Logic
  // ==========================================
  const startPong = () => {
    setGameState("playing");
    setCurrentScore(0);
    setEarnedCoins(0);
    triggerOpponentBanter("Table active. Deflect the trajectory! ⚔️", 500);

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = 480;
      canvas.height = 320;

      let paddleWidth = 10;
      let paddleHeight = 60;
      let leftPaddleY = (canvas.height - paddleHeight) / 2;
      let rightPaddleY = (canvas.height - paddleHeight) / 2;
      let paddleSpeed = 4.5;

      let scoreP1 = 0;
      let scoreP2 = 0;

      let ballSize = 6;
      let ballX = canvas.width / 2;
      let ballY = canvas.height / 2;
      let ballSpeedX = 3 * (Math.random() > 0.5 ? 1 : -1);
      let ballSpeedY = 1.5 * (Math.random() - 0.5);

      let wPressed = false;
      let sPressed = false;
      let upPressed = false;
      let downPressed = false;

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "w" || e.key === "W") wPressed = true;
        if (e.key === "s" || e.key === "S") sPressed = true;
        if (e.key === "ArrowUp" || e.key === "Up") {
          upPressed = true;
          e.preventDefault();
        }
        if (e.key === "ArrowDown" || e.key === "Down") {
          downPressed = true;
          e.preventDefault();
        }
      };

      const handleKeyUp = (e: KeyboardEvent) => {
        if (e.key === "w" || e.key === "W") wPressed = false;
        if (e.key === "s" || e.key === "S") sPressed = false;
        if (e.key === "ArrowUp" || e.key === "Up") upPressed = false;
        if (e.key === "ArrowDown" || e.key === "Down") downPressed = false;
      };

      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("keyup", handleKeyUp);

      const resetBall = () => {
        ballX = canvas.width / 2;
        ballY = canvas.height / 2;
        ballSpeedX = -ballSpeedX;
        ballSpeedY = 2 * (Math.random() - 0.5);
      };

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (wPressed && leftPaddleY > 0) leftPaddleY -= paddleSpeed;
        if (sPressed && leftPaddleY < canvas.height - paddleHeight) leftPaddleY += paddleSpeed;

        if (gameMode === "local") {
          if (upPressed && rightPaddleY > 0) rightPaddleY -= paddleSpeed;
          if (downPressed && rightPaddleY < canvas.height - paddleHeight) rightPaddleY += paddleSpeed;
        } else {
          const targetY = ballY - paddleHeight / 2;
          let diffY = targetY - rightPaddleY;
          let maxSpeed = pongDifficulty === "easy" ? 1.5 : pongDifficulty === "medium" ? 2.6 : 3.8;
          if (Math.abs(diffY) > 5) {
            rightPaddleY += Math.sign(diffY) * Math.min(Math.abs(diffY), maxSpeed);
          }
        }

        ctx.save();
        ctx.fillStyle = "#c4b5fd";
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(10, leftPaddleY, paddleWidth, paddleHeight, 5) : ctx.fillRect(10, leftPaddleY, paddleWidth, paddleHeight);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.fillStyle = gameMode === "local" ? "#fbcfe8" : "#a5f3fc";
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(canvas.width - 20, rightPaddleY, paddleWidth, paddleHeight, 5) : ctx.fillRect(canvas.width - 20, rightPaddleY, paddleWidth, paddleHeight);
        ctx.fill();
        ctx.restore();

        ballX += ballSpeedX;
        ballY += ballSpeedY;

        if (ballY - ballSize < 0 || ballY + ballSize > canvas.height) {
          ballSpeedY = -ballSpeedY;
          playTick();
        }

        if (ballX - ballSize < 20 && ballX - ballSize > 10) {
          if (ballY > leftPaddleY && ballY < leftPaddleY + paddleHeight) {
            ballSpeedX = -ballSpeedX;
            const relativeIntersectY = (leftPaddleY + (paddleHeight / 2)) - ballY;
            const normalizedIntersectY = relativeIntersectY / (paddleHeight / 2);
            ballSpeedY = -normalizedIntersectY * 3.5;
            ballSpeedX *= 1.05;
            playTick();
          }
        }

        if (ballX + ballSize > canvas.width - 20 && ballX + ballSize < canvas.width - 10) {
          if (ballY > rightPaddleY && ballY < rightPaddleY + paddleHeight) {
            ballSpeedX = -ballSpeedX;
            const relativeIntersectY = (rightPaddleY + (paddleHeight / 2)) - ballY;
            const normalizedIntersectY = relativeIntersectY / (paddleHeight / 2);
            ballSpeedY = -normalizedIntersectY * 3.5;
            ballSpeedX *= 1.05;
            playTick();
          }
        }

        if (ballX < 0) {
          scoreP2++;
          playCoin();
          if (scoreP2 >= 5) {
            if (gameMode === "bot") {
              setGameState("gameover");
              setEarnedCoins(10);
              addCoins(10);
              addXP(10);
              triggerOpponentBanter("Yes! Match point secured. 💀", 200);
            } else {
              setGameState("won");
              setEarnedCoins(60);
              addCoins(60);
              addXP(30);
            }
            saveHighScore("pong", Math.max(scoreP1, scoreP2));
            cancelAnimationFrame(animationRef.current!);
            return;
          }
          resetBall();
        } else if (ballX > canvas.width) {
          scoreP1++;
          playCoin();
          if (scoreP1 >= 5) {
            setGameState("won");
            const prize = gameMode === "bot" ? (pongDifficulty === "hard" ? 180 : pongDifficulty === "medium" ? 100 : 60) : 60;
            setEarnedCoins(prize);
            addCoins(prize);
            addXP(40);
            saveHighScore("pong", Math.max(scoreP1, scoreP2));
            
            triggerOpponentBanter("GG wp! Too fast for me. 🎉", 200);
            confetti({ particleCount: 70, spread: 50, origin: { y: 0.6 } });
            cancelAnimationFrame(animationRef.current!);
            return;
          }
          resetBall();
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(ballX, ballY, ballSize, 0, Math.PI * 2);
        ctx.fillStyle = "#64748b";
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = "rgba(0,0,0,0.06)";
        ctx.setLineDash([5, 10]);
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2, 0);
        ctx.lineTo(canvas.width / 2, canvas.height);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.fillStyle = "rgba(30, 41, 59, 0.35)";
        ctx.font = "bold 20px 'Inter', sans-serif";
        ctx.fillText(scoreP1.toString(), canvas.width / 2 - 40, 30);
        ctx.fillText(scoreP2.toString(), canvas.width / 2 + 25, 30);
        ctx.restore();

        animationRef.current = requestAnimationFrame(draw);
      };

      draw();
    }, 100);
  };

  // ==========================================
  // Cyber-Grid (Tic-Tac-Toe) Game Logic
  // ==========================================
  const startTicTacToe = () => {
    setGameState("playing");
    setCurrentScore(0);
    setEarnedCoins(0);
    setTttBoard(Array(9).fill(null));
    setTttIsXNext(true);
    setTttWinner(null);
    triggerOpponentBanter("3x3 Matrix Grid active. Place your cards! ⚔️", 500);
  };

  const checkTttWinner = (board: (string | null)[]) => {
    const winLines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < winLines.length; i++) {
      const [a, b, c] = winLines[i];
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    if (board.every(cell => cell !== null)) return "draw";
    return null;
  };

  const getBotMove = (board: (string | null)[]) => {
    const winLines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (let i = 0; i < winLines.length; i++) {
      const [a, b, c] = winLines[i];
      if (board[a] === "O" && board[b] === "O" && board[c] === null) return c;
      if (board[a] === "O" && board[c] === "O" && board[b] === null) return b;
      if (board[b] === "O" && board[c] === "O" && board[a] === null) return a;
    }

    for (let i = 0; i < winLines.length; i++) {
      const [a, b, c] = winLines[i];
      if (board[a] === "X" && board[b] === "X" && board[c] === null) return c;
      if (board[a] === "X" && board[c] === "X" && board[b] === null) return b;
      if (board[b] === "X" && board[c] === "X" && board[a] === null) return a;
    }

    if (board[4] === null) return 4;

    const corners = [0, 2, 6, 8];
    const freeCorners = corners.filter(idx => board[idx] === null);
    if (freeCorners.length > 0) {
      return freeCorners[Math.floor(Math.random() * freeCorners.length)];
    }

    const freeSlots = board.map((val, idx) => val === null ? idx : null).filter(idx => idx !== null) as number[];
    return freeSlots[Math.floor(Math.random() * freeSlots.length)];
  };

  const handleTttCellClick = (idx: number) => {
    if (tttBoard[idx] || tttWinner || gameState !== "playing") return;
    if (gameMode === "bot" && !tttIsXNext) return;

    playTick();
    const nextBoard = [...tttBoard];
    const activeSign = tttIsXNext ? "X" : "O";
    nextBoard[idx] = activeSign;
    setTttBoard(nextBoard);

    const result = checkTttWinner(nextBoard);
    if (result) {
      setTttWinner(result);
      if (result === "draw") {
        setGameState("won");
        setEarnedCoins(20);
        addCoins(20);
        addXP(15);
        triggerOpponentBanter("Solid draw! Perfect block layouts. 👍", 200);
      } else {
        setGameState(result === "X" ? "won" : "gameover");
        const reward = result === "X" ? (gameMode === "bot" ? 80 : 50) : 5;
        setEarnedCoins(reward);
        addCoins(reward);
        addXP(result === "X" ? 30 : 5);
        saveHighScore("tictactoe", 100);
        
        if (result === "X") {
          triggerOpponentBanter("Excellent alignment! GG! 🎉", 200);
          confetti({ particleCount: 60, spread: 45, origin: { y: 0.6 } });
          playCoin();
        } else {
          triggerOpponentBanter("Line locked! EASY WIN! 💀", 200);
        }
      }
      return;
    }

    setTttIsXNext(!tttIsXNext);
  };

  useEffect(() => {
    if (selectedGame === "Cyber-Grid-War" && gameState === "playing" && gameMode === "bot" && !tttIsXNext && !tttWinner) {
      const timer = setTimeout(() => {
        const botMove = getBotMove(tttBoard);
        if (botMove !== undefined && botMove !== null) {
          playTick();
          const nextBoard = [...tttBoard];
          nextBoard[botMove] = "O";
          setTttBoard(nextBoard);

          const result = checkTttWinner(nextBoard);
          if (result) {
            setTttWinner(result);
            if (result === "draw") {
              setGameState("won");
              setEarnedCoins(20);
              addCoins(20);
              addXP(15);
              triggerOpponentBanter("Draw game! Close sync.", 200);
            } else {
              setGameState("gameover");
              setEarnedCoins(5);
              addCoins(5);
              addXP(5);
              triggerOpponentBanter("Line captures! EASY WIN! 💀", 200);
            }
          } else {
            setTttIsXNext(true);
          }
        }
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [tttIsXNext, tttWinner, gameState, selectedGame, gameMode, tttBoard]);

  // ==========================================
  // Cyber-Carrom (Advanced Physics Game) Logic
  // ==========================================
  const startCarrom = () => {
    setGameState("playing");
    setCurrentScore(0);
    setEarnedCoins(0);
    triggerOpponentBanter("Volumetric Carrom Board online! Strike the pucks! 🎯", 500);

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = 480;
      canvas.height = 320;

      const boardX = 40;
      const boardY = 10;
      const boardWidth = 400;
      const boardHeight = 300;
      
      const pockets = [
        { x: boardX + 15, y: boardY + 15 },
        { x: boardX + boardWidth - 15, y: boardY + 15 },
        { x: boardX + 15, y: boardY + boardHeight - 15 },
        { x: boardX + boardWidth - 15, y: boardY + boardHeight - 15 }
      ];
      
      interface Piece {
        x: number;
        y: number;
        vx: number;
        vy: number;
        radius: number;
        mass: number;
        type: "striker" | "white" | "black" | "queen";
        alive: boolean;
        color: string;
      }

      let pieces: Piece[] = [];
      
      const resetBoard = () => {
        pieces = [];
        
        // Striker
        pieces.push({
          x: boardX + boardWidth / 2,
          y: boardY + boardHeight - 45,
          vx: 0,
          vy: 0,
          radius: 11,
          mass: 4,
          type: "striker",
          alive: true,
          color: "#3b82f6"
        });

        // Queen (Red)
        pieces.push({
          x: boardX + boardWidth / 2,
          y: boardY + boardHeight / 2,
          vx: 0,
          vy: 0,
          radius: 7.5,
          mass: 2,
          type: "queen",
          alive: true,
          color: "#ef4444"
        });

        // White discs (3 pieces)
        const offset = 16;
        pieces.push({ x: boardX + boardWidth / 2 - offset, y: boardY + boardHeight / 2 - offset, vx: 0, vy: 0, radius: 7.5, mass: 2, type: "white", alive: true, color: "#ffffff" });
        pieces.push({ x: boardX + boardWidth / 2 + offset, y: boardY + boardHeight / 2 - offset, vx: 0, vy: 0, radius: 7.5, mass: 2, type: "white", alive: true, color: "#ffffff" });
        pieces.push({ x: boardX + boardWidth / 2, y: boardY + boardHeight / 2 + offset, vx: 0, vy: 0, radius: 7.5, mass: 2, type: "white", alive: true, color: "#ffffff" });

        // Black discs (3 pieces)
        pieces.push({ x: boardX + boardWidth / 2 - offset, y: boardY + boardHeight / 2 + offset, vx: 0, vy: 0, radius: 7.5, mass: 2, type: "black", alive: true, color: "#1e293b" });
        pieces.push({ x: boardX + boardWidth / 2 + offset, y: boardY + boardHeight / 2 + offset, vx: 0, vy: 0, radius: 7.5, mass: 2, type: "black", alive: true, color: "#1e293b" });
        pieces.push({ x: boardX + boardWidth / 2, y: boardY + boardHeight / 2 - offset, vx: 0, vy: 0, radius: 7.5, mass: 2, type: "black", alive: true, color: "#1e293b" });
      };

      resetBoard();

      let activeTurn: "player" | "cpu" = "player";
      let isAiming = false;
      let isMoving = false;
      let dragStart = { x: 0, y: 0 };
      let dragCurrent = { x: 0, y: 0 };
      
      let score = 0;
      
      const handleMouseDown = (e: MouseEvent) => {
        if (activeTurn !== "player" || isMoving || gameState !== "playing") return;
        const rect = canvas.getBoundingClientRect();
        const clickX = ((e.clientX - rect.left) / (rect.width || 1)) * canvas.width;
        const clickY = ((e.clientY - rect.top) / (rect.height || 1)) * canvas.height;
        
        const striker = pieces.find(p => p.type === "striker" && p.alive);
        if (!striker) return;
        
        const dist = Math.hypot(clickX - striker.x, clickY - striker.y);
        if (dist < striker.radius + 10) {
          isAiming = true;
          dragStart = { x: striker.x, y: striker.y };
          dragCurrent = { x: clickX, y: clickY };
        }
      };

      const handleMouseMove = (e: MouseEvent) => {
        if (!isAiming) return;
        const rect = canvas.getBoundingClientRect();
        dragCurrent = {
          x: ((e.clientX - rect.left) / (rect.width || 1)) * canvas.width,
          y: ((e.clientY - rect.top) / (rect.height || 1)) * canvas.height
        };
      };

      const handleMouseUp = () => {
        if (!isAiming) return;
        isAiming = false;
        
        const striker = pieces.find(p => p.type === "striker" && p.alive);
        if (!striker) return;
        
        const dx = dragStart.x - dragCurrent.x;
        const dy = dragStart.y - dragCurrent.y;
        
        // Launch striker
        striker.vx = dx * 0.14;
        striker.vy = dy * 0.14;
        isMoving = true;
        playTick();
      };

      canvas.addEventListener("mousedown", handleMouseDown);
      canvas.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);

      const executeCpuTurn = () => {
        triggerOpponentBanter("My turn to strike... Watch this rebound angle! 🎯", 600);
        
        setTimeout(() => {
          const striker = pieces.find(p => p.type === "striker");
          if (!striker) return;
          
          const targets = pieces.filter(p => p.alive && (p.type === "black" || p.type === "queen"));
          if (targets.length === 0) return;
          
          const target = targets[Math.floor(Math.random() * targets.length)];
          const dx = target.x - striker.x;
          const dy = target.y - striker.y;
          const angle = Math.atan2(dy, dx);
          
          const speed = 7.5;
          striker.vx = Math.cos(angle) * speed;
          striker.vy = Math.sin(angle) * speed;
          isMoving = true;
          activeTurn = "player";
          playTick();
        }, 1800);
      };

      const updatePhysics = () => {
        let moving = false;
        
        pieces.forEach(p => {
          if (!p.alive) return;
          p.x += p.vx;
          p.y += p.vy;
          
          p.vx *= 0.985;
          p.vy *= 0.985;
          
          if (Math.hypot(p.vx, p.vy) > 0.05) {
            moving = true;
          } else {
            p.vx = 0;
            p.vy = 0;
          }
          
          if (p.x - p.radius < boardX) {
            p.x = boardX + p.radius;
            p.vx = -p.vx * 0.85;
            playTick();
          }
          if (p.x + p.radius > boardX + boardWidth) {
            p.x = boardX + boardWidth - p.radius;
            p.vx = -p.vx * 0.85;
            playTick();
          }
          if (p.y - p.radius < boardY) {
            p.y = boardY + p.radius;
            p.vy = -p.vy * 0.85;
            playTick();
          }
          if (p.y + p.radius > boardY + boardHeight) {
            p.y = boardY + boardHeight - p.radius;
            p.vy = -p.vy * 0.85;
            playTick();
          }
        });

        for (let i = 0; i < pieces.length; i++) {
          const p1 = pieces[i];
          if (!p1.alive) continue;
          for (let j = i + 1; j < pieces.length; j++) {
            const p2 = pieces[j];
            if (!p2.alive) continue;
            
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const dist = Math.hypot(dx, dy);
            
            if (dist < p1.radius + p2.radius) {
              const overlap = (p1.radius + p2.radius) - dist;
              const nx = dx / dist;
              const ny = dy / dist;
              
              p1.x -= nx * overlap * 0.5;
              p1.y -= ny * overlap * 0.5;
              p2.x += nx * overlap * 0.5;
              p2.y += ny * overlap * 0.5;
              
              const kx = p1.vx - p2.vx;
              const ky = p1.vy - p2.vy;
              const pVal = 2 * (nx * kx + ny * ky) / (p1.mass + p2.mass);
              
              p1.vx -= pVal * p2.mass * nx;
              p1.vy -= pVal * p2.mass * ny;
              p2.vx += pVal * p1.mass * nx;
              p2.vy += pVal * p1.mass * ny;
              
              playTick();
            }
          }
        }

        pieces.forEach(p => {
          if (!p.alive) return;
          pockets.forEach(pocket => {
            const dist = Math.hypot(p.x - pocket.x, p.y - pocket.y);
            if (dist < 15 + p.radius * 0.4) {
              p.alive = false;
              p.vx = 0;
              p.vy = 0;
              playCoin();
              
              if (p.type === "white") {
                score += 50;
                setCurrentScore(score);
                triggerOpponentBanter("Excellent strike! Nice white disc pocket! 😮", 600);
              } else if (p.type === "black") {
                triggerOpponentBanter("Captured! That pocket belongs to me. 👍", 600);
              } else if (p.type === "queen") {
                score += 150;
                setCurrentScore(score);
                triggerOpponentBanter("Unbelievable captures!captured the Red Queen! 🎉", 600);
              } else if (p.type === "striker") {
                score = Math.max(score - 20, 0);
                setCurrentScore(score);
                triggerOpponentBanter("Foul scratch! Deducting points. 💀", 600);
                
                setTimeout(() => {
                  p.x = boardX + boardWidth / 2;
                  p.y = boardY + boardHeight - 45;
                  p.vx = 0;
                  p.vy = 0;
                  p.alive = true;
                }, 2000);
              }
            }
          });
        });

        if (isMoving && !moving) {
          isMoving = false;
          
          const striker = pieces.find(p => p.type === "striker");
          if (striker && striker.alive) {
            striker.x = boardX + boardWidth / 2;
            striker.y = boardY + boardHeight - 45;
            striker.vx = 0;
            striker.vy = 0;
          }

          const activeWhites = pieces.filter(p => p.type === "white" && p.alive).length;
          const activeBlacks = pieces.filter(p => p.type === "black" && p.alive).length;
          
          if (activeWhites === 0) {
            setGameState("won");
            const prize = score + 100;
            setEarnedCoins(prize);
            addCoins(prize);
            addXP(60);
            saveHighScore("carrom", score);
            
            triggerOpponentBanter("Incredible captures! You beat me! 🎉", 200);
            confetti({ particleCount: 75, spread: 50, origin: { y: 0.6 } });
            cancelAnimationFrame(animationRef.current!);
            return;
          } else if (activeBlacks === 0) {
            setGameState("gameover");
            const pityCoins = Math.max(Math.floor(score / 4), 10);
            setEarnedCoins(pityCoins);
            addCoins(pityCoins);
            addXP(15);
            saveHighScore("carrom", score);
            
            triggerOpponentBanter("Nice try! I won this round. 💀", 200);
            cancelAnimationFrame(animationRef.current!);
            return;
          }

          if (activeTurn === "player") {
            activeTurn = "cpu";
            executeCpuTurn();
          } else {
            activeTurn = "player";
          }
        }
      };

      const drawBoard = () => {
        ctx.fillStyle = "#e2e8f0";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#ffffff";
        ctx.shadowBlur = 6;
        ctx.shadowColor = "rgba(0,0,0,0.06)";
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(boardX, boardY, boardWidth, boardHeight, 16) : ctx.rect(boardX, boardY, boardWidth, boardHeight);
        ctx.fill();
        ctx.strokeStyle = "#c4b5fd";
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.closePath();

        pockets.forEach(pocket => {
          ctx.beginPath();
          ctx.arc(pocket.x, pocket.y, 14, 0, Math.PI * 2);
          ctx.fillStyle = "#475569";
          ctx.fill();
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.closePath();
        });

        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(boardX + 35, boardY + 35, boardWidth - 70, boardHeight - 70);

        if (isAiming) {
          const striker = pieces.find(p => p.type === "striker");
          if (striker) {
            ctx.beginPath();
            ctx.moveTo(striker.x, striker.y);
            const dx = dragStart.x - dragCurrent.x;
            const dy = dragStart.y - dragCurrent.y;
            ctx.lineTo(striker.x + dx, striker.y + dy);
            ctx.strokeStyle = "#f472b6";
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 4]);
            ctx.stroke();
            ctx.closePath();
            ctx.setLineDash([]);
          }
        }

        pieces.forEach(p => {
          if (!p.alive) return;
          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(0,0,0,0.1)";
          ctx.fill();
          ctx.strokeStyle = p.type === "striker" ? "#1d4ed8" : "#cbd5e1";
          ctx.lineWidth = p.type === "striker" ? 2 : 1;
          ctx.stroke();
          ctx.closePath();
          ctx.restore();
        });
      };

      const draw = () => {
        updatePhysics();
        drawBoard();
        animationRef.current = requestAnimationFrame(draw);
      };

      draw();
    }, 100);
  };

  // ==========================================
  // Cyber-Chess 3D (Isometric Projection Chess)
  // ==========================================
  const getChessValidMoves = (r: number, c: number, board: ChessBoard): { r: number; c: number }[] => {
    const piece = board[r]?.[c];
    if (!piece) return [];
    const moves: { r: number; c: number }[] = [];
    const color = piece.color;
    const oppColor = color === "w" ? "b" : "w";

    const inBounds = (row: number, col: number) => row >= 0 && row < 8 && col >= 0 && col < 8;

    if (piece.type === "p") {
      const dir = color === "w" ? -1 : 1;
      if (inBounds(r + dir, c) && board[r + dir][c] === null) {
        moves.push({ r: r + dir, c });
        const startRow = color === "w" ? 6 : 1;
        if (r === startRow && board[r + dir * 2][c] === null) {
          moves.push({ r: r + dir * 2, c });
        }
      }
      const captureCols = [c - 1, c + 1];
      captureCols.forEach(cc => {
        if (inBounds(r + dir, cc)) {
          const target = board[r + dir][cc];
          if (target && target.color === oppColor) {
            moves.push({ r: r + dir, c: cc });
          }
        }
      });
    } else if (piece.type === "r") {
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      dirs.forEach(([dr, dc]) => {
        let currR = r + dr;
        let currC = c + dc;
        while (inBounds(currR, currC)) {
          const target = board[currR][currC];
          if (target === null) {
            moves.push({ r: currR, c: currC });
          } else {
            if (target.color === oppColor) moves.push({ r: currR, c: currC });
            break;
          }
          currR += dr;
          currC += dc;
        }
      });
    } else if (piece.type === "b") {
      const dirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      dirs.forEach(([dr, dc]) => {
        let currR = r + dr;
        let currC = c + dc;
        while (inBounds(currR, currC)) {
          const target = board[currR][currC];
          if (target === null) {
            moves.push({ r: currR, c: currC });
          } else {
            if (target.color === oppColor) moves.push({ r: currR, c: currC });
            break;
          }
          currR += dr;
          currC += dc;
        }
      });
    } else if (piece.type === "q") {
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];
      dirs.forEach(([dr, dc]) => {
        let currR = r + dr;
        let currC = c + dc;
        while (inBounds(currR, currC)) {
          const target = board[currR][currC];
          if (target === null) {
            moves.push({ r: currR, c: currC });
          } else {
            if (target.color === oppColor) moves.push({ r: currR, c: currC });
            break;
          }
          currR += dr;
          currC += dc;
        }
      });
    } else if (piece.type === "n") {
      const offsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
      offsets.forEach(([dr, dc]) => {
        const currR = r + dr;
        const currC = c + dc;
        if (inBounds(currR, currC)) {
          const target = board[currR][currC];
          if (target === null || target.color === oppColor) {
            moves.push({ r: currR, c: currC });
          }
        }
      });
    } else if (piece.type === "k") {
      const dirs = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
      dirs.forEach(([dr, dc]) => {
        const currR = r + dr;
        const currC = c + dc;
        if (inBounds(currR, currC)) {
          const target = board[currR][currC];
          if (target === null || target.color === oppColor) {
            moves.push({ r: currR, c: currC });
          }
        }
      });
    }

    return moves;
  };

  // ==========================================
  // Cyber-Chess 2D
  // ==========================================
  const startChess2D = () => {
    setGameState("playing");
    setCurrentScore(0);
    setEarnedCoins(0);
    setChessTurn("w");
    setChessWinner(null);
    setSelectedChessPiece(null);
    setChessValidMoves([]);
    triggerOpponentBanter("Tactile top-down 2D Chess initialized. Make your opening move! ♟️⚔️", 500);

    const initialBoard: ChessBoard = Array(8).fill(null).map(() => Array(8).fill(null));
    const piecesOrder: ChessPiece["type"][] = ["r", "n", "b", "q", "k", "b", "n", "r"];
    for (let c = 0; c < 8; c++) {
      initialBoard[0][c] = { type: piecesOrder[c], color: "b" };
      initialBoard[1][c] = { type: "p", color: "b" };
      initialBoard[6][c] = { type: "p", color: "w" };
      initialBoard[7][c] = { type: piecesOrder[c], color: "w" };
    }
    setChessBoard(initialBoard);

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = 480;
      canvas.height = 320;

      let localBoard = initialBoard;
      let localSelectedPiece: { r: number; c: number } | null = null;
      let localValidMoves: { r: number; c: number }[] = [];
      let localTurn: "w" | "b" = "w";
      let localWinner: string | null = null;

      const boardX = 112; 
      const boardY = 32;  
      const cellSize = 32;

      const toScreen = (row: number, col: number) => {
        const x = boardX + col * cellSize;
        const y = boardY + row * cellSize;
        return { x, y };
      };

      const toGrid = (sx: number, sy: number) => {
        const col = Math.floor((sx - boardX) / cellSize);
        const row = Math.floor((sy - boardY) / cellSize);
        return { row, col };
      };

      const executeCpuChessTurn = () => {
        triggerOpponentBanter("Evaluating board states... 🤖", 600);
        setTimeout(() => {
          const allCpuMoves: { from: { r: number; c: number }; to: { r: number; c: number }; score: number }[] = [];
          for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
              const piece = localBoard[r]?.[c];
              if (piece && piece.color === "b") {
                const moves = getChessValidMoves(r, c, localBoard);
                moves.forEach(m => {
                  let moveScore = Math.random() * 1.5;
                  const destPiece = localBoard[m.r][m.c];
                  if (destPiece) {
                    const values = { p: 10, n: 30, b: 30, r: 50, q: 90, k: 999 };
                    moveScore += values[destPiece.type] || 10;
                  }
                  allCpuMoves.push({ from: { r, c }, to: m, score: moveScore });
                });
              }
            }
          }

          if (allCpuMoves.length === 0) {
            setGameState("won");
            addCoins(100);
            addXP(40);
            setChessWinner("w");
            triggerOpponentBanter("Checkmate! You are the grandmaster of this arcade. 🎉", 200);
            confetti({ particleCount: 75, spread: 60, origin: { y: 0.6 } });
            return;
          }

          allCpuMoves.sort((a, b) => b.score - a.score);
          const chosenMove = allCpuMoves[0];
          const nextBoard = localBoard.map(r => [...r]);
          const movingPiece = nextBoard[chosenMove.from.r][chosenMove.from.c];
          const targetPiece = nextBoard[chosenMove.to.r][chosenMove.to.c];

          nextBoard[chosenMove.to.r][chosenMove.to.c] = movingPiece;
          nextBoard[chosenMove.from.r][chosenMove.from.c] = null;
          localBoard = nextBoard;
          setChessBoard(nextBoard);

          if (targetPiece) {
            playTick();
            const typeLabels = { p: "Pawn", r: "Rook", n: "Knight", b: "Bishop", q: "Queen", k: "King" };
            triggerOpponentBanter(`Captured your ${typeLabels[targetPiece.type]}! 💀`, 200);
          }

          if (targetPiece && targetPiece.type === "k") {
            localWinner = "b";
            setChessWinner("b");
            setGameState("gameover");
            addCoins(10);
            addXP(10);
            triggerOpponentBanter("Captured your King! Better luck next time. 💀", 200);
            return;
          }

          localTurn = "w";
          setChessTurn("w");
        }, 1100);
      };

      const handleCanvasClick = (e: MouseEvent) => {
        if (localTurn !== "w" || localWinner || gameState !== "playing") return;
        const rect = canvas.getBoundingClientRect();
        const clickX = ((e.clientX - rect.left) / (rect.width || 1)) * canvas.width;
        const clickY = ((e.clientY - rect.top) / (rect.height || 1)) * canvas.height;

        const { row, col } = toGrid(clickX, clickY);

        if (row >= 0 && row < 8 && col >= 0 && col < 8) {
          const isDest = localValidMoves.some(m => m.r === row && m.c === col);
          if (isDest && localSelectedPiece) {
            playTick();
            const nextBoard = localBoard.map(r => [...r]);
            const movingPiece = nextBoard[localSelectedPiece.r][localSelectedPiece.c];
            const targetPiece = nextBoard[row][col];

            if (targetPiece) playCoin();

            nextBoard[row][col] = movingPiece;
            nextBoard[localSelectedPiece.r][localSelectedPiece.c] = null;

            localBoard = nextBoard;
            setChessBoard(nextBoard);
            localSelectedPiece = null;
            setSelectedChessPiece(null);
            localValidMoves = [];
            setChessValidMoves([]);

            if (targetPiece && targetPiece.type === "k") {
              localWinner = "w";
              setChessWinner("w");
              setGameState("won");
              addCoins(150);
              addXP(50);
              saveHighScore("chess", 1);
              triggerOpponentBanter("Brilliant execution! CHECKMATE! 🎉", 200);
              confetti({ particleCount: 75, spread: 50, origin: { y: 0.6 } });
              return;
            }

            localTurn = "b";
            setChessTurn("b");
            executeCpuChessTurn();
          } else {
            const piece = localBoard[row][col];
            if (piece && piece.color === "w") {
              playTick();
              localSelectedPiece = { r: row, c: col };
              setSelectedChessPiece({ r: row, c: col });
              const vMoves = getChessValidMoves(row, col, localBoard);
              localValidMoves = vMoves;
              setChessValidMoves(vMoves);
            } else {
              localSelectedPiece = null;
              setSelectedChessPiece(null);
              localValidMoves = [];
              setChessValidMoves([]);
            }
          }
        }
      };

      canvas.addEventListener("click", handleCanvasClick);

      const draw = () => {
        if (!canvasRef.current) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(boardX - 6, boardY - 6, 256 + 12, 256 + 12, 8) : ctx.rect(boardX - 6, boardY - 6, 256 + 12, 256 + 12);
        ctx.fill();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const { x, y } = toScreen(r, c);

            const isLight = (r + c) % 2 === 0;
            ctx.fillStyle = isLight ? "#fef9c3" : "#ddd6fe"; 

            const isSelected = localSelectedPiece && localSelectedPiece.r === r && localSelectedPiece.c === c;
            const isValid = localValidMoves.some(m => m.r === r && m.c === c);

            if (isSelected) {
              ctx.fillStyle = "#cffafe"; 
            } else if (isValid) {
              ctx.fillStyle = "#fbcfe8"; 
            }

            ctx.fillRect(x, y, cellSize, cellSize);

            ctx.strokeStyle = "rgba(255,255,255,0.45)";
            ctx.lineWidth = 0.5;
            ctx.strokeRect(x, y, cellSize, cellSize);

            if (isValid && !isSelected) {
              ctx.beginPath();
              ctx.arc(x + cellSize / 2, y + cellSize / 2, 4, 0, Math.PI * 2);
              ctx.fillStyle = "#db2777";
              ctx.fill();
            }
          }
        }

        const unicodePieces = {
          w: { p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚" },
          b: { p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚" }
        };

        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const piece = localBoard[r]?.[c];
            if (!piece) continue;

            const { x, y } = toScreen(r, c);
            const cx = x + cellSize / 2;
            const cy = y + cellSize / 2;

            ctx.fillStyle = "rgba(0,0,0,0.1)";
            ctx.font = "bold 23px 'Inter', sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(unicodePieces[piece.color][piece.type], cx, cy + 2);

            ctx.fillStyle = piece.color === "w" ? "#ffffff" : "#1e293b";
            ctx.fillText(unicodePieces[piece.color][piece.type], cx, cy);

            ctx.strokeStyle = piece.color === "w" ? "#475569" : "#ffffff";
            ctx.lineWidth = 1;
            ctx.strokeText(unicodePieces[piece.color][piece.type], cx, cy);
          }
        }

        animationRef.current = requestAnimationFrame(draw);
      };

      draw();

      return () => {
        canvas.removeEventListener("click", handleCanvasClick);
      };
    }, 120);
  };

  // ==========================================
  // Cyber-Grid 2D (Tactile Tic-Tac-Toe)
  // ==========================================
  const startTicTacToe2D = () => {
    setGameState("playing");
    setCurrentScore(0);
    setEarnedCoins(0);
    setTtt3dBoard(Array(9).fill(null));
    setTtt3dIsXNext(true);
    setTtt3dWinner(null);
    triggerOpponentBanter("Tactile 2D grid online. Complete your rows! ⚔️🎈", 500);

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = 480;
      canvas.height = 320;

      let localBoard = Array(9).fill(null);
      let localIsXNext = true;
      let localWinner: string | null = null;
      let localHoveredCell: number | null = null;

      const boardSize = 162; 
      const boardX = 240 - boardSize / 2;
      const boardY = 160 - boardSize / 2;
      const cellSize = 54;

      const toGrid = (sx: number, sy: number) => {
        const col = Math.floor((sx - boardX) / cellSize);
        const row = Math.floor((sy - boardY) / cellSize);
        return { row, col };
      };

      const checkWinner = (board: (string | null)[]) => {
        const winLines = [
          [0, 1, 2], [3, 4, 5], [6, 7, 8],
          [0, 3, 6], [1, 4, 7], [2, 5, 8],
          [0, 4, 8], [2, 4, 6]
        ];
        for (let i = 0; i < winLines.length; i++) {
          const [a, b, c] = winLines[i];
          if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
          }
        }
        if (board.every(cell => cell !== null)) return "draw";
        return null;
      };

      const executeBotMove = () => {
        triggerOpponentBanter("Analyzing coordinates... 🤖", 500);
        setTimeout(() => {
          const botMove = getBotMove(localBoard);
          if (botMove !== undefined && botMove !== null) {
            playTick();
            const nextBoard = [...localBoard];
            nextBoard[botMove] = "O";
            localBoard = nextBoard;
            setTtt3dBoard(nextBoard);

            const result = checkWinner(nextBoard);
            if (result) {
              localWinner = result;
              setTtt3dWinner(result);
              if (result === "draw") {
                setGameState("won");
                addCoins(20);
                addXP(15);
                triggerOpponentBanter("Solid draw! Perfect defense matrices.", 200);
              } else {
                setGameState("gameover");
                addCoins(5);
                addXP(5);
                triggerOpponentBanter("Line captured! EASY WIN! 💀", 200);
              }
            } else {
              localIsXNext = true;
              setTtt3dIsXNext(true);
            }
          }
        }, 1000);
      };

      const handleCanvasMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = ((e.clientX - rect.left) / (rect.width || 1)) * canvas.width;
        const mouseY = ((e.clientY - rect.top) / (rect.height || 1)) * canvas.height;

        const { row, col } = toGrid(mouseX, mouseY);
        if (row >= 0 && row < 3 && col >= 0 && col < 3) {
          localHoveredCell = row * 3 + col;
        } else {
          localHoveredCell = null;
        }
      };

      const handleCanvasClick = (e: MouseEvent) => {
        if (localWinner || gameState !== "playing" || (!localIsXNext && gameMode === "bot")) return;
        const rect = canvas.getBoundingClientRect();
        const clickX = ((e.clientX - rect.left) / (rect.width || 1)) * canvas.width;
        const clickY = ((e.clientY - rect.top) / (rect.height || 1)) * canvas.height;

        const { row, col } = toGrid(clickX, clickY);

        if (row >= 0 && row < 3 && col >= 0 && col < 3) {
          const idx = row * 3 + col;
          if (localBoard[idx]) return;

          playTick();
          const nextBoard = [...localBoard];
          nextBoard[idx] = localIsXNext ? "X" : "O";
          localBoard = nextBoard;
          setTtt3dBoard(nextBoard);

          const result = checkWinner(nextBoard);
          if (result) {
            localWinner = result;
            setTtt3dWinner(result);
            if (result === "draw") {
              setGameState("won");
              addCoins(20);
              addXP(15);
              triggerOpponentBanter("Nice tie game! Solid matching blocks. 👍", 200);
            } else {
              setGameState(result === "X" ? "won" : "gameover");
              const prize = result === "X" ? 80 : 5;
              setEarnedCoins(prize);
              addCoins(prize);
              addXP(result === "X" ? 30 : 5);
              saveHighScore("ttt3d", 1);
              if (result === "X") {
                triggerOpponentBanter("Axis captured! Excellent block matching! 🎉", 200);
                confetti({ particleCount: 65, spread: 45, origin: { y: 0.6 } });
                playCoin();
              } else {
                triggerOpponentBanter("Row locked! CPU wins. 💀", 200);
              }
            }
            return;
          }

          if (gameMode === "bot") {
            localIsXNext = false;
            setTtt3dIsXNext(false);
            executeBotMove();
          } else {
            localIsXNext = !localIsXNext;
            setTtt3dIsXNext(localIsXNext);
          }
        }
      };

      canvas.addEventListener("mousemove", handleCanvasMouseMove);
      canvas.addEventListener("click", handleCanvasClick);

      const draw = () => {
        if (!canvasRef.current) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#f1f5f9";
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(boardX - 8, boardY - 8, boardSize + 16, boardSize + 16, 12) : ctx.rect(boardX - 8, boardY - 8, boardSize + 16, boardSize + 16);
        ctx.fill();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            const idx = r * 3 + c;
            const x = boardX + c * cellSize;
            const y = boardY + r * cellSize;

            const isLight = (r + c) % 2 === 0;
            ctx.fillStyle = localHoveredCell === idx ? "#cffafe" : isLight ? "#fef9c3" : "#f3e8ff";
            ctx.fillRect(x, y, cellSize, cellSize);

            ctx.strokeStyle = "rgba(255,255,255,0.7)";
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, cellSize, cellSize);

            const val = localBoard[idx];
            if (val) {
              const cx = x + cellSize / 2;
              const cy = y + cellSize / 2;
              
              if (val === "X") {
                ctx.save();
                ctx.strokeStyle = "#22d3ee";
                ctx.lineWidth = 6;
                ctx.lineCap = "round";
                ctx.beginPath();
                ctx.moveTo(cx - 14, cy - 14);
                ctx.lineTo(cx + 14, cy + 14);
                ctx.moveTo(cx + 14, cy - 14);
                ctx.lineTo(cx - 14, cy + 14);
                ctx.stroke();
                ctx.restore();
              } else {
                ctx.save();
                ctx.strokeStyle = "#f472b6";
                ctx.lineWidth = 6;
                ctx.beginPath();
                ctx.arc(cx, cy, 14, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
              }
            }
          }
        }

        animationRef.current = requestAnimationFrame(draw);
      };

      draw();

      return () => {
        canvas.removeEventListener("mousemove", handleCanvasMouseMove);
        canvas.removeEventListener("click", handleCanvasClick);
      };
    }, 120);
  };

  // ==========================================
  // Nova-Racer 2D (Vertical Scrolling Space Glider)
  // ==========================================
  const startRacer2D = () => {
    setGameState("playing");
    setCurrentScore(0);
    setEarnedCoins(0);
    triggerOpponentBanter("Hyper-drive 2D thrusters online! Steer your space glider! 🚀🌌", 500);

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = 480;
      canvas.height = 320;

      let speed = 3.0;
      let score = 0;
      let shipX = 240;
      let targetShipX = 240;
      let starOffset = 0;

      interface Star {
        x: number;
        y: number;
        size: number;
        speed: number;
      }
      const stars: Star[] = [];
      for (let i = 0; i < 28; i++) {
        stars.push({
          x: Math.random() * 480,
          y: Math.random() * 320,
          size: Math.random() * 2 + 0.5,
          speed: Math.random() * 1.5 + 0.5
        });
      }

      interface Entity2D {
        x: number;
        y: number;
        type: "block" | "coin";
        alive: boolean;
        radius: number;
        color: string;
      }

      let entities: Entity2D[] = [];
      let lastSpawnTime = 0;
      let particles: { x: number; y: number; size: number; alpha: number; color: string }[] = [];

      const roadLeft = 100;
      const roadWidth = 280;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        const relX = ((e.clientX - rect.left) / (rect.width || 1)) * canvas.width;
        targetShipX = Math.min(Math.max(relX, roadLeft + 15), roadLeft + roadWidth - 15);
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "ArrowLeft" || e.key === "Left" || e.key === "a" || e.key === "A") {
          targetShipX = Math.max(targetShipX - 25, roadLeft + 15);
        }
        if (e.key === "ArrowRight" || e.key === "Right" || e.key === "d" || e.key === "D") {
          targetShipX = Math.min(targetShipX + 25, roadLeft + roadWidth - 15);
        }
      };

      canvas.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("keydown", handleKeyDown);

      const draw = () => {
        if (!canvasRef.current) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        shipX += (targetShipX - shipX) * 0.16;
        speed += 0.0016;

        ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
        stars.forEach(s => {
          s.y += speed * s.speed * 0.4;
          if (s.y > 320) {
            s.y = 0;
            s.x = Math.random() * 480;
          }
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = "rgba(30, 41, 59, 0.55)";
        ctx.fillRect(roadLeft, 0, roadWidth, 320);

        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(roadLeft, 0);
        ctx.lineTo(roadLeft, 320);
        ctx.moveTo(roadLeft + roadWidth, 0);
        ctx.lineTo(roadLeft + roadWidth, 320);
        ctx.stroke();

        ctx.strokeStyle = "rgba(255,255,255,0.25)";
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 16]);
        starOffset = (starOffset + speed * 1.5) % 28;
        
        ctx.beginPath();
        ctx.moveTo(roadLeft + roadWidth / 3, starOffset - 28);
        ctx.lineTo(roadLeft + roadWidth / 3, 320 + 28);
        ctx.moveTo(roadLeft + (roadWidth / 3) * 2, starOffset - 28);
        ctx.lineTo(roadLeft + (roadWidth / 3) * 2, 320 + 28);
        ctx.stroke();
        ctx.setLineDash([]);

        const now = Date.now();
        if (now - lastSpawnTime > 600) {
          const lane = Math.floor(Math.random() * 3); 
          const spawnX = roadLeft + (roadWidth / 6) * (lane * 2 + 1);
          const type = Math.random() > 0.45 ? "coin" : "block";
          entities.push({
            x: spawnX,
            y: -15,
            type,
            alive: true,
            radius: type === "coin" ? 8 : 10,
            color: type === "coin" ? "#facc15" : "#ef4444"
          });
          lastSpawnTime = now;
        }

        entities.forEach(ent => {
          if (!ent.alive) return;
          ent.y += speed * 1.35;

          if (ent.y > 330) {
            ent.alive = false;
            return;
          }

          if (ent.type === "coin") {
            ctx.save();
            ctx.shadowColor = "rgba(250,204,21,0.45)";
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(ent.x, ent.y, ent.radius, 0, Math.PI * 2);
            ctx.fillStyle = "#eab308";
            ctx.fill();
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();

            const dist = Math.hypot(ent.x - shipX, ent.y - 265);
            if (dist < ent.radius + 15) {
              ent.alive = false;
              score += 20;
              setCurrentScore(score);
              playCoin();

              for (let p = 0; p < 4; p++) {
                particles.push({
                  x: ent.x,
                  y: ent.y,
                  size: Math.random() * 3 + 1.5,
                  alpha: 1,
                  color: "#facc15"
                });
              }
            }
          } else {
            ctx.save();
            ctx.shadowColor = "rgba(239,68,68,0.45)";
            ctx.shadowBlur = 8;
            ctx.fillStyle = "#ef4444";
            ctx.fillRect(ent.x - ent.radius, ent.y - ent.radius, ent.radius * 2, ent.radius * 2);
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1;
            ctx.strokeRect(ent.x - ent.radius, ent.y - ent.radius, ent.radius * 2, ent.radius * 2);
            ctx.restore();

            const dist = Math.hypot(ent.x - shipX, ent.y - 265);
            if (dist < ent.radius + 14) {
              ent.alive = false;
              playTick();

              setGameState("gameover");
              const coinsWon = Math.max(Math.floor(score / 4), 10);
              setEarnedCoins(coinsWon);
              addCoins(coinsWon);
              addXP(20);
              saveHighScore("racer3d", score);
              triggerOpponentBanter(" Glider collision confirmed! Shield depleted. 💀", 200);
              cancelAnimationFrame(animationRef.current!);
              return;
            }
          }
        });

        entities = entities.filter(ent => ent.alive);

        particles.forEach((p, idx) => {
          p.y += 1.8;
          p.alpha -= 0.045;
          if (p.alpha <= 0) {
            particles.splice(idx, 1);
            return;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        const bob = Math.sin(Date.now() / 120) * 1.5;
        const shipY = 265 + bob;
        
        if (Math.random() > 0.35) {
          particles.push({
            x: shipX + (Math.random() * 6 - 3),
            y: shipY + 12,
            size: Math.random() * 2.5 + 0.8,
            alpha: 1,
            color: "#c084fc"
          });
        }

        ctx.save();
        ctx.translate(shipX, shipY);
        const bank = (targetShipX - shipX) * 0.015;
        ctx.rotate(bank);

        ctx.shadowColor = "rgba(0,0,0,0.25)";
        ctx.shadowBlur = 5;

        ctx.fillStyle = "#c084fc";
        ctx.beginPath();
        ctx.moveTo(-22, 6);
        ctx.lineTo(0, -6);
        ctx.lineTo(22, 6);
        ctx.lineTo(14, 10);
        ctx.lineTo(0, 5);
        ctx.lineTo(-14, 10);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.moveTo(0, -15);
        ctx.bezierCurveTo(5, -9, 5, 4, 3.5, 7);
        ctx.lineTo(-3.5, 7);
        ctx.bezierCurveTo(-5, 4, -5, -9, 0, -15);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#22d3ee";
        ctx.beginPath();
        ctx.ellipse(0, -4, 3, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        ctx.fillStyle = "#94a3b8";
        ctx.font = "bold 10px 'Inter', sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(`SPEED: ${Math.round(speed * 90)} KM/H`, 15, 25);

        animationRef.current = requestAnimationFrame(draw);
      };

      draw();

      return () => {
        canvas.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("keydown", handleKeyDown);
      };
    }, 120);
  };
  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (memoryIntervalId) clearInterval(memoryIntervalId);
    };
  }, [memoryIntervalId]);

  const closeGame = () => {
    playClick();
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (memoryIntervalId) clearInterval(memoryIntervalId);
    setMemoryIntervalId(null);
    setSelectedGame(null);
    setIsPlaying(false);
    setGameState("idle");
    setTttBoard(Array(9).fill(null));
    setTttIsXNext(true);
    setTttWinner(null);
    setTtt3dBoard(Array(9).fill(null));
    setTtt3dIsXNext(true);
    setTtt3dWinner(null);
    setChessBoard([]);
    setSelectedChessPiece(null);
    setChessValidMoves([]);
    setChessWinner(null);
  };

  const selectGameCabinet = (gameName: string) => {
    playClick();
    setSelectedGame(gameName);
    setIsPlaying(true);
    setGameState("idle");
    setCurrentScore(0);
    setEarnedCoins(0);

    // Initialize custom opponent banter chat
    const opponentNames = ["VoltSpark", "AeroStrike", "ByteVixen", "NeoBlade"];
    const oppName = opponentNames[Math.floor(Math.random() * opponentNames.length)];
    setVaultChat([
      { sender: oppName, text: `Yo! Ready for some competitive ${gameName}? Good luck! ⚔️`, isOpponent: true }
    ]);
  };

  // Game Vault catalog lists
  const gameVaultList = [
    {
      name: "Cyber-Chess 2D",
      desc: "Tactile Top-down 2D Chess vs. CPU Bot or Friend. Strategize, capture clay pieces, and command the board.",
      metric: `Highscore: ${highScores.chess || 0} wins`,
      genre: "2D Strategy / Board",
      difficulty: "Hard",
      textColor: "text-amber-600",
      themeClass: "clay-yellow"
    },
    {
      name: "Cyber-Grid 2D",
      desc: "Beautiful top-down 2D Tic-Tac-Toe. Clean, responsive grid displaying pastel clay O-rings and X-crosses.",
      metric: `Highscore: ${highScores.ttt3d || 0} wins`,
      genre: "2D Strategy / Duel",
      difficulty: "Easy",
      textColor: "text-pink-500",
      themeClass: "clay-pink"
    },
    {
      name: "Nova-Racer 2D",
      desc: "Sleek vertical-scrolling 2D arcade glider. Steer left and right to dodge red hazard boxes and gather gold coins.",
      metric: `Highscore: ${highScores.racer3d || 0} pts`,
      genre: "2D Arcade / Reflex",
      difficulty: "Hard",
      textColor: "text-cyan-600",
      themeClass: "clay-cyan"
    },
    {
      name: "Cyber-Carrom",
      desc: "Physics-based Clay Carrom. Aim and strike pastel clay discs into corner pockets vs. a turn-based bot.",
      metric: `Highscore: ${highScores.carrom || 0} pts`,
      genre: "Physics / Strategy",
      difficulty: "Hard",
      textColor: "text-amber-600",
      themeClass: "clay-yellow"
    },
    {
      name: "Neon Breakout",
      desc: "Bounce light particles to clear soft pastel brick walls. Calibrate hand-eye reflex systems.",
      metric: `Highscore: ${highScores.breakout} pts`,
      genre: "Arcade / Reflex",
      difficulty: "Medium",
      textColor: "text-rose-500",
      themeClass: "clay-pink"
    },
    {
      name: "Cyber-Match",
      desc: "A matching diagnostic tracking visual memorization indices. Flip cards and clear matches.",
      metric: `Highscore: ${highScores.match === 0 ? "No Record" : `${highScores.match}s`}`,
      genre: "Cognitive / Speed",
      difficulty: "Easy",
      textColor: "text-cyan-600",
      themeClass: "clay-cyan"
    },
    {
      name: "Space Invaders CSS",
      desc: "Drive soft interceptor ships to shoot invader block units before they overwrite local boundaries.",
      metric: `Highscore: ${highScores.invaders} pts`,
      genre: "Arcade / Defense",
      difficulty: "Hard",
      textColor: "text-pink-655",
      themeClass: "clay-pink"
    },
    {
      name: "Cyber-Pong",
      desc: "Volumetric 2D clay Pong. Play vs. Bot or locally with a Friend (Pass & Play keys).",
      metric: `Highscore: ${highScores.pong} pts`,
      genre: "Arcade / Dual Mode",
      difficulty: "Medium",
      textColor: "text-purple-650",
      themeClass: "clay-purple"
    },
    {
      name: "Cyber-Grid-War",
      desc: "Pastel Tic-Tac-Toe. Block the computer AI bot or battle a local player in pass-and-play matches.",
      metric: `Highscore: ${highScores.tictactoe} pts`,
      genre: "Strategy / Dual Mode",
      difficulty: "Easy",
      textColor: "text-emerald-600",
      themeClass: "clay-emerald"
    }
  ];

  const activeOpponentName = vaultChat[0]?.sender || "VoltSpark";

  return (
    <div className="space-y-8 animate-fade-in text-slate-800">
      
      {/* Title Header */}
      {!isPlaying && (
        <div>
          <h2 className="text-xs font-black tracking-widest text-violet-500 uppercase">
            Pulixo Arcade Vault
          </h2>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 mt-1">
            EXPLORE PLAYABLE VAULTS
          </h1>
          <p className="text-slate-500 text-sm mt-2 max-w-2xl font-semibold">
            Experience fully playable physics-based and classic micro-games integrated inside our launcher. Break highscores to farm Pulixo Coins, level XP, and accomplish Daily Mission badges!
          </p>
        </div>
      )}

      {/* Main viewport */}
      {!isPlaying ? (
        
        /* CABINETS LIST */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gameVaultList.map((g, idx) => (
            <div
              key={idx}
              onClick={() => selectGameCabinet(g.name)}
              onMouseEnter={playTick}
              className="cursor-pointer p-6 rounded-3xl clay-card border border-white/85 shadow-lg flex flex-col justify-between h-96 transition-all duration-350 hover:scale-105"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest bg-slate-100 px-2.5 py-0.5 border border-slate-200 rounded-full shrink-0">
                  <span className="text-slate-550">{g.genre}</span>
                  <span className={g.textColor}>{g.difficulty}</span>
                </div>

                {/* Big visual icon placeholder */}
                <div className="h-32 rounded-2xl bg-slate-100/80 border border-slate-200 flex items-center justify-center relative overflow-hidden group">
                  <Gamepad2 className={`w-14 h-14 ${g.textColor} animate-pulse`} />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-black text-slate-800 tracking-wide uppercase">
                    {g.name}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 font-semibold">
                    {g.desc}
                  </p>
                </div>
              </div>

              {/* Status bar */}
              <div className="border-t border-slate-200/85 pt-4 flex justify-between items-center">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                  {g.metric}
                </span>
                
                <button
                  className="px-4 py-2 clay-purple text-violet-955 border border-white/60 font-black text-xs rounded-xl shadow-sm transition-all uppercase tracking-wider flex items-center gap-1.5"
                >
                  <Play className="w-3 h-3 text-violet-955 fill-violet-955" /> LOAD BOOT
                </button>
              </div>

            </div>
          ))}
        </div>

      ) : (
        
        /* ACTIVE ARCADE VIEW CABINET SCREEN WITH SIDEBAR CHAT */
        <div className="max-w-6xl mx-auto space-y-6">
          
          {/* Header navigation back */}
          <button
            onClick={closeGame}
            onMouseEnter={playTick}
            className="flex items-center gap-2 px-4 py-2 rounded-xl clay-card border border-white/80 hover:bg-slate-50 text-slate-655 hover:text-slate-800 text-xs font-black tracking-wider uppercase shadow-sm transition-all"
            id="vault-close-cabinet-btn"
          >
            <ChevronLeft className="w-4.5 h-4.5" /> CLOSE ARCADE CABINET
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left 2 Columns: Game Screen and Instructions */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* arcade machine screen display wrapper */}
              <div
                ref={screenRef}
                className={`clay-screen p-6 rounded-3xl flex flex-col items-center justify-center relative min-h-[400px] transition-all duration-300 ${
                  isFullscreen ? "fixed inset-0 z-50 bg-slate-900 rounded-none w-full h-full flex items-center justify-center p-8" : "bg-slate-50"
                }`}
              >
                
                {gameState === "idle" && (
                  <div className="text-center p-6 max-w-sm space-y-5 animate-fade-in relative z-20 w-full">
                    <Gamepad2 className="w-16 h-16 text-violet-500 mx-auto animate-bounce" />
                    
                    <div>
                      <h2 className="text-xl font-black text-slate-800 tracking-widest uppercase">
                        {selectedGame}
                      </h2>
                      <p className="text-slate-550 text-[10px] mt-1.5 uppercase font-bold tracking-widest">
                        SYSTEM: BOOT READY // 1 CREDIT ARMED
                      </p>
                    </div>

                    {/* DUAL GAME MODE CONTROLLER SELECTORS */}
                    {(selectedGame === "Cyber-Pong" || selectedGame === "Cyber-Grid-War" || selectedGame === "Cyber-Chess 2D" || selectedGame === "Cyber-Grid 2D") && (
                      <div className="space-y-3 clay-card bg-white/60 p-3.5 rounded-2xl border border-white/80 text-left text-xs font-semibold">
                        <div className="space-y-1.5">
                          <label className="text-slate-500 font-bold uppercase tracking-wider">Gameplay Mode</label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => { playClick(); setGameMode("bot"); }}
                              className={`py-2 px-3 rounded-xl border font-black text-[10px] tracking-wider uppercase transition-all ${
                                gameMode === "bot"
                                  ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                                  : "bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-150"
                              }`}
                            >
                              ⚔️ Vs. AI Bot
                            </button>
                            <button
                              type="button"
                              onClick={() => { playClick(); setGameMode("local"); }}
                              className={`py-2 px-3 rounded-xl border font-black text-[10px] tracking-wider uppercase transition-all ${
                                gameMode === "local"
                                  ? "clay-purple text-violet-955 border border-white/60 shadow-sm"
                                  : "bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-150"
                              }`}
                            >
                              👥 Pass & Play
                            </button>
                          </div>
                        </div>

                        {selectedGame === "Cyber-Pong" && gameMode === "bot" && (
                          <div className="space-y-1.5 pt-2 border-t border-slate-200">
                            <label className="text-slate-500 font-bold uppercase tracking-wider">AI Difficulty</label>
                            <div className="grid grid-cols-3 gap-2">
                              {(["easy", "medium", "hard"] as const).map(diff => (
                                <button
                                  key={diff}
                                  type="button"
                                  onClick={() => { playClick(); setPongDifficulty(diff); }}
                                  className={`py-1.5 px-2 rounded-lg border font-black text-[9px] tracking-wider uppercase transition-all ${
                                    pongDifficulty === diff
                                      ? "clay-cyan text-cyan-950 border border-white/60 shadow-sm"
                                      : "bg-slate-100 border-slate-200 text-slate-500"
                                  }`}
                                >
                                  {diff}
                                </button>
                              ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    onClick={() => {
                      playClick();
                      if (selectedGame === "Neon Breakout") startBreakout();
                      else if (selectedGame === "Cyber-Match") startMemoryGame();
                      else if (selectedGame === "Space Invaders CSS") startSpaceInvaders();
                      else if (selectedGame === "Cyber-Pong") startPong();
                      else if (selectedGame === "Cyber-Grid-War") startTicTacToe();
                      else if (selectedGame === "Cyber-Carrom") startCarrom();
                      else if (selectedGame === "Cyber-Chess 2D") startChess2D();
                      else if (selectedGame === "Cyber-Grid 2D") startTicTacToe2D();
                      else if (selectedGame === "Nova-Racer 2D") startRacer2D();
                    }}
                    className="w-full py-3.5 clay-purple text-violet-955 border border-white/60 font-black text-xs tracking-widest shadow-sm rounded-2xl transition-all"
                    id="vault-start-play-btn"
                  >
                    START ARCADE SYSTEM
                  </button>
                </div>
              )}

              {/* SCREEN GAME OVER VIEW PANEL */}
              {gameState === "gameover" && (
                <div className="text-center p-8 max-w-xs space-y-6 animate-fade-in relative z-20 bg-white border border-white/80 rounded-3xl shadow-2xl">
                  <h1 className="text-3xl font-black text-red-655 uppercase tracking-widest animate-pulse">
                    GAME OVER
                  </h1>
                  
                  <p className="text-slate-500 text-xs font-semibold leading-relaxed uppercase tracking-widest">
                    Diagnostic failed. Connection closed.
                  </p>

                  <div className="clay-card bg-white/40 border border-white/80 p-4 space-y-3 rounded-2xl">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 uppercase font-bold">SCORE</span>
                      <span className="font-black text-slate-800">{currentScore} PTS</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 uppercase font-bold">FARMED</span>
                      <span className="font-black text-yellow-600 flex items-center gap-1">
                        +{earnedCoins} <Coins className="w-3.5 h-3.5 text-yellow-600 animate-spin" />
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => {
                        playClick();
                        if (selectedGame === "Neon Breakout") startBreakout();
                        else if (selectedGame === "Cyber-Match") startMemoryGame();
                        else if (selectedGame === "Space Invaders CSS") startSpaceInvaders();
                        else if (selectedGame === "Cyber-Pong") startPong();
                        else if (selectedGame === "Cyber-Grid-War") startTicTacToe();
                        else if (selectedGame === "Cyber-Carrom") startCarrom();
                        else if (selectedGame === "Cyber-Chess 2D") startChess2D();
                        else if (selectedGame === "Cyber-Grid 2D") startTicTacToe2D();
                        else if (selectedGame === "Nova-Racer 2D") startRacer2D();
                      }}
                      className="flex-1 py-3 clay-pink text-pink-955 border border-white/60 font-black text-xs rounded-xl shadow-sm transition-all uppercase tracking-wider"
                      id="vault-replay-btn"
                    >
                      REPLAY
                    </button>
                    <button
                      onClick={closeGame}
                      className="flex-1 py-3 clay-card border border-white/80 hover:bg-slate-50 text-slate-600 font-black text-xs rounded-xl transition-all uppercase tracking-wider shadow-sm"
                      id="vault-exit-btn"
                    >
                      EXIT
                    </button>
                  </div>
                </div>
              )}

              {/* SCREEN VICTORY WON PANEL */}
              {gameState === "won" && (
                <div className="text-center p-8 max-w-xs space-y-6 animate-fade-in relative z-20 bg-white border border-white/80 rounded-3xl shadow-2xl">
                  <Award className="w-16 h-16 text-cyan-600 mx-auto animate-bounce" />
                  
                  <h1 className="text-3xl font-black text-cyan-655 uppercase tracking-widest">
                    VICTORY ACHIEVED
                  </h1>

                  <div className="clay-card bg-white/40 border border-white/80 p-4 space-y-3 rounded-2xl">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 uppercase font-bold">SCORE INDEX</span>
                      <span className="font-black text-slate-800">{currentScore} PTS</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 uppercase font-bold">REWARDED</span>
                      <span className="font-black text-yellow-600 flex items-center gap-1">
                        +{earnedCoins} <Coins className="w-3.5 h-3.5 text-yellow-600 animate-spin" />
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => {
                        playClick();
                        if (selectedGame === "Neon Breakout") startBreakout();
                        else if (selectedGame === "Cyber-Match") startMemoryGame();
                        else if (selectedGame === "Space Invaders CSS") startSpaceInvaders();
                        else if (selectedGame === "Cyber-Pong") startPong();
                        else if (selectedGame === "Cyber-Grid-War") startTicTacToe();
                        else if (selectedGame === "Cyber-Carrom") startCarrom();
                        else if (selectedGame === "Cyber-Chess 2D") startChess2D();
                        else if (selectedGame === "Cyber-Grid 2D") startTicTacToe2D();
                        else if (selectedGame === "Nova-Racer 2D") startRacer2D();
                      }}
                      className="flex-1 py-3 clay-cyan text-cyan-955 border border-white/60 font-black text-xs rounded-xl shadow-sm transition-all uppercase tracking-wider"
                      id="vault-win-replay-btn"
                    >
                      GRIND MORE
                    </button>
                    <button
                      onClick={closeGame}
                      className="flex-1 py-3 clay-card border border-white/80 hover:bg-slate-50 text-slate-600 font-black text-xs rounded-xl transition-all uppercase tracking-wider shadow-sm"
                      id="vault-win-exit-btn"
                    >
                      EXIT
                    </button>
                  </div>
                </div>
              )}

              {/* SCREEN CANVAS ACTIVE RUNNING STATE */}
              {gameState === "playing" && (selectedGame === "Neon Breakout" || selectedGame === "Space Invaders CSS" || selectedGame === "Cyber-Pong" || selectedGame === "Cyber-Carrom" || selectedGame === "Cyber-Chess 2D" || selectedGame === "Cyber-Grid 2D" || selectedGame === "Nova-Racer 2D") && (
                <div className="relative z-10 p-2.5 bg-white border border-slate-200 shadow-inner rounded-2xl">
                  <canvas ref={canvasRef} className="rounded-lg max-w-full block bg-slate-50" id="arcade-canvas-screen" />
                  
                  {selectedGame !== "Cyber-Pong" && selectedGame !== "Cyber-Carrom" && selectedGame !== "Cyber-Chess 2D" && selectedGame !== "Cyber-Grid 2D" && (
                    <div className="mt-4 flex justify-between items-center px-2 text-xs font-bold">
                      <span className="text-slate-550 uppercase tracking-widest">ACTIVE SCORE:</span>
                      <span className="font-black text-violet-650">{currentScore} PTS</span>
                    </div>
                  )}

                  {(selectedGame === "Cyber-Carrom" || selectedGame === "Cyber-Chess 2D" || selectedGame === "Cyber-Grid 2D") && (
                    <div className="mt-4 flex justify-between items-center px-2 text-xs font-bold">
                      <span className="text-slate-550 uppercase tracking-widest">ACTIVE SCORE:</span>
                      <span className="font-black text-yellow-600">{currentScore} PTS</span>
                    </div>
                  )}
                </div>
              )}

              {/* SCREEN ACTIVE MEMORY MATCH VIEW */}
              {gameState === "playing" && selectedGame === "Cyber-Match" && (
                <div className="relative z-10 w-full max-w-md flex flex-col items-center">
                  <div className="flex justify-between items-center w-full px-2 mb-4 text-xs font-bold">
                    <span className="text-slate-550 uppercase">Neural Speed Clocks:</span>
                    <span className="font-black text-cyan-600">{memoryTimer.toFixed(1)}s</span>
                  </div>

                  <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
                    {memoryCards.map(c => (
                      <div
                        key={c.id}
                        onClick={() => handleCardClick(c.id)}
                        className={`h-16 rounded-2xl border flex items-center justify-center cursor-pointer select-none text-2xl transition-all duration-300 ${
                          c.isFlipped || c.isMatched
                            ? "clay-cyan text-cyan-955 border border-white/60"
                            : "clay-card bg-white/60 text-transparent border border-white/80 hover:scale-105"
                        }`}
                      >
                        {c.isFlipped || c.isMatched ? c.symbol : "❓"}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SCREEN ACTIVE TIC-TAC-TOE VIEW */}
              {gameState === "playing" && selectedGame === "Cyber-Grid-War" && (
                <div className="relative z-10 w-full max-w-xs flex flex-col items-center">
                  <div className="flex justify-between items-center w-full px-2 mb-4 text-xs font-bold">
                    <span className="text-slate-550 uppercase">ACTIVE TURN:</span>
                    <span className={`font-black uppercase ${tttIsXNext ? "text-cyan-600" : "text-pink-600"}`}>
                      {tttIsXNext ? `${profile.username} (X)` : gameMode === "bot" ? "CPU Bot (O)" : "PLAYER 2 (O)"}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 w-full max-w-[240px]">
                    {tttBoard.map((val, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleTttCellClick(idx)}
                        className={`h-16 w-16 rounded-2xl border flex items-center justify-center cursor-pointer select-none text-2xl font-black transition-all ${
                          val === "X"
                            ? "clay-cyan text-cyan-955 border border-white/60"
                            : val === "O"
                            ? "clay-pink text-pink-955 border border-white/60"
                            : "clay-card bg-white/60 text-transparent border border-white/80 hover:scale-105"
                        }`}
                      >
                        {val || ""}
                      </div>
                    ))}
                  </div>
                </div>
              )}

                {/* Fullscreen Option */}
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  onMouseEnter={playTick}
                  className="absolute bottom-4 right-4 p-2 rounded-xl clay-card bg-white hover:bg-slate-100 hover:scale-110 border border-slate-200 text-slate-550 hover:text-slate-850 transition-all shadow-md z-30 flex items-center justify-center cursor-pointer"
                  title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                  id="vault-fullscreen-toggle-btn"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>

            {/* Quick instructions details */}
            <div className="p-4 rounded-2xl clay-card bg-white/60 border border-white/80 font-semibold shadow-sm text-left">
              <h4 className="text-xs font-black text-slate-805 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-cyan-600" /> Tactical Controllers
              </h4>
              <ul className="text-slate-500 text-[11px] space-y-1 leading-relaxed">
                {selectedGame === "Cyber-Chess 2D" && (
                  <>
                    <li>• Click on any white piece to select it and view all valid 2D destination squares.</li>
                    <li>• Click on a highlighted destination tile to execute the move. Capturing pieces awards points!</li>
                    <li>• Capture the opponent's Black King to claim checkmate victory! Play turns vs. the CPU.</li>
                  </>
                )}
                {selectedGame === "Cyber-Grid 2D" && (
                  <>
                    <li>• Hover over cells to preview the placement cell on the 2D grid.</li>
                    <li>• Click a cell to place Player X's cyan badge or Player O's pink ring.</li>
                    <li>• Line up 3 matching shapes diagonally, horizontally, or vertically to win!</li>
                  </>
                )}
                {selectedGame === "Nova-Racer 2D" && (
                  <>
                    <li>• Move your mouse cursor or use <kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">ArrowLeft</kbd>/<kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">ArrowRight</kbd> to steer the glider.</li>
                    <li>• Steer through yellow coin disks (+20 Points) and dodge red hazard blocks.</li>
                    <li>• Glider banks left/right on turns, leaving glowing purple thruster trails. Speed climbs over time!</li>
                  </>
                )}
                {selectedGame === "Cyber-Carrom" && (
                  <>
                    <li>• Drag backward on the Blue Striker disc to set aim direction and strike power metrics.</li>
                    <li>• Sink White discs for +50 Points. capturing the Red Queen awards a massive +150 Points!</li>
                    <li>• Avoid scratch foul penalties (-20 Points) sinking the striker. Play turns vs. the CPU bot!</li>
                  </>
                )}
                {selectedGame === "Neon Breakout" && (
                  <>
                    <li>• Slide your mouse cursor across the screen window to accelerate the Violet paddle left/right.</li>
                    <li>• Deflect the ball to strike blocks. Each brick cleared awards 15 Points.</li>
                  </>
                )}
                {selectedGame === "Cyber-Match" && (
                  <>
                    <li>• Tap memory cards to reveal neural cyber symbol icons.</li>
                    <li>• Match all 8 pairs as fast as possible to lock the clock.</li>
                  </>
                )}
                {selectedGame === "Space Invaders CSS" && (
                  <>
                    <li>• Command your Interceptor ship using <kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">ArrowLeft</kbd> and <kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">ArrowRight</kbd> keys.</li>
                    <li>• Launch laser intercept missiles pressing the <kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">Spacebar</kbd>.</li>
                  </>
                )}
                {selectedGame === "Cyber-Pong" && (
                  <>
                    <li>• Mode 1 (AI Bot): control left paddle using <kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">W</kbd> and <kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">S</kbd> keys.</li>
                    <li>• Mode 2 (Pass & Play): Player 1 left paddle uses <kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">W</kbd>/<kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">S</kbd>. Player 2 right paddle uses <kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">ArrowUp</kbd>/<kbd className="bg-slate-100 px-1 rounded border border-slate-200 font-mono text-[10px]">ArrowDown</kbd>.</li>
                  </>
                )}
                {selectedGame === "Cyber-Grid-War" && (
                  <>
                    <li>• Alternate turns placing Cyan &quot;X&quot; and Pink &quot;O&quot; cards.</li>
                    <li>• Line up 3 matching marks horizontally, vertically, or diagonally.</li>
                  </>
                )}
              </ul>
            </div>

          </div>

          {/* Right Column: Esports Chat Sidebar */}
          <div className="lg:col-span-1">
            <div className="p-5 rounded-3xl clay-card border border-white/80 flex flex-col justify-between h-[510px] shadow-lg text-left bg-white/70">
              
              {/* Opponent Status Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-slate-100 overflow-hidden border border-white shrink-0">
                    <img src={`https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${activeOpponentName}`} alt={activeOpponentName} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-850 truncate">{activeOpponentName}</h4>
                    <span className="text-[9px] text-cyan-650 font-bold uppercase tracking-widest block">Ping: 12ms</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 clay-purple border border-white/60 text-violet-955 text-[8px] font-black rounded-full shadow-sm">
                  OPPONENT
                </span>
              </div>

              {/* Chat messages stream list */}
              <div className="flex-grow overflow-y-auto py-3 space-y-2.5 text-[11px] font-semibold scrollbar-thin">
                {vaultChat.map((m, idx) => (
                  <div key={idx} className={`flex ${m.isOpponent ? "justify-start" : "justify-end"}`}>
                    <div className={`max-w-[85%] p-2.5 rounded-2xl shadow-sm ${
                      m.isOpponent
                        ? "clay-card bg-slate-50 border border-slate-200/80 rounded-tl-none shadow-inner"
                        : "clay-purple text-violet-955 border border-white/60 rounded-tr-none"
                    }`}>
                      <span className="text-[8px] text-slate-400 block mb-0.5">{m.sender}</span>
                      <p className="leading-normal font-bold">{m.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Emoji quick send clickies */}
              <div className="py-2.5 border-t border-slate-150 flex gap-1.5 justify-between">
                {["🔥", "💀", "👑", "😮", "GG", "👍", "🎉"].map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleSendEmoji(emoji)}
                    className="p-1 text-xs clay-card bg-white hover:bg-slate-100 hover:scale-110 border border-white/80 rounded-lg shadow-sm font-black transition-all shrink-0 w-8 h-8 flex items-center justify-center"
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              {/* Message inputs form */}
              <form onSubmit={handleSendVaultChat} className="flex gap-2 pt-2 border-t border-slate-200">
                <input
                  type="text"
                  value={vaultChatInput}
                  onChange={(e) => setVaultChatInput(e.target.value)}
                  placeholder="Chat with opponent..."
                  className="clay-input flex-grow font-semibold text-xs py-2"
                  id="vault-chat-input-field"
                />
                <button
                  type="submit"
                  className="p-2.5 clay-purple text-violet-955 border border-white/60 rounded-xl flex items-center justify-center shadow-sm hover:scale-105 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    )}

  </div>
);
};
