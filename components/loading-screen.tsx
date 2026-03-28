"use client";

import { useEffect, useState } from "react";
import type { Gender } from "@/app/page";

interface LoadingScreenProps {
  userName: string;
  gender: Gender;
}

const loadingMessages = [
  "💾 데이터베이스에서 이상형 검색 중...",
  "🔍 코드 스타일 분석 중...",
  "💕 호환성 체크 중...",
  "🎯 최적의 매칭 알고리즘 실행 중...",
  "✨ 운명의 언어 컴파일 중...",
  "🔥 심장 박동 데이터 수집 중...",
  "💘 사랑 주파수 동기화 중...",
];

const flirtyLoadingMessages = {
  male: [
    "어떤 남자가 당신을 기다리고 있을까요...? 💓",
    "두근두근... 곧 당신의 남친이 등장해요!",
    "그가 당신만을 기다리고 있어요... 설레지 않나요?",
  ],
  female: [
    "어떤 여자가 당신을 기다리고 있을까요...? 💓",
    "두근두근... 곧 당신의 여친이 등장해요!",
    "그녀가 당신만을 기다리고 있어요... 설레지 않나요?",
  ],
};

export function LoadingScreen({ userName, gender }: LoadingScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [dots, setDots] = useState("");

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 800);

    const dotInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 300);

    return () => {
      clearInterval(messageInterval);
      clearInterval(dotInterval);
    };
  }, []);

  const flirtyMessage =
    flirtyLoadingMessages[gender][
      Math.floor(Math.random() * flirtyLoadingMessages[gender].length)
    ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-background via-muted to-background">
      {/* 메인 로딩 애니메이션 */}
      <div className="relative mb-8">
        {/* 회전하는 하트들 */}
        <div className="relative w-32 h-32">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 flex items-center justify-center"
              style={{
                animation: `spin 3s linear infinite`,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              <span
                className="text-2xl"
                style={{
                  transform: `translateY(-50px) rotate(${i * 45}deg)`,
                }}
              >
                💕
              </span>
            </div>
          ))}
          {/* 중앙 이모지 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl animate-pulse">
              {gender === "male" ? "👨‍💻" : "👩‍💻"}
            </span>
          </div>
        </div>
      </div>

      {/* 사용자 메시지 */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-display text-primary mb-2">
          {userName}님의 운명의 연인을 찾고 있어요{dots}
        </h2>
        <p className="text-muted-foreground text-sm animate-pulse">
          {flirtyMessage}
        </p>
      </div>

      {/* 로딩 메시지 */}
      <div className="bg-card/80 backdrop-blur rounded-2xl p-6 border-2 border-primary/30 shadow-xl max-w-sm w-full">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" />
          <div
            className="w-3 h-3 bg-accent rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          />
          <div
            className="w-3 h-3 bg-secondary rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          />
          <p className="text-sm text-foreground font-medium flex-1">
            {loadingMessages[messageIndex]}
          </p>
        </div>
      </div>

      {/* 프로그레스 바 */}
      <div className="mt-8 w-full max-w-sm">
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-loading-bar"
            style={{
              backgroundSize: "200% 100%",
            }}
          />
        </div>
      </div>

      {/* 하단 싼마이 메시지 */}
      <div className="mt-8 text-center">
        <p className="text-xs text-muted-foreground italic">
          ※ 진지하게 기다리면 지는 겁니다 ※
        </p>
      </div>
    </div>
  );
}
