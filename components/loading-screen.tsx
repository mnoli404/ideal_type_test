"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import type { Gender } from "@/app/page";

interface LoadingScreenProps {
  userName: string;
  gender: Gender;
}

const loadingMessages = [
  "💕 당신의 답변을 분석 중...",
  "🔍 데이터베이스에서 이상형 검색 중...",
  "💘 호환성 체크 중...",
  "🔥 과몰입 레벨 측정 중...",
  "✨ 운명의 언어를 찾았어요!",
  "💝 결과 페이지 로딩 중..."
];

export function LoadingScreen({ userName, gender }: LoadingScreenProps) {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number; size: number }>>([]);

  useEffect(() => {
    // Generate random hearts
    const newHearts = [...Array(30)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      size: 16 + Math.random() * 20
    }));
    setHearts(newHearts);

    // Cycle through messages
    const messageInterval = setInterval(() => {
      setCurrentMessage(prev => {
        if (prev < loadingMessages.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 500);

    return () => {
      clearInterval(messageInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-300 via-pink-200 to-pink-100 flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Animated hearts rising up */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <Heart
            key={heart.id}
            className="absolute text-pink-400/60 animate-[rise_3s_ease-in-out_infinite]"
            style={{
              left: `${heart.left}%`,
              bottom: "-20px",
              animationDelay: `${heart.delay}s`,
            }}
            size={heart.size}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-md w-full">
        {/* Spinning loader */}
        <div className="mb-8 relative">
          <div className="w-32 h-32 mx-auto relative">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border-8 border-pink-200 animate-pulse" />
            {/* Spinning ring */}
            <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-pink-500 animate-spin" />
            {/* Center heart */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Heart className="w-12 h-12 text-pink-500 animate-pulse" fill="currentColor" />
            </div>
          </div>
        </div>

        {/* User name */}
        <h2 className="text-2xl font-bold text-pink-600 mb-4">
          {userName}님의 이상형 분석 중...
        </h2>

        {/* Flirty waiting message */}
        <div className="mb-4 text-lg text-pink-500 animate-pulse">
          {gender === "male" ? "👨‍💻 멋진 남자친구가" : "👩‍💻 매력적인 여자친구가"} 준비 중이에요~
        </div>

        {/* Loading messages */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-4 border-pink-300 min-h-[180px] flex flex-col justify-center">
          <div className="space-y-2">
            {loadingMessages.slice(0, currentMessage + 1).map((message, index) => (
              <p
                key={index}
                className={`text-base transition-all duration-300 ${
                  index === currentMessage
                    ? "text-pink-600 font-bold animate-pulse"
                    : "text-pink-400"
                }`}
              >
                {index < currentMessage ? "✓ " : ""}{message}
              </p>
            ))}
          </div>
        </div>

        {/* Loading bar */}
        <div className="mt-6 w-full bg-pink-200 rounded-full h-3 overflow-hidden border border-pink-300">
          <div 
            className="bg-gradient-to-r from-pink-400 to-rose-500 h-full rounded-full animate-[loading_3s_ease-out_forwards]"
          />
        </div>

        {/* Fun text */}
        <p className="mt-4 text-pink-500 text-sm">
          잠시만 기다려주세요... 운명의 언어가 다가오고 있어요! 💕
        </p>

        {/* Extra cheesy message */}
        <div className="mt-4 bg-pink-100 rounded-xl p-3 border-2 border-pink-200">
          <p className="text-pink-600 text-xs italic">
            ※ 두근거림은 정상입니다. 심장이 컴파일되는 소리예요 ※
          </p>
        </div>
      </div>

      {/* CSS for custom animations */}
      <style jsx>{`
        @keyframes rise {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes loading {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
