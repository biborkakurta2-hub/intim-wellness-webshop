import type { Metadata } from "next";
import { shopConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Adatkezelési tájékoztató",
  description: "GDPR-megfelelő adatkezelési és cookie tájékoztató.",
};

/**
 * GDPR placeholder. Before go-live this page must be reviewed and finalised
 * by a legal professional; the structure below covers the mandatory sections.
 */
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-plum-950">
        Adatkezelési tájékoztató
      </h1>
      <p className="mt-2 text-sm text-noir-400">
        Utolsó frissítés: [dátum] · Jogi felülvizsgálatra váró sablon
      </p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-noir-700">
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            1. Az adatkezelő
          </h2>
          <p>
            [Cégnév], székhely: [cím], cégjegyzékszám: [szám], adószám: [szám].
            Kapcsolat: {shopConfig.supportEmail}. A webáruház üzemeltetése során az
            EU 2016/679 rendelet (GDPR) és a hazai adatvédelmi jogszabályok szerint
            járunk el.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            2. Milyen adatokat kezelünk és miért?
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Rendelés teljesítése: név, szállítási/számlázási cím, e-mail, telefonszám – jogalap: szerződés teljesítése.</li>
            <li>Hírlevél: e-mail cím – jogalap: önkéntes hozzájárulás, bármikor visszavonható.</li>
            <li>Ajánló kvíz: a válaszok anonim módon, profilalkotás nélkül kerülnek feldolgozásra az ajánlás elkészítéséhez.</li>
            <li>Statisztika: hozzájárulás esetén anonim használati adatok.</li>
          </ul>
          <p className="mt-2">
            <strong>Diszkréció:</strong> vásárlási előzményeidet bizalmasan kezeljük;
            a csomagoláson és a banki terhelésen semleges megnevezés szerepel.
          </p>
        </section>

        <section id="cookie" className="scroll-mt-24">
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            3. Sütik (cookie-k)
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong>Szükséges sütik:</strong> kosár, korhatár-megerősítés, süti-beállítás tárolása. Ezek a működéshez elengedhetetlenek.</li>
            <li><strong>Statisztikai sütik:</strong> csak hozzájárulás esetén, anonim formában.</li>
            <li><strong>Marketing sütik:</strong> csak kifejezett hozzájárulás esetén.</li>
          </ul>
          <p className="mt-2">
            Beállításaidat a láblécből bármikor módosíthatod; a hozzájárulás
            visszavonása nem érinti a korábbi adatkezelés jogszerűségét.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            4. Adatmegőrzés és címzettek
          </h2>
          <p>
            A számviteli bizonylatokat a jogszabályi ideig őrizzük; a hírlevél
            adatait a leiratkozásig. Adatfeldolgozóink: tárhelyszolgáltató,
            futárszolgálatok, fizetési szolgáltató – kizárólag a teljesítéshez
            szükséges körben.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            5. Jogaid
          </h2>
          <p>
            Kérhetsz hozzáférést, helyesbítést, törlést, korlátozást,
            adathordozhatóságot, és tiltakozhatsz az adatkezelés ellen. Panasszal a
            NAIH-hoz (naih.hu) fordulhatsz.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-plum-900">
            6. 18+ tartalom
          </h2>
          <p>
            A webáruház kizárólag 18 éven felülieknek szól. A korhatár-megerősítést
            az eszközödön tároljuk; életkorra vonatkozó személyes adatot nem
            gyűjtünk.
          </p>
        </section>
      </div>
    </div>
  );
}
