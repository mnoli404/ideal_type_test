"use client";

import { Heart, Sparkles, Settings } from "lucide-react";

interface HeaderProps {
  currentTab?: "find-love" | "my-flirts" | "love-lab";
}

export function Header({ currentTab = "find-love" }: HeaderProps) {
  return (
    <header className="w-full bg-card/80 backdrop-blur-sm border-b border-primary/20 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-primary font-display text-xl italic">Digital Romancier</span>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          <button 
            className={`text-sm font-medium transition-colors ${
              currentTab === "find-love" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Find Love
          </button>
          <button 
            className={`text-sm font-medium transition-colors ${
              currentTab === "love-lab" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Love Lab
          </button>
          <button 
            className={`text-sm font-medium transition-colors ${
              currentTab === "my-flirts" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            My Flirts
          </button>
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-primary/10 transition-colors">
            <Heart className="w-5 h-5 text-primary" />
          </button>
          <button className="p-2 rounded-full hover:bg-primary/10 transition-colors">
            <Sparkles className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="p-2 rounded-full hover:bg-primary/10 transition-colors">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </header>
  );
}
