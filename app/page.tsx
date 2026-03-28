"use client";

import { useState } from "react";
import { IntroScreen } from "@/components/intro-screen";
import { QuizScreen } from "@/components/quiz-screen";
import { LoadingScreen } from "@/components/loading-screen";
import { ResultScreen } from "@/components/result-screen";
import { calculateResult, languagePartners, notFoundResults } from "@/lib/quiz-data";

export type GameState = "intro" | "quiz" | "loading" | "result";
export type Gender = "male" | "female";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("intro");
  const [userName, setUserName] = useState("");
  const [userGender, setUserGender] = useState<Gender>("male");
  const [result, setResult] = useState<typeof languagePartners.male[0] | null>(null);
  const [isNotFound, setIsNotFound] = useState(false);

  const handleStartQuiz = (name: string, gender: Gender) => {
    setUserName(name);
    setUserGender(gender);
    setGameState("quiz");
  };

  const handleQuizComplete = (answers: string[]) => {
    setGameState("loading");
    
    // 로딩 후 결과 계산
    setTimeout(() => {
      const calculatedResult = calculateResult(answers, userGender);
      if (calculatedResult === null) {
        setIsNotFound(true);
        setResult(null);
      } else {
        setIsNotFound(false);
        setResult(calculatedResult);
      }
      setGameState("result");
    }, 3000);
  };

  const handleRestart = () => {
    setGameState("intro");
    setUserName("");
    setResult(null);
    setIsNotFound(false);
  };

  return (
    <>
      {gameState === "intro" && (
        <IntroScreen onStart={handleStartQuiz} />
      )}

      {gameState === "quiz" && (
        <QuizScreen
          userName={userName}
          onComplete={handleQuizComplete}
        />
      )}

      {gameState === "loading" && (
        <LoadingScreen userName={userName} gender={userGender} />
      )}

      {gameState === "result" && (
        <ResultScreen
          result={result}
          isNotFound={isNotFound}
          notFoundData={notFoundResults[userGender]}
          userName={userName}
          gender={userGender}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}
