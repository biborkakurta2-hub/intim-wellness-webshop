import type { Metadata } from "next";
import { shopConfig } from "@/lib/config";
import { TrustBadgeRow } from "@/components/shop/TrustBadge";

export const metadata: Metadata = {
  title: "Kapcsolat és ügyfélszolgálat",
  description: "Diszkrét, ítélkezésmentes ügyfélszolgálat – írj nekünk bizalommal.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="mb-10 text-center">
        <h1 className="font-display text-3xl font-semibold text-plum-950 sm:text-4xl">
          Ügyfélszolgálat
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-noir-500">
          Kérdésed van egy termékről, a szállításról vagy a rendelésedről? Írj
          bátran – diszkréten, ítélkezés nélkül segítünk.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="glass rounded-3xl p-6 text-center shadow-soft">
          <span aria-hidden className="text-2xl">✉️</span>
          <p className="mt-2 text-sm font-semibold text-plum-900">E-mail</p>
          <a
            href={`mailto:${shopConfig.supportEmail}`}
            className="mt-1 block text-sm text-noir-600 underline-offset-2 hover:underline"
          >
            {shopConfig.supportEmail}
          </a>
          <p className="mt-2 text-xs text-noir-400">Válasz 1 munkanapon belül</p>
        </div>
        <div className="glass rounded-3xl p-6 text-center shadow-soft">
          <span aria-hidden className="text-2xl">💬</span>
          <p className="mt-2 text-sm font-semibold text-plum-900">Chat</p>
          <p className="mt-1 text-sm text-noir-600">Hétköznap 9:00–17:00</p>
          <p className="mt-2 text-xs text-noir-400">Diszkrét, névtelen kérdésekhez is</p>
        </div>
        <div className="glass rounded-3xl p-6 text-center shadow-soft">
          <span aria-hidden className="text-2xl">📚</span>
          <p className="mt-2 text-sm font-semibold text-plum-900">Tudástár</p>
          <p className="mt-1 text-sm text-noir-600">Útmutatók és GYIK</p>
          <p className="mt-2 text-xs text-noir-400">A leggyorsabb válaszokért</p>
        </div>
      </div>

      <div className="mt-12">
        <TrustBadgeRow />
      </div>
    </div>
  );
}
