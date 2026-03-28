"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { quizQuestions } from "@/lib/quiz-data";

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
    <div className="min-h-screen bg-background flex flex-col items-center p-4 overflow-hidden relative">

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md flex flex-col min-h-screen py-6">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-primary font-bold text-sm">
              Q{currentQuestion + 1} / {quizQuestions.length}
            </span>
            <span className="text-muted-foreground text-sm">
              {userName}님의 이상형 찾는 중... 💕
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-4 overflow-hidden border-2 border-primary/30">
            <div
              className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-500 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Question card */}
        <div 
          className={`bg-card/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-primary/50 flex-1 flex flex-col transition-all duration-300 ${isAnimating ? "opacity-50 scale-95" : ""}`}
        >
          {/* Question number badge */}
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-2 rounded-full font-bold text-lg shadow-lg">
              💝 질문 {currentQuestion + 1}
            </div>
          </div>

          {/* Question text */}
          <div className="text-center mb-8 flex-shrink-0">
            <h2 className="text-xl md:text-2xl font-bold text-foreground leading-relaxed">
              {question.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={isAnimating}
                className={`w-full p-5 rounded-2xl text-left text-lg font-medium transition-all duration-300 border-2 ${
                  selectedOption === index
                    ? "bg-gradient-to-r from-primary to-accent text-primary-foreground border-primary shadow-lg scale-[1.02] ring-4 ring-primary/30"
                    : "bg-muted text-foreground border-primary/30 hover:bg-primary/10 hover:border-primary/50 hover:shadow-md"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    selectedOption === index
                      ? "bg-primary-foreground text-primary"
                      : "bg-primary/20 text-primary"
                  }`}>
                    {index === 0 ? "A" : "B"}
                  </span>
                  <span className="flex-1">{option.text}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Next button */}
          <div className="mt-6 flex-shrink-0">
            <button
              onClick={handleNext}
              disabled={selectedOption === null || isAnimating}
              className={`w-full py-4 rounded-full text-lg font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                selectedOption !== null
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl hover:scale-[1.02]"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              {currentQuestion < quizQuestions.length - 1 ? (
                <>
                  다음 질문으로 <ChevronRight size={24} />
                </>
              ) : (
                <>
                  💕 결과 보기 💕
                </>
              )}
            </button>
          </div>
        </div>

        {/* Fun messages */}
        <div className="mt-4 text-center">
          <p className="text-primary text-sm italic animate-pulse">
            {currentQuestion < 3 && "두근두근... 어떤 언어가 나올까? 💓"}
            {currentQuestion >= 3 && currentQuestion < 6 && "점점 윤곽이 드러나고 있어요...! 👀"}
            {currentQuestion >= 6 && "거의 다 왔어요! 운명의 언어가 기다리고 있어요! ✨"}
          </p>
        </div>
      </div>
    </div>
  );
}
