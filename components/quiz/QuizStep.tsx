"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import type { QuizStepDef } from "@/lib/recommendation/quiz";

export function QuizStep({
  step,
  selected,
  onSelect,
}: {
  step: QuizStepDef;
  selected: string[];
  onSelect: (value: string) => void;
}) {
  return (
    <motion.div
      key={step.id}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <h2 className="text-center font-display text-2xl text-noir-900 sm:text-[28px]">
        {step.title}
      </h2>
      <p className="mt-2 text-center text-sm text-noir-500">{step.subtitle}</p>
      {step.multiple && (
        <p className="mt-1 text-center text-xs text-noir-400">Több válasz is jelölhető</p>
      )}

      <div role="group" aria-label={step.title} className="mt-8 grid gap-2.5 sm:grid-cols-2">
        {step.options.map((option, index) => {
          const active = selected.includes(option.value);
          return (
            <motion.button
              key={option.value}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04, duration: 0.3 }}
              onClick={() => onSelect(option.value)}
              aria-pressed={active}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors",
                active
                  ? "border-noir-900 bg-noir-900 text-champagne-50"
                  : "border-noir-900/12 bg-champagne-50 text-noir-800 hover:border-noir-400",
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                  step.multiple ? "rounded-md" : "rounded-full",
                  active ? "border-gold-300 bg-gold-300 text-noir-950" : "border-noir-300",
                )}
              >
                {active && <Icon name="check" size={13} strokeWidth={2} />}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium">{option.label}</span>
                {option.description && (
                  <span
                    className={cn(
                      "mt-0.5 block text-xs",
                      active ? "text-champagne-200/75" : "text-noir-500",
                    )}
                  >
                    {option.description}
                  </span>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
