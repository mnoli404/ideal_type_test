"use client";

import { useEffect, useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { Header } from "./header";
import type { Gender } from "@/app/page";

interface LoadingScreenProps {
  userName: string;
  gender: Gender;
}

const loadingMessages = [
  "당신의 답변을 분석 중...",
  "데이터베이스에서 이상형 검색 중...",
  "호환성 체크 중...",
  "과몰입 레벨 측정 중...",
  "운명의 언어를 찾았어요!",
  "결과 페이지 로딩 중..."
];

export function LoadingScreen({ userName, gender }: LoadingScreenProps) {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 50);

    // Message cycling
    const messageInterval = setInterval(() => {
      setCurrentMessage(prev => {
        if (prev < loadingMessages.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header currentTab="love-lab" />

      {/* Floating hearts background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-primary/20 animate-float"
            style={{
              left: `${5 + i * 8}%`,
              top: `${10 + (i % 4) * 20}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${3 + (i % 3)}s`,
            }}
            size={16 + (i % 4) * 8}
            fill="currentColor"
          />
        ))}
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-md text-center">
          {/* Spinning Loader */}
          <div className="mb-8 relative">
            <div className="w-32 h-32 mx-auto relative">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
              {/* Spinning ring */}
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
              {/* Inner spinning ring */}
              <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-accent animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Heart className="w-10 h-10 text-primary animate-pulse" fill="currentColor" />
              </div>
            </div>
          </div>

          {/* User Name */}
          <h2 className="text-2xl font-display text-foreground mb-2">
            {userName}님의 이상형 분석 중...
          </h2>

          {/* Gender specific message */}
          <p className="text-muted-foreground mb-8">
            {gender === "male" ? "멋진 남자친구가" : "매력적인 여자친구가"} 준비 중이에요
          </p>

          {/* Loading Messages Box */}
          <div className="bg-card border border-primary/20 rounded-xl p-6 mb-6">
            <div className="space-y-2">
              {loadingMessages.slice(0, currentMessage + 1).map((message, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-2 text-sm transition-all duration-300 ${
                    index === currentMessage
                      ? "text-primary font-bold"
                      : "text-muted-foreground"
                  }`}
                >
                  {index < currentMessage ? (
                    <span className="text-primary">✓</span>
                  ) : index === currentMessage ? (
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  ) : null}
                  <span>{message}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden mb-4">
            <div 
              className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="text-xs text-muted-foreground">
            잠시만 기다려주세요... 운명의 언어가 다가오고 있어요!
          </p>

          {/* Cheesy Message */}
          <div className="mt-6 bg-primary/10 border border-primary/20 rounded-lg p-3">
            <p className="text-xs text-primary italic">
              두근거림은 정상입니다. 심장이 컴파일되는 소리예요
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
