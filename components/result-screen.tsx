"use client";

import { useState, useEffect } from "react";
import { Heart, Share2, RotateCcw, AlertTriangle, HeartCrack, Cpu, Activity, Clock } from "lucide-react";
import { languagePartners, notFoundResults } from "@/lib/quiz-data";
import { Header } from "./header";
import { BottomNav } from "./bottom-nav";
import type { Gender } from "@/app/page";

type LanguagePartner = (typeof languagePartners.male)[0];

interface ResultScreenProps {
  result: LanguagePartner | null;
  isNotFound: boolean;
  notFoundData: (typeof notFoundResults)["male"];
  userName: string;
  gender: Gender;
  onRestart: () => void;
}

export function ResultScreen({
  result,
  isNotFound,
  notFoundData,
  userName,
  gender,
  onRestart,
}: ResultScreenProps) {
  const [currentFlirtIndex, setCurrentFlirtIndex] = useState(0);
  const [showFlirt, setShowFlirt] = useState(true);

  useEffect(() => {
    if (result && !isNotFound) {
      const interval = setInterval(() => {
        setCurrentFlirtIndex((prev) => (prev + 1) % result.flirtLines.length);
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [result, isNotFound]);

  // 404 Not Found 결과
  if (isNotFound || !result) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header currentTab="heartbreak" />

        <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 pb-24 md:pb-8">
          <div className="w-full max-w-md text-center">
            {/* Broken Heart Icon */}
            <div className="mb-6">
              <div className="w-24 h-24 mx-auto rounded-full bg-destructive/10 flex items-center justify-center">
                <HeartCrack className="w-12 h-12 text-destructive" />
              </div>
            </div>

            {/* 404 Title */}
            <h1 className="text-3xl md:text-4xl font-display text-destructive mb-2">
              404: {gender === "male" ? "BOYFRIEND" : "GIRLFRIEND"} NOT FOUND
            </h1>
            <p className="text-sm text-muted-foreground mb-8 uppercase tracking-wider">
              ERROR @LOVE: LOST SEGMENTATION FAULT IN LOVE.CPP
            </p>

            {/* Description */}
            <div className="bg-card border border-destructive/20 rounded-xl p-6 mb-6 text-left">
              <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                {notFoundData.description}
              </p>
            </div>

            {/* Consolation Messages */}
            <div className="space-y-2 mb-8">
              {notFoundData.consolation.map((msg, i) => (
                <p
                  key={i}
                  className="text-xs text-muted-foreground italic"
                >
                  {msg}
                </p>
              ))}
            </div>

            {/* Retry Button */}
            <button
              onClick={onRestart}
              className="w-full py-4 rounded-full font-bold text-lg bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              다시 찾아보기
            </button>

            {/* Loading bar animation */}
            <div className="mt-8">
              <div className="w-full bg-muted rounded-full h-1 overflow-hidden">
                <div className="w-1/3 bg-destructive h-full rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        </main>

        <BottomNav currentTab="heartbreak" />
      </div>
    );
  }

  // 정상 결과
  const partnerTitle = gender === "male" ? "Husbando" : "Waifu";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header currentTab="my-flirts" />

      <main className="flex-1 px-4 py-6 pb-24 md:pb-8">
        <div className="max-w-2xl mx-auto">
          {/* Perfect Match Badge */}
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-2 rounded-full text-sm font-bold shadow-lg">
              Your Perfect Match!
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-6">
            <h1 className="text-4xl md:text-5xl font-display text-accent mb-2">
              {result.name} {partnerTitle}
            </h1>
            <p className="text-sm text-muted-foreground">
              Compilation was successful. Your heart is now executable.
            </p>
          </div>

          {/* Result Content Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left: Character Image Placeholder */}
            <div className="relative">
              <div 
                className="aspect-[3/4] rounded-2xl overflow-hidden relative"
                style={{ backgroundColor: result.color + "20" }}
              >
                {/* Cyberpunk effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Character emoji as placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-9xl">{result.emoji}</span>
                </div>

                {/* Glitch effect lines */}
                <div className="absolute inset-0 opacity-20">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-full h-0.5 bg-primary"
                      style={{ top: `${20 + i * 15}%`, opacity: 0.3 + (i * 0.1) }}
                    />
                  ))}
                </div>

                {/* Bottom labels */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    BRO LOVER
                  </span>
                  <span className="bg-card/80 text-foreground text-xs font-bold px-3 py-1 rounded-full">
                    LOW LATENCY
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Stats and Info */}
            <div className="space-y-4">
              {/* Stats Panel */}
              <div className="bg-card border border-primary/20 rounded-xl p-4 space-y-4">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  RELATIONSHIP DIAGNOSTICS
                </h3>

                {/* Chemistry Bar */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Chemistry_exe</span>
                    <span className="text-primary font-bold">99.9%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-to-r from-primary to-accent h-full rounded-full" style={{ width: "99.9%" }} />
                  </div>
                </div>

                {/* Obsession Level */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Obsession_Level</span>
                    <span className="text-destructive font-bold">Critical</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-destructive h-full rounded-full" style={{ width: "95%" }} />
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <Cpu className="w-5 h-5 mx-auto text-primary mb-1" />
                    <p className="text-xs text-muted-foreground">ALGORITHM LIFE</p>
                    <p className="font-bold text-foreground">42 GB</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <Activity className="w-5 h-5 mx-auto text-primary mb-1" />
                    <p className="text-xs text-muted-foreground">HEART RATE</p>
                    <p className="font-bold text-foreground">0.001ms</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: "내 프로그래밍 소울메이트 결과!",
                      text: `나의 프로그래밍 연인은 ${result.name}! "${result.catchphrase}"`,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(
                      `나의 프로그래밍 연인은 ${result.name}! "${result.catchphrase}" - 너도 테스트 해봐! ${window.location.href}`
                    );
                    alert("링크가 복사되었어요! 친구에게 공유해보세요");
                  }
                }}
                className="w-full py-3 rounded-full font-bold bg-gradient-to-r from-primary to-accent text-primary-foreground flex items-center justify-center gap-2 hover:shadow-lg transition-all"
              >
                <Share2 className="w-4 h-4" />
                Share your love (bragging)
              </button>

              <button
                onClick={onRestart}
                className="w-full py-3 rounded-full font-bold border-2 border-primary/30 text-foreground flex items-center justify-center gap-2 hover:bg-primary/10 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                Retry (if you dare)
              </button>

              {/* Warning Box */}
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-3 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-destructive">RARE EVENT DETECTED</p>
                  <p className="text-xs text-muted-foreground">
                    Rumor has it some unlucky users receive the dreaded 404 {gender === "male" ? "Boyfriend" : "Girlfriend"} Error. {`Don't`} push your luck!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quote Section */}
          <div className="mt-8 text-center">
            <p className="text-xl font-display text-primary mb-2">
              &ldquo;{result.catchphrase}&rdquo;
            </p>
          </div>

          {/* Flirt Message */}
          <div className="mt-6 bg-card border border-primary/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <span className="text-3xl flex-shrink-0">{result.emoji}</span>
              <div className="min-h-16">
                <p className="text-xs text-muted-foreground mb-1">
                  {result.name}
                  {gender === "male" ? "이" : "가"} {userName}님에게 말합니다...
                </p>
                <p className="text-sm font-medium text-foreground transition-all duration-300">
                  &ldquo;{result.flirtLines[currentFlirtIndex]}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Warning Footer */}
          <div className="mt-6 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
            <p className="text-xs text-center text-destructive font-bold">
              WARNING: MAY CONSUME 100% OF YOUR EMOTIONAL CPU
            </p>
          </div>
        </div>
      </main>

      <BottomNav currentTab="my-flirts" />
    </div>
  );
}
