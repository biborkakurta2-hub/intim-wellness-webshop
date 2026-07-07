import type { Metadata } from "next";
import { RecommendationQuiz } from "@/components/quiz/RecommendationQuiz";

export const metadata: Metadata = {
  title: "Segítünk megtalálni, ami hozzád illik – Termékajánló kvíz",
  description:
    "Hat rövid, tapintatos kérdés – és személyre szabott termékajánlást kapsz egyezési pontszámmal. Diszkrét, kezdőbarát, kötelezettségmentes.",
};

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-plum-500">
          Termékajánló
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-plum-950 sm:text-4xl">
          Segítünk megtalálni, ami hozzád illik
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-noir-500">
          Válaszolj néhány rövid kérdésre, és személyre szabott ajánlást készítünk –
          kezdőbarát magyarázatokkal, egyezési pontszámmal, kötelezettség nélkül.
        </p>
      </header>
      <RecommendationQuiz />
    </div>
  );
}
