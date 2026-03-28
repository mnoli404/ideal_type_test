"use client";

import Image from "next/image";
import { Share2, RotateCcw, AlertTriangle } from "lucide-react";
import { languagePartners, type UnicornNotFound } from "@/lib/quiz-data";
import { getResultHeroImageSrc, getNotFoundHeroImageSrc } from "@/lib/result-hero-images";
import { BottomNav } from "./bottom-nav";
import type { Gender } from "@/app/page";

type LanguagePartner = (typeof languagePartners.male)[0];

interface ResultScreenProps {
  result: LanguagePartner | null;
  isNotFound: boolean;
  notFoundContent: UnicornNotFound;
  userName: string;
  gender: Gender;
  onRestart: () => void;
}

const heroSizes = "(max-width: 768px) 384px, 50vw";

function ResultHeroFrame({
  heroSrc,
  fallbackEmoji,
  nameLabel,
  tintColor,
}: {
  heroSrc: string | undefined;
  fallbackEmoji: string;
  nameLabel: string;
  tintColor: string;
}) {
  const showImage = Boolean(heroSrc);

  return (
    <div
      className="aspect-[3/4] md:min-h-[280px] md:flex-1 rounded-2xl overflow-hidden relative max-w-sm mx-auto md:max-w-none w-full"
      style={{ backgroundColor: tintColor + "20" }}
    >
      <div className="absolute inset-0 z-0">
        {showImage && heroSrc ? (
          <Image
            src={heroSrc}
            alt={`${nameLabel} 타입 이상형 일러스트`}
            fill
            className="object-cover object-center"
            sizes={heroSizes}
            priority
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-8xl md:text-9xl">{fallbackEmoji}</span>
          </div>
        )}
      </div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
      {!showImage && (
        <div className="absolute inset-0 z-[2] opacity-20 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-0.5 bg-primary"
              style={{ top: `${20 + i * 15}%`, opacity: 0.3 + i * 0.1 }}
            />
          ))}
        </div>
      )}
      <div className="absolute bottom-4 left-4 right-4 z-[3] flex justify-between gap-2">
        <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full truncate">
          {nameLabel}
        </span>
        <span className="bg-card/80 text-foreground text-xs font-bold px-3 py-1 rounded-full shrink-0">
          만우절 한정
        </span>
      </div>
    </div>
  );
}

export function ResultScreen({
  result,
  isNotFound,
  notFoundContent,
  userName,
  gender,
  onRestart,
}: ResultScreenProps) {
  const seekLabel = gender === "male" ? "남자친구" : "여자친구";

  if (isNotFound || !result) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 pb-24 md:pb-8">
          <div className="w-full max-w-md text-center">
            <div className="mb-6 max-w-sm mx-auto w-full">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative bg-muted">
                <Image
                  src={getNotFoundHeroImageSrc(gender)}
                  alt="404 유니콘 일러스트"
                  fill
                  className="object-cover object-center"
                  sizes={heroSizes}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-display text-destructive mb-2 leading-tight">
              {notFoundContent.headline}
            </h1>
            <p className="text-sm text-muted-foreground mb-6">{userName}님, 만우절 보너스 결과예요</p>

            <div className="bg-card border border-destructive/20 rounded-xl p-5 mb-6 text-left">
              <p className="text-sm font-medium text-primary mb-3">
                &ldquo;{notFoundContent.tagline}&rdquo;
              </p>
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                {notFoundContent.detailDescription}
              </p>
            </div>

            <button
              onClick={onRestart}
              className="w-full py-4 rounded-full font-bold text-lg bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              진심으로 다시 테스트하기
            </button>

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

  const shareSnippet = `${result.nameEn}: ${result.archetype} — 「${result.tagline}」`;
  const heroSrc = getResultHeroImageSrc(result.id, gender);

  const handleShare = () => {
    const text = `나의 프로그래밍 언어 이상형: ${shareSnippet}`;
    if (navigator.share) {
      navigator.share({
        title: "내 프로그래밍 언어 이상형 결과",
        text,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${text} ${window.location.href}`);
      alert("링크와 결과 문구가 복사되었어요!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 px-4 py-6 pb-24 md:pb-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-2 rounded-full text-sm font-bold shadow-lg">
              궁합 매칭 완료
            </div>
          </div>

          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-display text-accent mb-1 leading-tight">
              {result.nameEn}: {result.archetype}
            </h1>
            <p className="text-sm text-muted-foreground">
              {userName}님의 {seekLabel} 후보 — {result.name}
            </p>
          </div>

          <div className="grid md:grid-cols-2 md:items-stretch gap-6 mb-8">
            <div className="relative md:flex md:flex-col">
              <ResultHeroFrame
                heroSrc={heroSrc}
                fallbackEmoji={result.emoji}
                nameLabel={result.nameEn}
                tintColor={result.color}
              />
            </div>

            <div className="flex flex-col justify-center gap-3 min-h-0">
              <button
                type="button"
                onClick={handleShare}
                className="w-full py-3.5 rounded-full font-bold bg-gradient-to-r from-primary to-accent text-primary-foreground flex items-center justify-center gap-2 hover:shadow-lg transition-all"
              >
                <Share2 className="w-4 h-4" />
                결과 공유하기
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="w-full py-3.5 rounded-full font-bold border-2 border-primary/30 text-foreground flex items-center justify-center gap-2 hover:bg-primary/10 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                다시 테스트하기
              </button>
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-3 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-destructive">희귀 이벤트 안내</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    가끔 <strong>404 유니콘</strong> 결과가 랜덤으로 뜹니다. 만우절이니 당황하지 마세요!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-primary/20 rounded-xl p-5 text-left mb-6">
            <p className="text-xs text-muted-foreground mb-2">대표 멘트</p>
            <p className="text-lg font-display text-primary leading-snug">
              &ldquo;{result.tagline}&rdquo;
            </p>
            <div className="mt-5 pt-5 border-t border-primary/10">
              <p className="text-xs text-muted-foreground mb-2">상세 해설</p>
              <p className="text-sm text-foreground leading-relaxed">{result.detailDescription}</p>
            </div>
          </div>

          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
            <p className="text-xs font-bold text-destructive mb-1.5">주의 · {result.nameEn} 타입</p>
            <p className="text-xs text-foreground leading-relaxed">{result.resultWarning}</p>
          </div>
        </div>
      </main>

      <BottomNav currentTab="my-flirts" />
    </div>
  );
}
