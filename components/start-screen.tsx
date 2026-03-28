"use client";

import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface StartScreenProps {
  onStart: (name: string, preferredGender: "male" | "female") => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  const [name, setName] = useState("");
  const [preferredGender, setPreferredGender] = useState<"male" | "female" | null>(null);
  const [showError, setShowError] = useState(false);

  const handleStart = () => {
    if (!name.trim() || !preferredGender) {
      setShowError(true);
      return;
    }
    onStart(name.trim(), preferredGender);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-200 via-pink-100 to-pink-50 flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-pink-300/50 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              fontSize: `${12 + Math.random() * 24}px`,
            }}
            size={20 + Math.random() * 30}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-md w-full">
        {/* Title with sparkles */}
        <div className="mb-8">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Sparkles className="text-yellow-400 animate-spin" style={{ animationDuration: "3s" }} />
            <span className="text-2xl">💕</span>
            <Sparkles className="text-yellow-400 animate-spin" style={{ animationDuration: "3s" }} />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-pink-600 mb-2 drop-shadow-lg" style={{ textShadow: "2px 2px 0 #fff, -2px -2px 0 #fff" }}>
            내 이상형
          </h1>
          <h1 className="text-3xl md:text-4xl font-black text-pink-500 mb-4 drop-shadow-lg" style={{ textShadow: "2px 2px 0 #fff, -2px -2px 0 #fff" }}>
            프로그래밍 언어는? 💻
          </h1>
          <p className="text-pink-700 text-lg font-medium">
            컴퓨터 언어가 연인이라면...?
          </p>
          <p className="text-pink-600 text-sm mt-1">
            (주의: 과몰입 금지 🚨)
          </p>
        </div>

        {/* Input form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-pink-300 space-y-6">
          {/* Name input */}
          <div className="space-y-2">
            <label className="block text-pink-600 font-bold text-lg text-left">
              💝 당신의 이름은?
            </label>
            <Input
              type="text"
              placeholder="이름을 입력해주세요~"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setShowError(false);
              }}
              className="w-full text-center text-lg border-2 border-pink-300 focus:border-pink-500 focus:ring-pink-400 rounded-full py-6 bg-pink-50"
            />
          </div>

          {/* Gender selection */}
          <div className="space-y-2">
            <label className="block text-pink-600 font-bold text-lg text-left">
              💘 원하는 연인의 성별은?
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setPreferredGender("male");
                  setShowError(false);
                }}
                className={`py-4 px-6 rounded-full text-lg font-bold transition-all duration-300 border-3 ${
                  preferredGender === "male"
                    ? "bg-blue-400 text-white border-blue-500 shadow-lg scale-105"
                    : "bg-blue-100 text-blue-600 border-blue-300 hover:bg-blue-200"
                }`}
              >
                👨 남자친구
              </button>
              <button
                onClick={() => {
                  setPreferredGender("female");
                  setShowError(false);
                }}
                className={`py-4 px-6 rounded-full text-lg font-bold transition-all duration-300 border-3 ${
                  preferredGender === "female"
                    ? "bg-pink-400 text-white border-pink-500 shadow-lg scale-105"
                    : "bg-pink-100 text-pink-600 border-pink-300 hover:bg-pink-200"
                }`}
              >
                👩 여자친구
              </button>
            </div>
          </div>

          {/* Error message */}
          {showError && (
            <p className="text-red-500 text-sm animate-pulse">
              ⚠️ 이름과 원하는 연인 성별을 모두 입력해주세요!
            </p>
          )}

          {/* Start button */}
          <Button
            onClick={handleStart}
            className="w-full py-6 text-xl font-black bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 border-0"
          >
            💕 테스트 시작하기 💕
          </Button>
        </div>

        {/* Footer */}
        <p className="mt-6 text-pink-500 text-xs">
          * 이 테스트는 재미로만 봐주세요 (진지하게 받아들이면 지는 거)
        </p>
      </div>
    </div>
  );
}
