"use client";

import { useState } from "react";
import { Heart, X, Code, Sparkles, Binary, Pencil } from "lucide-react";
import { Header } from "./header";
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
      <Header currentTab="find-love" />

      {/* Floating hearts background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-primary/10 animate-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.5}s`,
            }}
            size={20 + (i % 3) * 10}
          />
        ))}
      </div>

      <main className="flex-1 flex flex-col items-center px-4 py-8 pb-24 md:pb-8 relative z-10">
        {/* NEW ROMANCE ALERT Badge */}
        <div className="mb-4">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">NEW ROMANCE ALERT</span>
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
        </div>

        {/* Main Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-display text-primary leading-tight mb-2">
            My Lover is a...
          </h1>
          <h1 className="text-4xl md:text-6xl font-display text-accent leading-tight">
            Computer Language?!
          </h1>
          <p className="text-muted-foreground mt-4 text-sm md:text-base max-w-md mx-auto">
            Ever wondered why you dream in C++ or get butterflies over Python? {`Let's`} find your binary soulmate.
          </p>
        </div>

        {/* Input Form Card */}
        <div className="w-full max-w-md space-y-6">
          {/* Name Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-1">
              {`What's`} your name, honey?
              <span className="text-yellow-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Type your sweet name here..."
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

          {/* Gender Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Your romantic orientation?
            </label>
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
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  gender === "male" ? "bg-primary text-primary-foreground" : "bg-primary/20 text-primary"
                }`}>
                  <Heart className="w-6 h-6" />
                </div>
                <span className="font-bold text-foreground text-sm">SOFTHEART (O)</span>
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
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  gender === "female" ? "bg-accent text-accent-foreground" : "bg-accent/20 text-accent"
                }`}>
                  <X className="w-6 h-6" />
                </div>
                <span className="font-bold text-foreground text-sm">COLDCODE (X)</span>
                <span className="text-xs text-muted-foreground">여자친구 찾기</span>
              </button>
            </div>
          </div>

          {showError && (
            <p className="text-destructive text-sm text-center animate-shake font-medium">
              Be Careful: Your heart might explode!
            </p>
          )}

          {/* Start Button */}
          <button
            onClick={handleStart}
            className="w-full py-4 rounded-full font-bold text-lg bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <Heart className="w-5 h-5" />
            FIND LOVE
          </button>

          {/* Warning */}
          <p className="text-center text-xs text-muted-foreground">
            Be Careful: Your heart might explode!
          </p>
        </div>

        {/* Feature Cards */}
        <div className="w-full max-w-2xl mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card border border-primary/20 rounded-xl p-4 flex items-start gap-3">
            <Code className="w-8 h-8 text-muted-foreground flex-shrink-0" />
            <div>
              <h3 className="font-bold text-foreground text-sm">Poetry in Code</h3>
              <p className="text-xs text-muted-foreground mt-1">Our algorithms analyze your personality traits to find the most romantic syntax.</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary to-accent rounded-xl p-4 flex items-start gap-3 text-primary-foreground relative overflow-hidden">
            <div className="absolute top-2 right-2 bg-primary-foreground/20 rounded-full px-2 py-0.5 text-[10px] font-bold">TRENDING</div>
            <Sparkles className="w-8 h-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-sm">99.9% Compatibility</h3>
              <p className="text-xs mt-1 opacity-90">Join over 1M developers who found their digital soulmate through our match-approved test.</p>
            </div>
          </div>

          <div className="bg-card border border-primary/20 rounded-xl p-4 flex items-start gap-3">
            <Binary className="w-8 h-8 text-muted-foreground flex-shrink-0" />
            <div>
              <h3 className="font-bold text-foreground text-sm">Love is Binary</h3>
              <p className="text-xs text-muted-foreground mt-1">{`It's`} either true or false. Zeros or ones. You and your future language spouse.</p>
            </div>
          </div>
        </div>

        {/* Footer Text */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">🐍</span>
            <span className="text-2xl">💕</span>
            <span className="text-2xl">💎</span>
          </div>
          <p className="text-primary font-display text-lg">
            Is it C#? Python? Or maybe Ruby?
          </p>
          <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
            THE DIGITAL ROMANCIER KNOWS YOUR TYPE
          </p>
        </div>
      </main>

      <BottomNav currentTab="find-love" />
    </div>
  );
}
