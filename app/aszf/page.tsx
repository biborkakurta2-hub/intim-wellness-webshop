import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Általános Szerződési Feltételek",
  description: "A webáruház általános szerződési feltételei.",
};

/** ÁSZF placeholder – finalise with a legal professional before go-live. */
export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-plum-950">
        Általános Szerződési Feltételek
      </h1>
      <p className="mt-2 text-sm text-noir-400">
        Utolsó frissítés: [dátum] · Jogi felülvizsgálatra váró sablon
      </p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-noir-700">
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            1. Üzemeltető
          </h2>
          <p>[Cégnév, székhely, cégjegyzékszám, adószám, tárhelyszolgáltató adatai.]</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            2. Korhatár
          </h2>
          <p>
            A webáruházban kizárólag 18. életévüket betöltött személyek
            vásárolhatnak. A megrendelés leadásával a vásárló kijelenti, hogy
            elmúlt 18 éves.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            3. Rendelés és fizetés
          </h2>
          <p>
            [A rendelés menete, ajánlati kötöttség, visszaigazolás, fizetési módok
            (bankkártya, utánvét), árak és szállítási díjak.]
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            4. Elállási jog
          </h2>
          <p>
            A fogyasztót 14 napos elállási jog illeti meg. Higiéniai okokból a
            felbontott, védőcsomagolásában megsértett intim termékek nem küldhetők
            vissza (45/2014. (II. 26.) Korm. rendelet 29. § (1) e) pont szerinti
            kivétel).
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            5. Szavatosság és jótállás
          </h2>
          <p>[Kellékszavatosság, termékszavatosság és jótállás feltételei.]</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            6. Panaszkezelés
          </h2>
          <p>
            [Panaszkezelés módja, békéltető testület elérhetősége, online
            vitarendezési platform.]
          </p>
        </section>
      </div>
    </div>
  );
}
