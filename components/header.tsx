"use client";

import { Heart, Sparkles, Settings } from "lucide-react";

interface HeaderProps {
  currentTab?: "find-love" | "my-flirts" | "love-lab";
}

export function Header({ currentTab = "find-love" }: HeaderProps) {
  return (
    <header className="w-full bg-card/80 backdrop-blur-sm border-b border-primary/20 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-primary font-display text-xl italic">디지털 로맨시어</span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <button
            type="button"
            className={`text-sm font-medium transition-colors ${
              currentTab === "find-love" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            사랑 찾기
          </button>
          <button
            type="button"
            className={`text-sm font-medium transition-colors ${
              currentTab === "love-lab" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            러브 랩
          </button>
          <button
            type="button"
            className={`text-sm font-medium transition-colors ${
              currentTab === "my-flirts" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            나의 결과
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button type="button" className="p-2 rounded-full hover:bg-primary/10 transition-colors" aria-label="좋아요">
            <Heart className="w-5 h-5 text-primary" />
          </button>
          <button type="button" className="p-2 rounded-full hover:bg-primary/10 transition-colors" aria-label="스파클">
            <Sparkles className="w-5 h-5 text-muted-foreground" />
          </button>
          <button type="button" className="p-2 rounded-full hover:bg-primary/10 transition-colors" aria-label="설정">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </header>
  );
}
