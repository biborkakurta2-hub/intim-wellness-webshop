"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLocalStorageString } from "@/lib/use-local-storage";

const STORAGE_KEY = "velvet-cookie-consent";

type Consent = "all" | "necessary";

/**
 * GDPR cookie banner skeleton. The stored choice ("all" | "necessary") is the
 * hook where analytics/marketing scripts get conditionally loaded later.
 */
export function CookieBanner() {
  const stored = useLocalStorageString(STORAGE_KEY);
  const [chosenNow, setChosenNow] = useState(false);
  const visible = stored === null && !chosenNow;

  const choose = (consent: Consent) => {
    window.localStorage.setItem(STORAGE_KEY, consent);
    setChosenNow(true);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-x-4 bottom-4 z-90 mx-auto max-w-2xl"
          role="region"
          aria-label="Süti beállítások"
        >
          <div className="rounded-2xl border border-noir-900/8 bg-champagne-50 p-5 shadow-glow">
            <p className="text-sm font-semibold text-noir-900">Sütiket használunk</p>
            <p className="mt-1 text-xs leading-relaxed text-noir-600">
              A működéshez szükséges sütik mellett – hozzájárulásod esetén – anonim
              statisztikai sütiket is használunk, hogy jobbá tegyük az oldalt.
              Böngészési adataidat bizalmasan kezeljük. Részletek az{" "}
              <Link href="/adatvedelem" className="underline hover:text-plum-700">
                adatkezelési tájékoztatóban
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => choose("all")}>
                Elfogadom mindet
              </Button>
              <Button size="sm" variant="outline" onClick={() => choose("necessary")}>
                Csak a szükségeseket
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
