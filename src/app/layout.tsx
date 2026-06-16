import type { Metadata } from "next";
import "./globals.css";
import { GameHubProvider } from "../context/GameHubContext";
import { LevelUpModal } from "../components/LevelUpModal";

export const metadata: Metadata = {
  title: "PULIXO GAMING HUB // Ultimate Esports Ecosystem",
  description: "Create, launch, compete, earn rewards, and access hundreds of retro arcade games from a single luxury claymorphic esports launcher dashboard.",
  keywords: ["esports", "claymorphism gaming", "online lobby", "daily rewards", "retro arcade games", "tournament bracket matcher"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col antialiased bg-slate-100 text-slate-800">
        <GameHubProvider>
          <LevelUpModal />
          
          {/* Main shell children content */}
          <main className="relative z-10 flex-1 flex flex-col">
            {children}
          </main>
        </GameHubProvider>
      </body>
    </html>
  );
}
