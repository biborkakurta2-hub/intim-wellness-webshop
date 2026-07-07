"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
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
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <h2 className="text-center font-display text-2xl font-semibold text-plum-950 sm:text-3xl">
        {step.title}
      </h2>
      <p className="mt-2 text-center text-sm text-noir-500">{step.subtitle}</p>
      {step.multiple && (
        <p className="mt-1 text-center text-xs font-medium text-plum-600">
          Több válasz is jelölhető
        </p>
      )}

      <div
        role="group"
        aria-label={step.title}
        className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {step.options.map((option, index) => {
          const active = selected.includes(option.value);
          return (
            <motion.button
              key={option.value}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(option.value)}
              aria-pressed={active}
              className={cn(
                "flex items-start gap-3 rounded-3xl p-4 text-left shadow-soft ring-2 transition-all",
                active
                  ? "bg-plum-800 text-champagne-50 ring-plum-800"
                  : "glass text-noir-800 ring-transparent hover:ring-plum-300",
              )}
            >
              <span aria-hidden className="mt-0.5 text-xl">
                {option.icon}
              </span>
              <span>
                <span className="block text-sm font-semibold">{option.label}</span>
                {option.description && (
                  <span
                    className={cn(
                      "mt-0.5 block text-xs",
                      active ? "text-champagne-200/80" : "text-noir-500",
                    )}
                  >
                    {option.description}
                  </span>
                )}
              </span>
              {active && (
                <motion.span
                  layoutId={step.multiple ? undefined : `check-${step.id}`}
                  className="ml-auto text-lg"
                  aria-hidden
                >
                  ✓
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
