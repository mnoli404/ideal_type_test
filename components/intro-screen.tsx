"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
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
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative">
      {/* 싼마이 스타일 타이틀 */}
      <div className="text-center mb-8 animate-bounce-slow">
        <div className="text-6xl mb-4">💕🖥️💕</div>
        <h1 className="text-3xl md:text-5xl font-display text-primary drop-shadow-lg mb-2">
          프로그래밍 언어가
        </h1>
        <h1 className="text-3xl md:text-5xl font-display text-accent drop-shadow-lg mb-4">
          연인이라면?
        </h1>
        <div className="flex justify-center gap-2 flex-wrap">
          <span className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold animate-pulse">
            두근두근
          </span>
          <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold animate-pulse delay-100">
            설렘주의
          </span>
          <span className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-bold animate-pulse delay-200">
            극혐주의
          </span>
        </div>
      </div>

      <Card className="w-full max-w-md bg-card/90 backdrop-blur border-2 border-primary shadow-2xl shadow-pink-500/20">
        <CardContent className="p-6 space-y-6">
          {/* 이름 입력 */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground flex items-center gap-2">
              <span>💝</span> 당신의 이름은?
            </label>
            <Input
              placeholder="이름을 입력해주세요..."
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setShowError(false);
              }}
              className="border-2 border-primary/50 focus:border-primary bg-background text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* 성별 선택 */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground flex items-center gap-2">
              <span>💘</span> 어떤 연인을 찾고 있나요?
            </label>
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant={gender === "male" ? "default" : "outline"}
                className={`h-20 flex flex-col gap-1 transition-all ${
                  gender === "male"
                    ? "bg-primary text-primary-foreground scale-105 shadow-lg"
                    : "border-2 border-primary/50 hover:bg-primary/10"
                }`}
                onClick={() => {
                  setGender("male");
                  setShowError(false);
                }}
              >
                <span className="text-3xl">👨‍💻</span>
                <span className="font-bold">남자친구</span>
              </Button>
              <Button
                type="button"
                variant={gender === "female" ? "default" : "outline"}
                className={`h-20 flex flex-col gap-1 transition-all ${
                  gender === "female"
                    ? "bg-accent text-accent-foreground scale-105 shadow-lg"
                    : "border-2 border-accent/50 hover:bg-accent/10"
                }`}
                onClick={() => {
                  setGender("female");
                  setShowError(false);
                }}
              >
                <span className="text-3xl">👩‍💻</span>
                <span className="font-bold">여자친구</span>
              </Button>
            </div>
          </div>

          {showError && (
            <p className="text-destructive text-sm text-center animate-shake font-bold">
              ⚠️ 이름과 원하는 연인 유형을 모두 선택해주세요!
            </p>
          )}

          {/* 시작 버튼 */}
          <Button
            onClick={handleStart}
            className="w-full h-14 text-lg font-bold bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <span className="mr-2">💓</span>
            내 코딩 소울메이트 찾기
            <span className="ml-2">💓</span>
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            ※ 이 테스트는 재미로만 봐주세요... 진지하게 받아들이면 지는 거예요 ※
          </p>
        </CardContent>
      </Card>

      {/* 하단 장식 */}
      <div className="mt-8 text-center text-muted-foreground text-sm">
        <p className="animate-pulse">✨ 8문항으로 알아보는 나의 프로그래밍 연인 ✨</p>
      </div>
    </div>
  );
}
