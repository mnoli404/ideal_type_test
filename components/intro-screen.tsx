"use client";

import { useState } from "react";
import { Heart, Sparkles, Pencil } from "lucide-react";
import { BottomNav } from "./bottom-nav";
import type { Gender } from "@/app/page";

interface IntroScreenProps {
  onStart: (name: string, gender: Gender) => void;
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState<Gender | null>(null);
  const [showError, setShowError] = useState(false);

  const handleStart = () => {
    if (!name.trim() || !gender) {
      setShowError(true);
      return;
    }
    onStart(name.trim(), gender);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden>
        {[...Array(20)].map((_, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const useDrift = i % 2 === 0;
          const size = 12 + (i % 5) * 4;
          const opacityClass =
            i % 4 === 0
              ? "text-primary/45 fill-primary/25 stroke-primary/35"
              : i % 4 === 1
                ? "text-primary/35 fill-primary/18 stroke-primary/28"
                : "text-primary/30 fill-primary/15 stroke-primary/22";
          return (
            <Heart
              key={i}
              className={`absolute ${opacityClass} ${useDrift ? "animate-float-drift" : "animate-float"}`}
              style={{
                left: `${5 + col * 19 + (i % 3) * 3}%`,
                top: `${8 + row * 22 + (i % 4) * 5}%`,
                animationDelay: `${i * 0.35}s`,
                width: size,
                height: size,
              }}
            />
          );
        })}
      </div>

      <main className="flex-1 flex flex-col items-center px-4 py-8 pb-24 md:pb-8 relative z-10">
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary tracking-wider">만우절 러브 알림</span>
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-display text-primary leading-tight mb-2">내 연인은…</h1>
          <h1 className="text-4xl md:text-6xl font-display text-accent leading-tight">프로그래밍 언어?!</h1>
          <p className="text-muted-foreground mt-4 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            나와 찰떡궁합인 프로그래밍 언어 연인을 찾아볼 차례예요.
          </p>
        </div>

        <div className="w-full max-w-md space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-1">
              이름이 뭐예요?
              <span className="text-yellow-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="닉네임을 입력해 주세요"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setShowError(false);
                }}
                className="w-full px-4 py-3 pr-10 rounded-xl border-2 border-primary/30 bg-card focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder:text-muted-foreground"
              />
              <Pencil className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">누구를 찾을까요?</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  setGender("male");
                  setShowError(false);
                }}
                className={`relative p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                  gender === "male"
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "border-primary/30 bg-card hover:border-primary/50 hover:bg-primary/5"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    gender === "male" ? "bg-primary text-primary-foreground" : "bg-primary/20 text-primary"
                  }`}
                >
                  <Heart className="w-6 h-6" />
                </div>
                <span className="font-bold text-foreground text-sm">남자친구 모드</span>
                <span className="text-xs text-muted-foreground">남자친구 찾기</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setGender("female");
                  setShowError(false);
                }}
                className={`relative p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                  gender === "female"
                    ? "border-accent bg-accent/10 shadow-lg shadow-accent/20"
                    : "border-accent/30 bg-card hover:border-accent/50 hover:bg-accent/5"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    gender === "female" ? "bg-accent text-accent-foreground" : "bg-accent/20 text-accent"
                  }`}
                >
                  <Heart className="w-6 h-6" />
                </div>
                <span className="font-bold text-foreground text-sm">여자친구 모드</span>
                <span className="text-xs text-muted-foreground">여자친구 찾기</span>
              </button>
            </div>
          </div>

          {showError && (
            <p className="text-destructive text-sm text-center animate-shake font-medium">
              이름과 모드를 확인해 주세요. 심장이 타버릴 수 있어요!
            </p>
          )}

          <button
            type="button"
            onClick={handleStart}
            className="w-full py-4 rounded-full font-bold text-lg bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <Heart className="w-5 h-5" />
            테스트 시작하기
          </button>

          <p className="text-center text-xs text-muted-foreground">만우절 특집 — 너무 진지하게 받아들이지 마세요</p>
        </div>

        <div className="mt-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">🐍</span>
            <span className="text-2xl">💕</span>
            <span className="text-2xl">🦄</span>
          </div>
          <p className="text-primary font-display text-lg">만우절 한정, 디지털 로맨시어가 타입을 알려 드려요</p>
          <p className="text-xs text-muted-foreground mt-1 tracking-wider">즐거운 만우절 되세요</p>
        </div>
      </main>

      <BottomNav currentTab="find-love" />
    </div>
  );
}
