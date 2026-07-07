"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";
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
          className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-noir-950/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-champagne-50/10 bg-noir-950 p-9 text-center shadow-glow grain"
          >
            <div className="relative">
              <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/30 text-gold-300">
                <Icon name="shield" size={24} />
              </span>
              <p className="eyebrow text-champagne-300">{shopConfig.name}</p>
              <h2
                id="age-gate-title"
                className="mt-4 font-display text-2xl text-champagne-50"
              >
                Kizárólag 18 éven felülieknek
              </h2>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-champagne-100/70">
                Ez az oldal felnőtteknek szóló termékeket tartalmaz. A belépéshez
                kérjük, igazold, hogy elmúltál 18 éves.
              </p>
              <div className="mt-7 flex flex-col gap-3">
                <Button size="lg" variant="gold" onClick={accept}>
                  Elmúltam 18 – belépek
                </Button>
                <Button
                  variant="ghost"
                  onClick={decline}
                  className="text-champagne-100/70 hover:bg-champagne-50/8 hover:text-champagne-50"
                >
                  Kilépés
                </Button>
              </div>
              <p className="mt-6 text-[11px] leading-relaxed text-champagne-100/45">
                A belépéssel elfogadod, hogy az oldal 18 éven felülieknek készült
                tartalmat jelenít meg. Válaszod az eszközödön tároljuk, így
                legközelebb nem kérdezzük meg újra.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
