export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export const faqGroups: FaqGroup[] = [
  {
    id: "diszkret-szallitas",
    title: "Diszkrét szállítás",
    items: [
      {
        question: "Tényleg diszkrét a csomagolás?",
        answer:
          "Igen, kivétel nélkül minden rendelést semleges, jelöletlen barna dobozban küldünk. A dobozon semmi nem utal a tartalomra vagy az üzletünk profiljára.",
      },
      {
        question: "Mi szerepel feladóként a csomagon?",
        answer:
          "A feladó egy semleges cégnév (logisztikai partnerünk neve), amely nem utal intim termékekre. A futár és a csomagpont munkatársa sem tudja, mit tartalmaz a csomag.",
      },
      {
        question: "Mi jelenik meg a bankszámlakivonaton?",
        answer:
          "A terhelésen szintén semleges megnevezés szerepel, webshopunk neve nem utal a termékkörre.",
      },
      {
        question: "Kérhetek csomagautomatás átvételt?",
        answer:
          "Természetesen – a csomagautomata a legdiszkrétebb átvételi mód: senkivel nem kell találkoznod, és a csomagot bármikor átveheted.",
      },
    ],
  },
  {
    id: "visszakuldes",
    title: "Visszaküldés és garancia",
    items: [
      {
        question: "Visszaküldhetem a terméket?",
        answer:
          "Higiéniai okokból a felbontott intim termékek nem küldhetők vissza – ez jogszabályi előírás is. Bontatlan, sértetlen csomagolású termékeket 14 napon belül indoklás nélkül visszaküldhetsz.",
      },
      {
        question: "Mi történik, ha hibás a termék?",
        answer:
          "A hibás termékekre a jogszabály szerinti kellékszavatosság vonatkozik. Vedd fel velünk a kapcsolatot, és diszkréten, gyorsan intézzük a cserét vagy a visszatérítést.",
      },
      {
        question: "Hogyan indíthatok visszaküldést?",
        answer:
          "Írj e-mailt ügyfélszolgálatunknak a rendelési azonosítóddal. A visszaküldés menetéről lépésenkénti, diszkrét útmutatót küldünk.",
      },
    ],
  },
  {
    id: "anyagok-tisztitas",
    title: "Anyagok és tisztítás",
    items: [
      {
        question: "Mit jelent a testbarát anyag?",
        answer:
          "A testbarát (body-safe) anyag pórusmentes, ftalátmentes és biztonságosan érintkezhet a bőrrel. Ilyen az orvosi szilikon, a boroszilikát üveg és az ABS műanyag. Minden terméknél feltüntetjük az anyagát.",
      },
      {
        question: "Hogyan tisztítsam a termékeket?",
        answer:
          "Használat előtt és után langyos vízzel és játéktisztítóval vagy kímélő, illatmentes szappannal. Hagyd teljesen megszáradni, majd tárold pormentes tasakban. Részletes útmutatót találsz minden termék adatlapján.",
      },
      {
        question: "Milyen síkosítót használhatok szilikon játékhoz?",
        answer:
          "Szilikon játékszerekhez mindig vízbázisú síkosítót válassz – a szilikon alapú síkosító károsíthatja a játék felületét.",
      },
    ],
  },
  {
    id: "kezdoknek",
    title: "Kezdőknek",
    items: [
      {
        question: "Teljesen kezdő vagyok. Hol kezdjem?",
        answer:
          "Töltsd ki a termékajánló kvízünket – hat kérdés alapján személyre szabott, kezdőbarát ajánlást kapsz. Vagy nézd meg a „Kezdőbarát” címkével jelölt termékeinket és az Első Lépések kezdőszettünket.",
      },
      {
        question: "Honnan tudom, melyik méret jó nekem?",
        answer:
          "Kezdőknek a kisebb méretű, rugalmasabb termékeket ajánljuk. Minden adatlapon pontos méreteket adunk meg, és a „Kinek ajánljuk” mezőben jelöljük a tapasztalati szintet.",
      },
      {
        question: "Kínos a vásárlás?",
        answer:
          "Nálunk nem. Nem kell senkivel beszélned, a csomag diszkrét, a számlakivonat semleges. Az intim vásárlás ugyanolyan természetes, mint bármilyen más wellness termék megvétele.",
      },
    ],
  },
  {
    id: "rendeles-fizetes",
    title: "Rendelés és fizetés",
    items: [
      {
        question: "Milyen fizetési módok érhetők el?",
        answer:
          "Bankkártyás online fizetés (a demóban Stripe; hamarosan Barion és SimplePay), illetve utánvét. Minden fizetés titkosított csatornán történik.",
      },
      {
        question: "Mennyi a szállítási idő?",
        answer: "A raktáron lévő termékeket 1–3 munkanapon belül kézbesítjük.",
      },
      {
        question: "Mikor ingyenes a szállítás?",
        answer: "19 900 Ft feletti rendelés esetén a szállítás ingyenes.",
      },
      {
        question: "Kell regisztrálnom a vásárláshoz?",
        answer: "Nem, vendégként is vásárolhatsz. A rendelés állapotáról e-mailben értesítünk.",
      },
    ],
  },
];
