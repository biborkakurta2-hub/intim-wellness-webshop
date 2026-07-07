import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { shopConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sikeres rendelés",
  robots: { index: false },
};

export default function OrderSuccessPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
      <div className="glass rounded-4xl p-10 shadow-glow">
        <span aria-hidden className="text-5xl">🎉</span>
        <h1 className="mt-4 font-display text-3xl font-semibold text-plum-950">
          Köszönjük a rendelésed!
        </h1>
        <p className="mt-3 leading-relaxed text-noir-600">
          A visszaigazolást elküldtük e-mailben. Csomagodat diszkrét, jelöletlen
          dobozban adjuk fel – a feladó „{shopConfig.shipping.senderName}” lesz,
          a tartalomra semmi nem utal.
        </p>
        <div className="mt-5 space-y-2 rounded-2xl bg-plum-50 p-4 text-left text-sm text-plum-900">
          <p>📦 Feladás: 1 munkanapon belül</p>
          <p>🚚 Kézbesítés: 1–3 munkanap</p>
          <p>🔒 A számlakivonaton semleges megnevezés szerepel</p>
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonClasses("primary")}>
            Vissza a főoldalra
          </Link>
          <Link href="/utmutato" className={buttonClasses("outline")}>
            Útmutatók böngészése
          </Link>
        </div>
      </div>
    </div>
  );
}
