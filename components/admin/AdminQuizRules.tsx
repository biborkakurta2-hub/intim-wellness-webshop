"use client";

import { useState } from "react";
import { scoreWeights } from "@/lib/recommendation/engine";
import { Button } from "@/components/ui/button";

const weightLabels: Record<keyof typeof scoreWeights, string> = {
  category: "Kategória egyezés",
  budget: "Költségkeret egyezés",
  experience: "Tapasztalati szint",
  features: "Kért tulajdonságok",
  audience: "Célközönség",
  style: "Stíluspreferencia",
  popularity: "Népszerűség",
  value: "Ár-érték pontszám",
};

/**
 * Quiz rule editor (demo state). Production persists the weights to
 * StoreSetting("quizWeights") which the recommendation engine reads.
 */
export function AdminQuizRules() {
  const [weights, setWeights] = useState<Record<string, number>>({ ...scoreWeights });
  const [saved, setSaved] = useState(false);

  const total = Object.values(weights).reduce((sum, weight) => sum + weight, 0);

  return (
    <div className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
      <p className="text-sm text-noir-500">
        A pontszám 0–100 skálán készül; a súlyok összege ideálisan 100.
        Jelenlegi összeg:{" "}
        <span className={total === 100 ? "font-semibold text-emerald-700" : "font-semibold text-rose-700"}>
          {total}
        </span>
      </p>
      <div className="mt-5 space-y-4">
        {(Object.keys(weightLabels) as (keyof typeof scoreWeights)[]).map((key) => (
          <div key={key}>
            <div className="flex justify-between text-sm">
              <label htmlFor={`weight-${key}`} className="font-medium text-noir-800">
                {weightLabels[key]}
              </label>
              <span className="text-noir-500">{weights[key]}</span>
            </div>
            <input
              id={`weight-${key}`}
              type="range"
              min={0}
              max={40}
              value={weights[key]}
              onChange={(event) =>
                setWeights((current) => ({ ...current, [key]: Number(event.target.value) }))
              }
              className="w-full accent-plum-700"
            />
          </div>
        ))}
      </div>
      <Button
        className="mt-5"
        onClick={() => {
          setSaved(true);
          window.setTimeout(() => setSaved(false), 1500);
        }}
      >
        {saved ? "✓ Mentve (demó)" : "Súlyok mentése"}
      </Button>
    </div>
  );
}
