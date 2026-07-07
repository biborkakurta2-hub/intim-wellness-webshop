"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { shopConfig } from "@/lib/config";
import { useLocalStorageString } from "@/lib/use-local-storage";

const STORAGE_KEY = "velvet-age-confirmed";

/**
 * 18+ age gate. Confirmation is stored in localStorage so returning visitors
 * are not asked again. Declining redirects away from the site.
 */
export function AgeGateModal() {
  // undefined = SSR/first paint (avoids hydration flash)
  const stored = useLocalStorageString(STORAGE_KEY);
  const [acceptedNow, setAcceptedNow] = useState(false);
  const confirmed =
    stored === undefined ? null : stored === "true" || acceptedNow;

  const accept = () => {
    window.localStorage.setItem(STORAGE_KEY, "true");
    setAcceptedNow(true);
  };

  const decline = () => {
    window.location.href = "https://www.google.com";
  };

  return (
    <AnimatePresence>
      {confirmed === false && (
        <motion.div
          key="age-gate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-noir-950/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative w-full max-w-md overflow-hidden rounded-4xl bg-champagne-50 p-8 text-center shadow-glow"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 hero-gradient opacity-90" />
            <div className="relative">
              <div className="mx-auto mb-4 mt-2 flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-2xl shadow-soft">
                🌹
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-plum-500">
                {shopConfig.name}
              </p>
              <h2
                id="age-gate-title"
                className="mt-3 font-display text-2xl font-semibold text-plum-950"
              >
                Üdvözlünk!
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-noir-600">
                Ez az oldal felnőtteknek szóló termékeket tartalmaz. A belépéshez
                igazold, hogy elmúltál 18 éves.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Button size="lg" onClick={accept}>
                  Elmúltam 18
                </Button>
                <Button variant="ghost" onClick={decline}>
                  Kilépés
                </Button>
              </div>
              <p className="mt-5 text-[11px] leading-relaxed text-noir-400">
                A belépéssel elfogadod, hogy az oldal 18 éven felülieknek készült
                tartalmat jelenít meg. Válaszod eszközödön tároljuk, így legközelebb
                nem kérdezzük meg újra.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
