"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { QuizAnswers } from "@/types/quiz";
import { quizSteps } from "@/lib/recommendation/quiz";
import { buildRecommendation } from "@/lib/recommendation/engine";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";
import { QuizStep } from "./QuizStep";
import { RecommendationResultView } from "./RecommendationResult";

type AnswerState = Record<string, string[]>;

const emptyAnswers: AnswerState = {
  shoppingFor: [],
  experience: [],
  interests: [],
  style: [],
  budget: [],
  features: [],
};

function toQuizAnswers(state: AnswerState): QuizAnswers {
  return {
    shoppingFor: (state.shoppingFor[0] ?? "self") as QuizAnswers["shoppingFor"],
    experience: (state.experience[0] ?? "beginner") as QuizAnswers["experience"],
    interests: state.interests as QuizAnswers["interests"],
    style: (state.style[0] ?? "minimal-discreet") as QuizAnswers["style"],
    budget: (state.budget[0] ?? "mixed") as QuizAnswers["budget"],
    features: state.features as QuizAnswers["features"],
  };
}

export function RecommendationQuiz() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerState>(emptyAnswers);
  const [finished, setFinished] = useState(false);

  const step = quizSteps[stepIndex];
  const isLast = stepIndex === quizSteps.length - 1;
  const canContinue = answers[step.id].length > 0;
  const progress = (stepIndex / quizSteps.length) * 100;

  const select = (value: string) => {
    setAnswers((current) => {
      const selected = current[step.id];
      if (step.multiple) {
        return {
          ...current,
          [step.id]: selected.includes(value)
            ? selected.filter((item) => item !== value)
            : [...selected, value],
        };
      }
      return { ...current, [step.id]: [value] };
    });
    // Single-choice steps auto-advance after a beat for a fluid feel.
    if (!step.multiple && !isLast) {
      window.setTimeout(() => setStepIndex((index) => Math.min(index + 1, quizSteps.length - 1)), 350);
    }
  };

  const finish = () => {
    const quizAnswers = toQuizAnswers(answers);
    // Store locally so the demo admin screen can show "customer quiz results".
    const history = JSON.parse(window.localStorage.getItem("velvet-quiz-results") ?? "[]");
    history.push({ answers: quizAnswers, createdAt: new Date().toISOString() });
    window.localStorage.setItem("velvet-quiz-results", JSON.stringify(history));
    setFinished(true);
  };

  const restart = () => {
    setAnswers(emptyAnswers);
    setStepIndex(0);
    setFinished(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (finished) {
    const quizAnswers = toQuizAnswers(answers);
    return (
      <RecommendationResultView
        result={buildRecommendation(quizAnswers)}
        answers={quizAnswers}
        onRestart={restart}
      />
    );
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-10">
        <div className="flex justify-between text-xs font-medium text-noir-500">
          <span>
            {stepIndex + 1}. kérdés a {quizSteps.length}-ból
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-noir-900/10"
        >
          <motion.div
            className="h-full rounded-full bg-noir-900"
            animate={{ width: `${Math.max(progress, 4)}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <QuizStep key={step.id} step={step} selected={answers[step.id]} onSelect={select} />
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => setStepIndex((index) => Math.max(0, index - 1))}
          disabled={stepIndex === 0}
        >
          <Icon name="arrow-left" size={16} />
          Vissza
        </Button>
        {isLast ? (
          <Button size="lg" onClick={finish} disabled={!canContinue}>
            Ajánlás megjelenítése
          </Button>
        ) : (
          <Button
            size="lg"
            onClick={() => setStepIndex((index) => index + 1)}
            disabled={!canContinue}
          >
            Tovább
            <Icon name="arrow-right" size={16} />
          </Button>
        )}
      </div>

      <p className="mx-auto mt-8 flex max-w-md items-center justify-center gap-1.5 text-center text-xs text-noir-400">
        <Icon name="lock" size={13} />
        A válaszaidat csak az ajánlás elkészítéséhez használjuk – nem kérünk
        személyes adatot.
      </p>
    </div>
  );
}
