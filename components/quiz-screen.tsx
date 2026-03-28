"use client";

import { useState } from "react";
import { Heart, AlertCircle, Code } from "lucide-react";
import { quizQuestions } from "@/lib/quiz-data";
import { Header } from "./header";
import { BottomNav } from "./bottom-nav";

interface QuizScreenProps {
  userName: string;
  onComplete: (answers: string[]) => void;
}

export function QuizScreen({ userName, onComplete }: QuizScreenProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const handleSelect = (optionIndex: number) => {
    if (isAnimating) return;
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    if (selectedOption === null || isAnimating) return;

    setIsAnimating(true);
    const trait = question.options[selectedOption].trait;
    const newAnswers = [...answers, trait];
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setIsAnimating(false);
      } else {
        onComplete(newAnswers);
      }
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header currentTab="love-lab" />

      {/* Progress Hearts */}
      <div className="bg-gradient-to-b from-primary/10 to-transparent py-4">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-center justify-center gap-1">
            {quizQuestions.map((_, i) => (
              <Heart
                key={i}
                className={`w-4 h-4 transition-all ${
                  i <= currentQuestion
                    ? "text-primary fill-primary"
                    : "text-primary/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center px-4 py-6 pb-24 md:pb-8">
        {/* Question Badge */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
            <Code className="w-5 h-5 text-primary" />
          </div>
          <div className="text-xs font-medium text-muted-foreground">
            <span className="text-primary">C++ Cutie</span>
          </div>
        </div>

        {/* Question Number */}
        <div className="text-center mb-4">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
            QUESTION 0{currentQuestion + 1}: THE CRASH TEST
          </span>
        </div>

        {/* Question Text */}
        <div className="text-center mb-8 max-w-lg">
          <h2 className="text-2xl md:text-3xl font-display text-foreground leading-relaxed">
            {question.question}
          </h2>
        </div>

        {/* Options */}
        <div className="w-full max-w-md space-y-4">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={isAnimating}
              className={`w-full p-5 rounded-2xl text-left transition-all duration-300 border-2 flex items-start gap-4 ${
                selectedOption === index
                  ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                  : "border-primary/20 bg-card hover:border-primary/40 hover:bg-primary/5"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                  selectedOption === index
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/20 text-primary"
                }`}
              >
                {index === 0 ? "A" : "B"}
              </div>
              <div>
                <p className="font-medium text-foreground">{`'`}{option.text}{`'`}</p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                  {index === 0 ? "FLIRTY MODE" : "COLD LOGIC"}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Next Button */}
        <div className="w-full max-w-md mt-6">
          <button
            onClick={handleNext}
            disabled={selectedOption === null || isAnimating}
            className={`w-full py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 ${
              selectedOption !== null
                ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.02]"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            {currentQuestion < quizQuestions.length - 1 ? (
              <>다음 질문으로</>
            ) : (
              <>결과 보기</>
            )}
          </button>
        </div>

        {/* Hint Box */}
        <div className="w-full max-w-md mt-6">
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">
              {userName}님의 답변으로 당신이 Python인지 Stoic SQL인지 판단합니다...
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-md mt-6">
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            <span>진행률</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </main>

      <BottomNav currentTab="love-lab" />
    </div>
  );
}
