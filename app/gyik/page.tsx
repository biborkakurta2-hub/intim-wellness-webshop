import type { Metadata } from "next";
import Link from "next/link";
import { faqGroups } from "@/lib/data/faq";
import { FAQAccordion } from "@/components/ui/accordion";
import { TrustBadgeRow } from "@/components/shop/TrustBadge";
import { buttonClasses } from "@/components/ui/button";
import { shopConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Gyakori kérdések – diszkrét szállítás, visszaküldés, tisztítás",
  description:
    "Minden, amit a diszkrét csomagolásról, visszaküldésről, anyagokról és a kezdőbarát vásárlásról tudni érdemes.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="mb-10 text-center">
        <h1 className="font-display text-3xl font-semibold text-plum-950 sm:text-4xl">
          Gyakori kérdések
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-noir-500">
          Diszkréció, biztonság, praktikum – összegyűjtöttük, amit a leggyakrabban
          kérdeztek tőlünk.
        </p>
      </header>

      <TrustBadgeRow className="mb-12" />

      <div className="space-y-10">
        {faqGroups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <h2 className="mb-4 font-display text-xl font-semibold text-plum-950">
              {group.title}
            </h2>
            <FAQAccordion items={group.items} />
          </section>
        ))}
      </div>

      <div className="mt-14 rounded-4xl bg-plum-50 p-8 text-center">
        <h2 className="font-display text-xl font-semibold text-plum-950">
          Nem találtad a választ?
        </h2>
        <p className="mt-2 text-sm text-noir-600">
          Ügyfélszolgálatunk diszkréten, ítélkezésmentesen segít – írj nekünk a{" "}
          <a href={`mailto:${shopConfig.supportEmail}`} className="font-medium underline">
            {shopConfig.supportEmail}
          </a>{" "}
          címen.
        </p>
        <Link href="/kapcsolat" className={buttonClasses("primary", "md", "mt-5")}>
          Kapcsolatfelvétel
        </Link>
      </div>
    </div>
  );
}
