"use client";

import { AdminQuizRules } from "@/components/admin/AdminQuizRules";
import { useLocalStorageArray } from "@/lib/use-local-storage";

interface StoredQuizResult {
  answers: Record<string, unknown>;
  createdAt: string;
}

export default function AdminQuizRulesPage() {
  // Demo: quiz submissions are stored locally; production reads QuizResult rows.
  const results = useLocalStorageArray<StoredQuizResult>("velvet-quiz-results");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-1 font-display text-xl font-semibold text-plum-950">
          Kvíz ajánlási szabályok
        </h1>
        <p className="mb-5 text-sm text-noir-500">
          Az ajánlómotor súlyainak hangolása – a módosítás azonnal hat minden új
          kitöltésre.
        </p>
        <AdminQuizRules />
      </div>

      <section className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
        <h2 className="font-display text-lg font-semibold text-plum-950">
          Legutóbbi kitöltések (ezen az eszközön)
        </h2>
        {results.length === 0 ? (
          <p className="mt-3 text-sm text-noir-500">
            Még nincs kitöltés. Éles környezetben itt a QuizResult tábla
            aggregációi jelennek meg (kitöltések, kosárba tett ajánlások,
            konverzió).
          </p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {results
              .slice(-8)
              .reverse()
              .map((result, index) => (
                <li key={index} className="rounded-2xl bg-plum-50 px-4 py-2.5">
                  <span className="text-xs text-noir-400">
                    {new Date(result.createdAt).toLocaleString("hu-HU")}
                  </span>
                  <p className="mt-0.5 break-all font-mono text-xs text-noir-700">
                    {JSON.stringify(result.answers)}
                  </p>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}
