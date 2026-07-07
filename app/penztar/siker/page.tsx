import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";
import { shopConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sikeres rendelés",
  robots: { index: false },
};

export default function OrderSuccessPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
      <div className="rounded-2xl border border-noir-900/8 bg-champagne-50 p-10 shadow-soft">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/40 text-gold-600">
          <Icon name="check" size={26} strokeWidth={1.75} />
        </span>
        <h1 className="mt-5 font-display text-3xl text-noir-900">
          Köszönjük a rendelésed
        </h1>
        <p className="mt-3 leading-relaxed text-noir-600">
          A visszaigazolást elküldtük e-mailben. Csomagodat diszkrét, jelöletlen
          dobozban adjuk fel – a feladó „{shopConfig.shipping.senderName}” lesz,
          a tartalomra semmi nem utal.
        </p>
        <ul className="mt-5 space-y-2.5 rounded-xl border border-noir-900/8 bg-champagne-100/50 p-4 text-left text-sm text-noir-700">
          <li className="flex items-center gap-2.5">
            <Icon name="package" size={16} className="text-plum-600" /> Feladás: 1 munkanapon belül
          </li>
          <li className="flex items-center gap-2.5">
            <Icon name="truck" size={16} className="text-plum-600" /> Kézbesítés: 1–3 munkanap
          </li>
          <li className="flex items-center gap-2.5">
            <Icon name="lock" size={16} className="text-plum-600" /> A számlakivonaton semleges megnevezés szerepel
          </li>
        </ul>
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
