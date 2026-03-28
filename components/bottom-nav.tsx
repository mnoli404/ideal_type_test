"use client";

import { Heart, MessageCircle, User, HeartCrack } from "lucide-react";

interface BottomNavProps {
  currentTab?: "find-love" | "my-flirts" | "love-lab" | "heartbreak";
}

export function BottomNav({ currentTab = "find-love" }: BottomNavProps) {
  const tabs = [
    { id: "find-love" as const, label: "사랑 찾기", icon: Heart },
    { id: "my-flirts" as const, label: "나의 결과", icon: MessageCircle },
    { id: "love-lab" as const, label: "러브 랩", icon: User },
    { id: "heartbreak" as const, label: "404 유니콘", icon: HeartCrack },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-sm border-t border-primary/20 z-50 md:hidden">
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${
                isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "fill-current" : ""}`} />
              <span className="text-[10px] font-bold leading-tight text-center max-w-[4.5rem]">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
