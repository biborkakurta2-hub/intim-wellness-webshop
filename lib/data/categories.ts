import type { Category } from "@/types/product";

export const categories: Category[] = [
  {
    slug: "vibratorok",
    name: "Vibrátorok",
    tagline: "Halk, elegáns, testbarát",
    intro:
      "Válogatott vibrátorok kezdőknek és tapasztaltaknak – halk motorral, testbarát szilikonból, diszkrét dizájnnal. Nálunk nem kell kompromisszumot kötnöd minőség és stílus között.",
    education: {
      title: "Hogyan válassz vibrátort?",
      body: "Kezdőként érdemes kisebb, halk, egyszerűen kezelhető terméket választani, orvosi szilikonból. A vízálló, újratölthető modellek könnyebben tisztíthatók és hosszabb távon gazdaságosabbak.",
    },
    audienceHint: "women",
    isSensitive: false,
    gradient: "from-plum-700 via-rose-400 to-champagne-200",
    icon: "✨",
  },
  {
    slug: "mupeniszek",
    name: "Műpéniszek",
    tagline: "Valósághű és modern formák",
    intro:
      "Klasszikus és modern dildók prémium, testbarát anyagokból. Letisztult színek, diszkrét csomagolás, őszinte termékleírások.",
    education: {
      title: "Anyag és méret: mire figyelj?",
      body: "A pórusmentes, testbarát anyag (orvosi szilikon, üveg) higiénikusabb és tartósabb. Kezdőknek a kisebb, rugalmasabb modellek kényelmesebbek – a méretet mindig a saját komfortod határozza meg.",
    },
    isSensitive: false,
    gradient: "from-burgundy-800 via-plum-600 to-rose-300",
    icon: "◆",
  },
  {
    slug: "ferfi-jatekszerek",
    name: "Férfiaknak",
    tagline: "Diszkrét, modern férfi wellness",
    intro:
      "Maszturbátorok, gyűrűk és prémium kiegészítők férfiaknak – diszkrét külsővel, egyszerű tisztítással, ítélkezésmentes vásárlási élménnyel.",
    education: {
      title: "Férfi játékszerek kezdőknek",
      body: "Az első választásnál a könnyen tisztítható, testbarát anyag és a diszkrét megjelenés a legfontosabb. Vízbázisú síkosítóval szinte minden termék biztonságosan használható.",
    },
    audienceHint: "men",
    isSensitive: false,
    gradient: "from-noir-900 via-plum-800 to-champagne-300",
    icon: "▲",
  },
  {
    slug: "paros-jatekok",
    name: "Pároknak",
    tagline: "Közös élmények, új szikra",
    intro:
      "Páros vibrátorok, távirányítós játékok és közös élményt adó szettek – mert az intimitás közös nyelv, amit érdemes együtt felfedezni.",
    education: {
      title: "Hogyan hozz be új élményt a kapcsolatba?",
      body: "A közös vásárlás már önmagában játék. Beszéljétek át, mi érdekel mindkettőtöket, és induljatok kezdőbarát, több módon használható termékekkel – a nyílt kommunikáció a legjobb kiegészítő.",
    },
    audienceHint: "couples",
    isSensitive: false,
    gradient: "from-rose-500 via-plum-500 to-champagne-200",
    icon: "❤",
  },
  {
    slug: "sikositok",
    name: "Síkosítók",
    tagline: "A kényelem alapja",
    intro:
      "Vízbázisú, szilikonos és hibrid síkosítók, illatmentes és vegán változatokkal. Minden intim pillanat kényelmesebb a megfelelő síkosítóval.",
    education: {
      title: "Vízbázisú vagy szilikonos?",
      body: "A vízbázisú síkosító minden játékszerrel és óvszerrel biztonságosan használható, könnyen lemosható. A szilikon alapú tartósabb, de szilikon játékokkal nem ajánlott. Ha bizonytalan vagy: válassz vízbázisút.",
    },
    isSensitive: false,
    gradient: "from-champagne-200 via-rose-200 to-plum-300",
    icon: "💧",
  },
  {
    slug: "ovszerek",
    name: "Óvszerek és védelem",
    tagline: "Biztonság, stílusosan",
    intro:
      "Minőségi óvszerek és védekezési kiegészítők – mert a biztonság az igazi magabiztosság alapja.",
    education: {
      title: "A megfelelő méret számít",
      body: "A jól illeszkedő óvszer kényelmesebb és biztonságosabb. Olaj alapú termékekkel (masszázsolaj) latex óvszer nem használható – ilyenkor válassz vízbázisú síkosítót.",
    },
    isSensitive: false,
    gradient: "from-noir-800 via-plum-700 to-rose-300",
    icon: "🛡",
  },
  {
    slug: "fehernemuk",
    name: "Fehérneműk",
    tagline: "Elegáns, merész, magabiztos",
    intro:
      "Válogatott fehérnemű kollekció csipkétől a szaténig – minden testalkatra, minden hangulatra. Editorial minőség, diszkrét szállítás.",
    education: {
      title: "Fehérnemű méretválasztás",
      body: "A mérettáblázat a barátod: mérd le magad puha mérőszalaggal, és a két méret közül válaszd a kényelmesebbet. A jó fehérnemű nem szorít – önbizalmat ad.",
    },
    audienceHint: "women",
    isSensitive: false,
    gradient: "from-rose-300 via-champagne-200 to-plum-400",
    icon: "🎀",
  },
  {
    slug: "harisnyak",
    name: "Harisnyák",
    tagline: "Klasszikus nőiesség",
    intro:
      "Combfixek, harisnyatartós szettek és necc variációk – a klasszikus elegancia modern kivitelben.",
    education: {
      title: "Den és anyag: gyors útmutató",
      body: "Minél alacsonyabb a den szám, annál áttetszőbb a harisnya. A szilikoncsíkos combfix külön harisnyatartó nélkül is stabilan tart.",
    },
    audienceHint: "women",
    isSensitive: false,
    gradient: "from-noir-900 via-burgundy-700 to-rose-300",
    icon: "✦",
  },
  {
    slug: "szerepjatek",
    name: "Szerepjáték",
    tagline: "Játékos átváltozás",
    intro:
      "Ízléses szerepjáték szettek és jelmezek – a fantázia biztonságos, közös felfedezéséhez.",
    education: {
      title: "Szerepjáték alapok",
      body: "A jó szerepjáték alapja a közös megegyezés és a humor. Beszéljétek meg előre a kereteket, és induljatok könnyed, játékos szettekkel.",
    },
    audienceHint: "couples",
    isSensitive: false,
    gradient: "from-plum-800 via-rose-400 to-champagne-200",
    icon: "🎭",
  },
  {
    slug: "bdsm",
    name: "BDSM kezdőknek",
    tagline: "Biztonság, bizalom, beleegyezés",
    intro:
      "Puha kötözők, szemmaszkok és kezdőbarát szettek – a BDSM világa a bizalomról és a kommunikációról szól. Mi a biztonságos, ízléses belépőt adjuk hozzá.",
    education: {
      title: "Az első lépések: biztonság és kommunikáció",
      body: "Minden a beleegyezésen alapul: beszéljetek a határokról, használjatok biztonsági szót, és kezdjetek puha, könnyen oldható kiegészítőkkel. A bizalom fontosabb, mint bármely eszköz.",
    },
    isSensitive: false,
    gradient: "from-noir-950 via-burgundy-800 to-gold-300",
    icon: "🖤",
  },
  {
    slug: "analis-jatekok",
    name: "Anál játékok",
    tagline: "Kezdőbarát, biztonságos formák",
    intro:
      "Biztonsági talpas, kezdőbarát anál termékek testbarát anyagokból, részletes útmutatókkal.",
    education: {
      title: "Anál alapszabályok",
      body: "Csak biztonsági talpas terméket használj, mindig bő síkosítással, fokozatosan haladva. A türelem és a vízbázisú síkosító a két legfontosabb kiegészítő.",
    },
    isSensitive: false,
    gradient: "from-plum-900 via-burgundy-600 to-rose-300",
    icon: "●",
  },
  {
    slug: "masszazsolajok",
    name: "Masszázsolajok",
    tagline: "Lassíts le, hangolódj rá",
    intro:
      "Illatos és illatmentes masszázsolajok és gyertyák az előjáték művészetéhez.",
    education: {
      title: "Masszázs mint előjáték",
      body: "A masszázs a leglassabb és legszebb ráhangolódás. Az olaj alapú termékek latex óvszerrel nem kompatibilisek – tartsd ezt észben az este tervezésénél.",
    },
    audienceHint: "couples",
    isSensitive: false,
    gradient: "from-champagne-300 via-gold-200 to-rose-200",
    icon: "🕯",
  },
  {
    slug: "tisztitok",
    name: "Tisztítók és ápolás",
    tagline: "A higiénia luxus",
    intro:
      "Játékszertisztítók, tárolótasakok és ápolási kiegészítők – mert a prémium élmény a gondoskodással kezdődik.",
    education: {
      title: "Így tisztítsd a játékaidat",
      body: "Használat előtt és után tisztítsd meg a terméket játéktisztítóval vagy enyhén szappanos vízzel, majd hagyd megszáradni és tárold pormentes tasakban. A megfelelő ápolás évekkel hosszabbítja meg az élettartamot.",
    },
    isSensitive: false,
    gradient: "from-champagne-100 via-rose-100 to-plum-200",
    icon: "🧴",
  },
  {
    slug: "ajandekcsomagok",
    name: "Ajándékcsomagok",
    tagline: "Kész válogatások, gondosan összeállítva",
    intro:
      "Kezdőszettek, páros csomagok és prémium ajándékdobozok – gondosan összeválogatva, elegáns, semleges csomagolásban.",
    education: {
      title: "Ajándék, ami nem kínos",
      body: "A jó intim ajándék kezdőbarát, ízléses és diszkrét. A szetteket úgy állítottuk össze, hogy minden szükséges kiegészítő (síkosító, tisztító) benne legyen.",
    },
    isSensitive: false,
    gradient: "from-gold-300 via-champagne-200 to-rose-300",
    icon: "🎁",
  },
  {
    slug: "intim-wellness",
    name: "Intim wellness",
    tagline: "Prémium önismeret és törődés",
    intro:
      "Prémium intim wellness termékek: ápolás, kényeztetés és minőségi idő önmagaddal vagy pároddal.",
    education: {
      title: "Az intim wellness szemlélet",
      body: "Az intimitás a jóllét része, nem tabu. A tudatos, minőségi termékválasztás önmagadról való gondoskodás – ugyanúgy, mint a bőrápolás vagy a jóga.",
    },
    isSensitive: false,
    gradient: "from-plum-500 via-rose-300 to-gold-200",
    icon: "🌸",
  },
  {
    slug: "party-aroma",
    name: "Party és aroma termékek",
    tagline: "Jogszabályi megfelelés függvényében",
    intro:
      "Ez a kategória alapértelmezetten inaktív. Csak akkor kapcsolható be az adminisztrációs felületen, ha az üzemeltető jogi megfelelőségi ellenőrzéssel igazolta, hogy a termékek Magyarországon és az EU-ban jogszerűen forgalmazhatók.",
    education: {
      title: "Megfelelőségi tudnivalók",
      body: "Aroma- és party termékek forgalmazása szigorú jogszabályi feltételekhez kötött. A kategória engedélyezése előtt konzultálj jogi szakértővel.",
    },
    isSensitive: true,
    gradient: "from-noir-800 via-noir-600 to-noir-400",
    icon: "⚠",
  },
];

export const categoryMap = new Map(categories.map((c) => [c.slug, c]));

export function getCategory(slug: string) {
  return categoryMap.get(slug as Category["slug"]);
}
