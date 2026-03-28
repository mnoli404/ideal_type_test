"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { languagePartners, notFoundResults } from "@/lib/quiz-data";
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
  const [showFlirt, setShowFlirt] = useState(false);

  useEffect(() => {
    if (result && !isNotFound) {
      const interval = setInterval(() => {
        setShowFlirt(true);
        setCurrentFlirtIndex((prev) => (prev + 1) % result.flirtLines.length);
        setTimeout(() => setShowFlirt(false), 2500);
      }, 4000);

      // 첫 플러팅 즉시 표시
      setTimeout(() => setShowFlirt(true), 500);

      return () => clearInterval(interval);
    }
  }, [result, isNotFound]);

  // 404 Not Found 결과
  if (isNotFound || !result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <Card className="w-full max-w-md bg-card/90 backdrop-blur border-2 border-destructive/50 shadow-2xl">
          <CardContent className="p-8 text-center">
            {/* 404 이모지 */}
            <div className="text-8xl mb-6 animate-bounce">😭</div>

            {/* 404 타이틀 */}
            <h1 className="text-3xl font-display text-destructive mb-2">
              {notFoundData.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              {notFoundData.subtitle}
            </p>

            {/* 설명 */}
            <div className="bg-muted/50 rounded-xl p-4 mb-6">
              <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                {notFoundData.description}
              </p>
            </div>

            {/* 위로 메시지 */}
            <div className="space-y-2 mb-6">
              {notFoundData.consolation.map((msg, i) => (
                <p
                  key={i}
                  className="text-xs text-muted-foreground italic animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {msg}
                </p>
              ))}
            </div>

            {/* 다시하기 버튼 */}
            <Button
              onClick={onRestart}
              className="w-full h-14 text-lg font-bold bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary"
            >
              🔄 다시 찾아보기
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 정상 결과
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 py-8">
      {/* 결과 카드 */}
      <Card className="w-full max-w-md bg-card/90 backdrop-blur border-2 border-primary shadow-2xl shadow-pink-500/20">
        <CardContent className="p-6">
          {/* 헤더 */}
          <div className="text-center mb-6">
            <p className="text-sm text-muted-foreground mb-2">
              {userName}님의 프로그래밍 소울메이트는...
            </p>
            <div className="flex justify-center gap-2">
              <span className="animate-bounce">💕</span>
              <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>
                ✨
              </span>
              <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
                💕
              </span>
            </div>
          </div>

          {/* 언어 캐릭터 */}
          <div className="text-center mb-6">
            <div
              className="w-28 h-28 mx-auto rounded-full flex items-center justify-center text-6xl mb-4 shadow-lg animate-pulse"
              style={{ backgroundColor: result.color + "30" }}
            >
              {result.emoji}
            </div>
            <h2
              className="text-4xl font-display mb-1"
              style={{ color: result.color }}
            >
              {result.name}
            </h2>
            <p className="text-lg font-bold text-primary">{result.personality}</p>
          </div>

          {/* 캐치프레이즈 */}
          <div
            className="text-center mb-6 py-3 px-4 rounded-xl"
            style={{ backgroundColor: result.color + "15" }}
          >
            <p
              className="text-sm font-bold italic"
              style={{ color: result.color }}
            >
              &ldquo;{result.catchphrase}&rdquo;
            </p>
          </div>

          {/* 설명 */}
          <div className="bg-muted/50 rounded-xl p-4 mb-6">
            <p className="text-sm text-foreground leading-relaxed">
              {result.description}
            </p>
          </div>

          {/* 실시간 플러팅 메시지 */}
          <div className="relative min-h-24 mb-6">
            <div
              className={`absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-4 border-2 border-primary/30 transition-all duration-500 ${
                showFlirt ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{result.emoji}</span>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {result.name}
                    {gender === "male" ? "이" : "가"} 말합니다...
                  </p>
                  <p className="text-sm font-bold text-foreground">
                    &ldquo;{result.flirtLines[currentFlirtIndex]}&rdquo;
                  </p>
                </div>
              </div>
            </div>
            {!showFlirt && (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-sm text-muted-foreground animate-pulse">
                  {result.name}
                  {gender === "male" ? "이" : "가"} 무언가 말하려고 해요... 💬
                </p>
              </div>
            )}
          </div>

          {/* 버튼들 */}
          <div className="space-y-3">
            <Button
              onClick={onRestart}
              className="w-full h-12 text-base font-bold bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary"
            >
              🔄 다른 연인 찾아보기
            </Button>
            <Button
              variant="outline"
              className="w-full h-12 text-base font-bold border-2 border-primary/50 hover:bg-primary/10"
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
                  alert("링크가 복사되었어요! 친구에게 공유해보세요 💕");
                }
              }}
            >
              📤 결과 공유하기
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 하단 경고 */}
      <div className="mt-6 text-center">
        <p className="text-xs text-muted-foreground">
          ※ 이 결과를 진지하게 받아들이면 당신의 패배입니다 ※
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          ※ 실제 프로그래밍 언어와의 연애는 불가능합니다 ※
        </p>
      </div>
    </div>
  );
}
