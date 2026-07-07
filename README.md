# Velvet – Prémium intim wellness webáruház (HU)

Modern, diszkrét, magyar nyelvű felnőtt webshop demó: elegáns dizájn,
kezdőbarát ajánló kvíz egyezési pontszámmal, csomagépítő sávos kedvezményekkel,
teljes kosár/pénztár folyamat és admin felület-struktúra.

**Fontos:** minden márka és termék fiktív fejlesztési helyőrző. Éles indulás
előtt jogi felülvizsgálat szükséges (ÁSZF, adatkezelés, termékmegfelelőség).

## Futtatás

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # produkciós build
```

## Deploy (Vercel)

A demó **adatbázis és környezeti változók nélkül** fut és deployolható: a
katalógus a `lib/data` típusos seed adataiból jön, a `prisma/` mappa pedig ki
van zárva a Next.js buildből (`tsconfig.json` → `exclude`). Nincs szükség
`DATABASE_URL`, Supabase vagy Stripe kulcsra a demóhoz.

Éles adatbázis bekötésekor (PostgreSQL/Supabase):

```bash
# Vercelen is ezt az egy változót kell majd felvenni:
export DATABASE_URL=postgresql://...

npx prisma generate    # legenerálja a klienst (@prisma/client)
npx prisma migrate dev
npx prisma db seed     # a lib/data tartalmát tölti be
```

Később, fizetésekhez: `STRIPE_SECRET_KEY` / `STRIPE_PUBLISHABLE_KEY` (vagy a
Barion/SimplePay megfelelői) – a demó pénztár ezek nélkül, placeholderrel fut.

## Fő funkciók

- **18+ korhatár-kapu** – localStorage-ban tárolt megerősítés
- **Főoldal** – hero, bizalmi jelvények, kategóriák, bestsellerek, kezdőszettek,
  páros és prémium szekció, tudástár, hírlevél
- **Terméklista** – szűrés (kategória, célközönség, ár, tulajdonságok, márka,
  síkosító típus…) és rendezés (bestseller, ár, újdonság, ár-érték, diszkréció…)
- **Termékoldal** – galéria, specifikáció, doboztartalom, tisztítás/biztonság,
  „jól passzol hozzá” és hasonló termékek
- **Ajánló kvíz** (`/kviz`) – 6 lépés, animált, 0–100 egyezési pontszám,
  indoklás, kezdőszett + kiegészítők, csere („Másikat mutass”), teljes csomag
  −15% kedvezmény
- **Csomagépítő** (`/csomagepito`) – 6 sablon, sávos kedvezmény (2 db −5%,
  3 db −8%, 4+ db −12%)
- **Kosár + pénztár** – Zustand store (persist), kupon, ingyenes szállítási
  küszöb, szállítási módok (házhozszállítás/automata/átvételi pont), demó
  fizetés (Stripe placeholder, Barion/SimplePay-re előkészítve)
- **Admin struktúra** (`/admin`) – termékek, kategóriák (érzékeny kategória
  jogi megerősítéssel kapcsolható), kedvezmények, kvíz-súlyok, rendelések,
  hírlevél leadek, bannerek
- **Tudástár** – 10 ízléses, beleegyezés-fókuszú útmutató
- **GYIK, adatvédelem (GDPR), ÁSZF** – jogi placeholder struktúra
- **Ajándék landing oldalak** – `/ajandek/valentin-nap`, `/ajandek/karacsony`,
  `/ajandek/szulinap`

## Architektúra

```
app/                  # Next.js App Router oldalak (magyar URL-ek)
components/
  layout/             # Header, Footer, AgeGate, CookieBanner, kereső
  shop/               # ProductCard, szűrők, kosár, pénztár, hero
  quiz/               # Kvíz lépések, MatchScore, eredmény
  bundle/             # Csomagépítő + összegzés
  admin/              # Admin felület komponensei
  ui/                 # Gomb, badge, input, accordion primitívek
lib/
  data/               # Seed: 85 termék, kategóriák, márkák, blog, GYIK
  recommendation/     # Pontozó motor (súlyozott 0–100) + kvíz definíciók
  discounts/          # Sávos csomagkedvezmény + kuponok
  cart/               # Zustand kosár store + összegszámítás
  config.ts           # Bolt-beállítások (admin-konfigurálható értékek)
types/                # Product, Quiz típusok
prisma/               # PostgreSQL séma + seed script
```

## Megfelelőség

- Az érzékeny (aroma/party) kategória **alapból inaktív**; csak az admin
  felületen, kifejezett jogi megfelelőségi megerősítés után kapcsolható be.
- Nincsenek egészségügyi/gyógyhatás-állítások; a szövegezés beleegyezés- és
  biztonságfókuszú.
- Diszkrét csomagolás alapértelmezett, semleges feladóval és banki
  megnevezéssel.
