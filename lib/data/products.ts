import type { Product } from "@/types/product";

/**
 * Seed catalogue for development. Every brand and product is FICTIONAL, and
 * all copy is original placeholder text – do not ship to production without
 * replacing it with real, licensed product data (manual entry or CSV import,
 * see prisma/seed.ts).
 */

type ProductInput = Partial<Product> &
  Pick<Product, "brand" | "name" | "slug" | "shortDescription" | "price" | "category">;

const DEFAULT_CLEANING =
  "Használat előtt és után tisztítsd meg langyos vízzel és játéktisztítóval, majd hagyd teljesen megszáradni.";
const DEFAULT_SAFETY =
  "Kizárólag rendeltetésszerűen, testbarát síkosítóval használd. Bőrirritáció esetén függeszd fel a használatot.";

let seq = 0;

function p(input: ProductInput): Product {
  seq += 1;
  return {
    id: `prod_${String(seq).padStart(3, "0")}`,
    description:
      input.description ??
      `${input.shortDescription} Diszkrét, semleges csomagolásban szállítjuk, feltűnésmentes feladóval.`,
    compareAtPrice: undefined,
    audience: "unisex",
    experienceLevel: "beginner",
    material: "Orvosi szilikon",
    bodySafe: true,
    waterproof: false,
    rechargeable: false,
    quiet: false,
    appControlled: false,
    beginnerFriendly: false,
    premium: false,
    luxury: false,
    discreet: true,
    lubricantCompatible: ["water-based"],
    size: "Egy méret",
    color: "Púder rózsaszín",
    powerType: "none",
    includedItems: ["Termék", "Használati útmutató", "Diszkrét tárolódoboz"],
    cleaningInstructions: DEFAULT_CLEANING,
    safetyNotes: DEFAULT_SAFETY,
    imageUrls: [],
    stock: 24,
    rating: 4.5,
    reviewCount: 38,
    popularityScore: 55,
    valueScore: 60,
    isBestseller: false,
    isNew: false,
    isRecommended: false,
    isSensitiveCategory: false,
    isEnabled: true,
    pairsWellWith: [],
    ...input,
  };
}

export const products: Product[] = [
  // ─────────────────────────── VIBRÁTOROK (10) ───────────────────────────
  p({
    brand: "Aurelle", name: "Aurelle Petit Halk Minivibrátor", slug: "aurelle-petit-minivibrator",
    shortDescription: "Kompakt, suttogóhalk minivibrátor kezdőknek – elfér a kistáskában is.",
    price: 12990, category: "vibratorok", audience: "women",
    waterproof: true, rechargeable: true, quiet: true, beginnerFriendly: true,
    size: "9 cm", color: "Púder rózsaszín", powerType: "rechargeable",
    includedItems: ["Vibrátor", "USB-C töltőkábel", "Szatén tárolótasak", "Útmutató"],
    rating: 4.8, reviewCount: 214, popularityScore: 92, valueScore: 88,
    isBestseller: true, isRecommended: true,
    pairsWellWith: ["terra-aqua-sikosito-100", "lumea-toycare-spray"],
  }),
  p({
    brand: "Aurelle", name: "Aurelle Wave Prémium Masszírozó", slug: "aurelle-wave-masszirozo",
    shortDescription: "Ikonikus formájú prémium masszírozó vibrátor 10 fokozattal, teljesen vízálló.",
    price: 34990, category: "vibratorok", audience: "women", experienceLevel: "intermediate",
    waterproof: true, rechargeable: true, quiet: true, premium: true,
    size: "18 cm", color: "Bordó", powerType: "rechargeable",
    rating: 4.9, reviewCount: 167, popularityScore: 88, valueScore: 75,
    isBestseller: true,
    pairsWellWith: ["terra-aqua-sikosito-100", "lumea-uv-sterilizalo"],
  }),
  p({
    brand: "PureForm", name: "PureForm Classic Vibrátor", slug: "pureform-classic-vibrator",
    shortDescription: "Letisztult, klasszikus formájú vibrátor korrekt áron – megbízható első választás.",
    price: 7990, category: "vibratorok", audience: "unisex",
    beginnerFriendly: true, size: "16 cm", color: "Krém", powerType: "battery",
    rating: 4.3, reviewCount: 96, popularityScore: 70, valueScore: 90,
    pairsWellWith: ["terra-aqua-sikosito-100"],
  }),
  p({
    brand: "Aurelle", name: "Aurelle Duo Pont Vibrátor", slug: "aurelle-duo-pont-vibrator",
    shortDescription: "Két motoros, dupla stimulációs vibrátor haladóknak, appból is vezérelhető.",
    price: 45990, category: "vibratorok", audience: "women", experienceLevel: "advanced",
    waterproof: true, rechargeable: true, appControlled: true, premium: true,
    size: "20 cm", color: "Mélyszilva", powerType: "rechargeable",
    rating: 4.7, reviewCount: 88, popularityScore: 76, valueScore: 68,
    pairsWellWith: ["terra-aqua-sikosito-150", "lumea-toycare-spray"],
  }),
  p({
    brand: "Lumea", name: "Lumea Blossom Léghullámos Stimuláló", slug: "lumea-blossom-leghullamos",
    shortDescription: "Érintésmentes léghullám-technológia, 11 intenzitás, prémium matt szilikon.",
    price: 38990, compareAtPrice: 44990, category: "vibratorok", audience: "women",
    waterproof: true, rechargeable: true, quiet: true, premium: true,
    size: "10 cm", color: "Pezsgő", powerType: "rechargeable",
    rating: 4.9, reviewCount: 243, popularityScore: 95, valueScore: 80,
    isBestseller: true, isRecommended: true,
    pairsWellWith: ["terra-aqua-sikosito-100", "lumea-tarolotasak"],
  }),
  p({
    brand: "PureForm", name: "PureForm Bullet Diszkrét Rúzsvibrátor", slug: "pureform-bullet-ruzsvibrator",
    shortDescription: "Rúzsnak álcázott, teljesen diszkrét mini vibrátor utazáshoz.",
    price: 5990, category: "vibratorok", audience: "women",
    beginnerFriendly: true, quiet: true, size: "8 cm", color: "Fekete-arany", powerType: "battery",
    rating: 4.2, reviewCount: 54, popularityScore: 62, valueScore: 85, isNew: true,
  }),
  p({
    brand: "Aurelle", name: "Aurelle Flex G-pont Vibrátor", slug: "aurelle-flex-gpont",
    shortDescription: "Hajlékony, célzott G-pont vibrátor selymes tapintású szilikonból.",
    price: 21990, category: "vibratorok", audience: "women", experienceLevel: "intermediate",
    waterproof: true, rechargeable: true, quiet: true,
    size: "17 cm", color: "Dusty rose", powerType: "rechargeable",
    rating: 4.6, reviewCount: 121, popularityScore: 79, valueScore: 82,
    pairsWellWith: ["terra-aqua-sikosito-100"],
  }),
  p({
    brand: "Duo & Co.", name: "Duo & Co. Petal Csiklóizgató", slug: "duo-petal-csikloizgato",
    shortDescription: "Virágszirom formájú, pihekönnyű külső stimuláló – tökéletes első vibrátor.",
    price: 10990, category: "vibratorok", audience: "women",
    beginnerFriendly: true, waterproof: true, rechargeable: true, quiet: true,
    size: "7 cm", color: "Soft pink", powerType: "rechargeable",
    rating: 4.5, reviewCount: 77, popularityScore: 71, valueScore: 84, isNew: true,
  }),
  p({
    brand: "Casa Plaisir", name: "Casa Plaisir Or Rose Luxusvibrátor", slug: "casa-or-rose-luxusvibrator",
    shortDescription: "24 karátos rozéarany díszítésű, kézzel polírozott luxusvibrátor díszdobozban.",
    price: 89990, category: "vibratorok", audience: "women", experienceLevel: "advanced",
    waterproof: true, rechargeable: true, quiet: true, premium: true, luxury: true,
    size: "19 cm", color: "Rozéarany", powerType: "rechargeable",
    includedItems: ["Vibrátor", "Luxus díszdoboz", "Bőr tárolótok", "Töltőállomás", "Selyemtasak"],
    rating: 5.0, reviewCount: 31, popularityScore: 60, valueScore: 55,
  }),
  p({
    brand: "Aurelle", name: "Aurelle Ondo Rezgő Tojás Távirányítóval", slug: "aurelle-ondo-rezgo-tojas",
    shortDescription: "Viselhető rezgő tojás távirányítóval – izgalmas játék egyedül vagy párban.",
    price: 16990, category: "vibratorok", audience: "couples",
    waterproof: true, rechargeable: true, quiet: true, beginnerFriendly: true,
    size: "8 cm", color: "Burgundi", powerType: "rechargeable",
    rating: 4.4, reviewCount: 102, popularityScore: 74, valueScore: 78,
    pairsWellWith: ["terra-aqua-sikosito-100", "duo-connect-paros-vibrator"],
  }),

  // ─────────────────────────── MŰPÉNISZEK (11) ───────────────────────────
  p({
    brand: "PureForm", name: "PureForm Natura Dildó 16 cm", slug: "pureform-natura-dildo-16",
    shortDescription: "Valósághű, rugalmas dildó erős tapadókoronggal, kezdőbarát mérettel.",
    price: 8990, category: "mupeniszek",
    beginnerFriendly: true, waterproof: true, size: "16 × 3,8 cm", color: "Natúr",
    rating: 4.4, reviewCount: 143, popularityScore: 80, valueScore: 92, isBestseller: true,
    pairsWellWith: ["terra-aqua-sikosito-150", "lumea-toycare-spray"],
  }),
  p({
    brand: "Aurelle", name: "Aurelle Sculpt Szilikon Dildó", slug: "aurelle-sculpt-dildo",
    shortDescription: "Szoborszerű, modern ívű prémium szilikon dildó – dizájndarab a hálószobában.",
    price: 24990, category: "mupeniszek", experienceLevel: "intermediate",
    waterproof: true, premium: true, size: "18 × 4 cm", color: "Mélyszilva",
    rating: 4.8, reviewCount: 67, popularityScore: 72, valueScore: 74,
  }),
  p({
    brand: "PureForm", name: "PureForm Mini Dildó 12 cm", slug: "pureform-mini-dildo-12",
    shortDescription: "Kifejezetten kezdőknek tervezett, kisméretű, selymes dildó.",
    price: 5490, category: "mupeniszek",
    beginnerFriendly: true, waterproof: true, size: "12 × 3 cm", color: "Púder",
    rating: 4.3, reviewCount: 89, popularityScore: 66, valueScore: 94,
    pairsWellWith: ["terra-aqua-sikosito-100"],
  }),
  p({
    brand: "Aurelle", name: "Aurelle Verre Üveg Dildó", slug: "aurelle-verre-uveg-dildo",
    shortDescription: "Kézzel készített, hipoallergén boroszilikát üveg dildó – hideg-meleg játékhoz is.",
    price: 18990, category: "mupeniszek", experienceLevel: "intermediate",
    material: "Boroszilikát üveg", waterproof: true, premium: true,
    lubricantCompatible: ["water-based", "silicone-based", "hybrid"],
    size: "17 × 3,5 cm", color: "Áttetsző rozé",
    rating: 4.7, reviewCount: 52, popularityScore: 64, valueScore: 76,
  }),
  p({
    brand: "PureForm", name: "PureForm Realistic Dual Density 19 cm", slug: "pureform-realistic-dual-19",
    shortDescription: "Kétrétegű, élethű tapintású dildó rugalmas maggal és puha felszínnel.",
    price: 15990, category: "mupeniszek", experienceLevel: "intermediate",
    waterproof: true, size: "19 × 4,2 cm", color: "Karamell",
    rating: 4.6, reviewCount: 118, popularityScore: 77, valueScore: 84,
  }),
  p({
    brand: "Noir Atelier", name: "Noir Atelier Onyx Dildó", slug: "noir-onyx-dildo",
    shortDescription: "Matt fekete, geometrikus dizájndildó a Noir Atelier szignatúra kollekciójából.",
    price: 27990, category: "mupeniszek", experienceLevel: "advanced",
    waterproof: true, premium: true, size: "20 × 4,3 cm", color: "Matt fekete",
    rating: 4.8, reviewCount: 41, popularityScore: 58, valueScore: 70, isNew: true,
  }),
  p({
    brand: "PureForm", name: "PureForm Suction Pro Dildó Tapadókoronggal", slug: "pureform-suction-pro",
    shortDescription: "Extra erős tapadókorongos dildó kéz nélküli használathoz, zuhanyba is.",
    price: 11990, category: "mupeniszek",
    waterproof: true, beginnerFriendly: true, size: "17 × 3,9 cm", color: "Levendula",
    rating: 4.5, reviewCount: 97, popularityScore: 73, valueScore: 87,
  }),
  p({
    brand: "Duo & Co.", name: "Duo & Co. Strap-on Szett Kezdőknek", slug: "duo-strapon-szett",
    shortDescription: "Állítható, komfortos strap-on szett cserélhető, kezdőbarát dildóval.",
    price: 32990, category: "mupeniszek", audience: "couples", experienceLevel: "intermediate",
    waterproof: true, size: "S–XL heveder, 15 cm dildó", color: "Fekete / szilva",
    includedItems: ["Heveder", "15 cm szilikon dildó", "Tárolótasak", "Útmutató"],
    rating: 4.6, reviewCount: 59, popularityScore: 62, valueScore: 72,
  }),
  p({
    brand: "Casa Plaisir", name: "Casa Plaisir Marbre Luxus Dildó", slug: "casa-marbre-luxus-dildo",
    shortDescription: "Márványmintás, kézzel öntött luxus dildó számozott kiadásban, díszdobozzal.",
    price: 54990, category: "mupeniszek", experienceLevel: "advanced",
    waterproof: true, premium: true, luxury: true, size: "18 × 4 cm", color: "Rozé márvány",
    rating: 4.9, reviewCount: 18, popularityScore: 48, valueScore: 52,
  }),
  p({
    brand: "Aurelle", name: "Aurelle Curve G-pont Dildó", slug: "aurelle-curve-gpont-dildo",
    shortDescription: "Ergonomikus ívű, célzott stimulációt adó szilikon dildó könnyű fogással.",
    price: 13990, category: "mupeniszek",
    beginnerFriendly: true, waterproof: true, size: "16 × 3,6 cm", color: "Dusty rose",
    rating: 4.6, reviewCount: 84, popularityScore: 69, valueScore: 86,
    pairsWellWith: ["terra-aqua-sikosito-100"],
  }),
  p({
    // Valós márka (Lovetoy). Eredeti, saját megfogalmazású leírás; a jogtiszta
    // termékfotó és a pontos ár később az admin felületen frissíthető.
    brand: "Lovetoy", name: "Lovetoy Real Extreme Tapadótalpas Herés Dildó 21 cm",
    slug: "lovetoy-real-extreme-tapadotalpas-heres-dildo-21cm",
    shortDescription:
      "Valósághű, herés kialakítású műpénisz erős tapadótalppal – sima felületre rögzíthető, kéz nélküli használathoz.",
    description:
      "A Lovetoy Real Extreme sorozat valósághű formájú, herés kialakítású műpénisze. Az erős tapadótalp sima felületre (csempe, tükör) rögzíthető, így kéz nélkül is használható. Bőrszerű, natúr árnyalatú anyaga részletgazdag és kellemes tapintású. Kényelmes használatához bő vízbázisú síkosítót ajánlunk. Diszkrét, semleges csomagolásban szállítjuk.",
    price: 9990, category: "mupeniszek", audience: "unisex", experienceLevel: "intermediate",
    material: "Valósághű TPE (bőrszerű anyag)", bodySafe: true, waterproof: true,
    size: "21 cm teljes hossz · kb. 16 cm behelyezhető · ~4 cm átmérő",
    color: "Natúr", powerType: "none",
    lubricantCompatible: ["water-based"],
    // Töltsd fel a fotókat ezeken a neveken a public/products/ mappába, és
    // automatikusan megjelennek (a hiányzó fájl helyén a helyőrző látszik).
    imageUrls: [
      "/products/lovetoy-real-extreme-21cm.jpg",
      "/products/lovetoy-real-extreme-21cm-2.jpg",
    ],
    includedItems: ["Műpénisz", "Diszkrét csomagolás"],
    cleaningInstructions:
      "Használat előtt és után tisztítsd meg langyos vízzel és játéktisztítóval, majd hagyd teljesen megszáradni. A felület tapintását ápolópúder segíthet megőrizni.",
    safetyNotes:
      "TPE alapú, pórusos anyag – higiéniai okokból óvszerrel is használható, és fokozottan ügyelj a tisztításra. Kizárólag vízbázisú síkosítóval használd; a szilikon alapú síkosító károsíthatja az anyagot.",
    rating: 4.5, reviewCount: 17, popularityScore: 70, valueScore: 84, isNew: true,
    pairsWellWith: ["terra-aqua-sikosito-150", "lumea-toycare-spray"],
  }),

  // ─────────────────────────── SÍKOSÍTÓK (8) ───────────────────────────
  p({
    brand: "Terra Intima", name: "Terra Intima Aqua Síkosító 100 ml", slug: "terra-aqua-sikosito-100",
    shortDescription: "Vízbázisú, illatmentes, vegán síkosító – minden játékkal és óvszerrel kompatibilis.",
    price: 3490, category: "sikositok", lubricantType: "water-based",
    vegan: true, fragranceFree: true, beginnerFriendly: true,
    material: "Vízbázisú gél", size: "100 ml", color: "—",
    lubricantCompatible: ["water-based"],
    includedItems: ["Síkosító 100 ml"],
    cleaningInstructions: "Vízzel könnyen lemosható, nem hagy foltot.",
    safetyNotes: "Külsőleg használandó. Nyálkahártya-irritáció esetén függeszd fel a használatot.",
    rating: 4.8, reviewCount: 321, popularityScore: 96, valueScore: 95,
    isBestseller: true, isRecommended: true,
  }),
  p({
    brand: "Terra Intima", name: "Terra Intima Aqua Síkosító 150 ml", slug: "terra-aqua-sikosito-150",
    shortDescription: "A bestseller vízbázisú síkosító nagyobb, gazdaságos kiszerelésben.",
    price: 4690, category: "sikositok", lubricantType: "water-based",
    vegan: true, fragranceFree: true, beginnerFriendly: true,
    material: "Vízbázisú gél", size: "150 ml", color: "—",
    includedItems: ["Síkosító 150 ml"],
    rating: 4.8, reviewCount: 187, popularityScore: 85, valueScore: 96,
  }),
  p({
    brand: "Terra Intima", name: "Terra Intima Silk Szilikonos Síkosító", slug: "terra-silk-szilikonos",
    shortDescription: "Extra tartós, selymes szilikon alapú síkosító – vízben is kitart.",
    price: 6990, category: "sikositok", lubricantType: "silicone-based",
    fragranceFree: true, experienceLevel: "intermediate",
    material: "Szilikon alapú", size: "100 ml", color: "—",
    includedItems: ["Síkosító 100 ml"],
    safetyNotes: "Szilikon játékszerekkel nem ajánlott. Latex óvszerrel biztonságosan használható.",
    rating: 4.7, reviewCount: 98, popularityScore: 72, valueScore: 80,
  }),
  p({
    brand: "Terra Intima", name: "Terra Intima Hybrid Síkosító", slug: "terra-hybrid-sikosito",
    shortDescription: "Víz és szilikon előnyei egyben: tartós, mégis könnyen tisztítható hibrid formula.",
    price: 5990, category: "sikositok", lubricantType: "hybrid",
    fragranceFree: true, material: "Hibrid formula", size: "100 ml", color: "—",
    includedItems: ["Síkosító 100 ml"],
    rating: 4.6, reviewCount: 64, popularityScore: 66, valueScore: 82, isNew: true,
  }),
  p({
    brand: "Lumea", name: "Lumea Aloe Intim Gél", slug: "lumea-aloe-intim-gel",
    shortDescription: "Aloe verás, bőrnyugtató vízbázisú síkosító érzékeny bőrre.",
    price: 4990, category: "sikositok", lubricantType: "water-based",
    vegan: true, fragranceFree: true, beginnerFriendly: true,
    material: "Vízbázisú gél aloe verával", size: "75 ml", color: "—",
    includedItems: ["Intim gél 75 ml"],
    rating: 4.7, reviewCount: 113, popularityScore: 74, valueScore: 84,
  }),
  p({
    brand: "Terra Intima", name: "Terra Intima Anal Comfort Síkosító", slug: "terra-anal-comfort",
    shortDescription: "Sűrűbb állagú, hosszan kitartó vízbázisú síkosító anál használatra.",
    price: 5490, category: "sikositok", lubricantType: "water-based",
    fragranceFree: true, material: "Sűrű vízbázisú gél", size: "100 ml", color: "—",
    includedItems: ["Síkosító 100 ml"],
    safetyNotes: "Zsibbasztó összetevőket szándékosan nem tartalmaz – a fájdalom fontos jelzés, ne nyomd el.",
    rating: 4.6, reviewCount: 71, popularityScore: 63, valueScore: 81,
  }),
  p({
    brand: "Rosé Rituals", name: "Rosé Rituals Warming Síkosító", slug: "rose-warming-sikosito",
    shortDescription: "Finoman melegítő érzetű vízbázisú síkosító a lassú estékhez.",
    price: 6490, category: "sikositok", lubricantType: "water-based",
    material: "Vízbázisú gél", size: "75 ml", color: "—", audience: "couples",
    includedItems: ["Síkosító 75 ml"],
    rating: 4.4, reviewCount: 47, popularityScore: 58, valueScore: 72,
  }),
  p({
    brand: "Casa Plaisir", name: "Casa Plaisir Prestige Luxus Síkosító", slug: "casa-prestige-sikosito",
    shortDescription: "Prémium összetevős, selyemkivonatos luxus síkosító üvegflakonban.",
    price: 11990, category: "sikositok", lubricantType: "water-based",
    premium: true, luxury: true, material: "Vízbázisú, selyemproteines", size: "120 ml", color: "—",
    includedItems: ["Síkosító 120 ml díszdobozban"],
    rating: 4.9, reviewCount: 26, popularityScore: 45, valueScore: 58,
  }),

  // ─────────────────────────── ÓVSZEREK (2) ───────────────────────────
  p({
    brand: "PureForm", name: "PureForm Thin Feel Óvszer 12 db", slug: "pureform-thin-feel-ovszer",
    shortDescription: "Ultravékony latex óvszer a természetes érzésért, 12 darabos kiszerelés.",
    price: 3990, category: "ovszerek", audience: "unisex",
    material: "Latex", size: "Standard (54 mm)", color: "—", beginnerFriendly: true,
    includedItems: ["12 db óvszer"],
    cleaningInstructions: "Egyszer használatos termék.",
    safetyNotes: "CE jelöléssel ellátott orvostechnikai eszköz. Olaj alapú termékekkel nem használható.",
    rating: 4.5, reviewCount: 156, popularityScore: 78, valueScore: 88, isBestseller: true,
  }),
  p({
    brand: "PureForm", name: "PureForm Comfort XL Óvszer 10 db", slug: "pureform-comfort-xl-ovszer",
    shortDescription: "Nagyobb méretű, anatómiai szabású óvszer extra síkosítással.",
    price: 4290, category: "ovszerek", audience: "men",
    material: "Latex", size: "XL (57 mm)", color: "—",
    includedItems: ["10 db óvszer"],
    cleaningInstructions: "Egyszer használatos termék.",
    safetyNotes: "CE jelöléssel ellátott orvostechnikai eszköz. Olaj alapú termékekkel nem használható.",
    rating: 4.4, reviewCount: 83, popularityScore: 61, valueScore: 82,
  }),

  // ─────────────────────────── FEHÉRNEMŰK (5) ───────────────────────────
  p({
    brand: "Velvet Muse", name: "Velvet Muse Chantilly Csipke Szett", slug: "velvet-chantilly-csipke-szett",
    shortDescription: "Francia csipke melltartó és alsó szett – editorial elegancia minden testalkatra.",
    price: 18990, category: "fehernemuk", audience: "women",
    material: "Francia csipke, elasztán", size: "S–XL", color: "Fekete",
    includedItems: ["Melltartó", "Alsó", "Szatén tárolótasak"],
    cleaningInstructions: "Kézi mosás 30 fokon, fektetve szárítás.",
    safetyNotes: "Érzékeny bőr esetén első viselés előtt mosd ki.",
    rating: 4.7, reviewCount: 92, popularityScore: 81, valueScore: 76,
    isBestseller: true,
    pairsWellWith: ["velvet-noir-combfix", "rose-massage-olaj-levendula"],
  }),
  p({
    brand: "Velvet Muse", name: "Velvet Muse Rosette Szatén Hálóing", slug: "velvet-rosette-szaten-haloing",
    shortDescription: "Selymes szatén hálóing állítható pántokkal, dusty rose árnyalatban.",
    price: 14990, category: "fehernemuk", audience: "women", beginnerFriendly: true,
    material: "Szatén, csipke szegély", size: "S–XXL", color: "Dusty rose",
    includedItems: ["Hálóing", "Tárolótasak"],
    cleaningInstructions: "Kímélő gépi mosás 30 fokon, mosózsákban.",
    rating: 4.6, reviewCount: 74, popularityScore: 72, valueScore: 80,
  }),
  p({
    brand: "Velvet Muse", name: "Velvet Muse Bodysuit Noir", slug: "velvet-bodysuit-noir",
    shortDescription: "Merészebb, mégis elegáns áttetsző body finom hímzéssel.",
    price: 21990, category: "fehernemuk", audience: "women", experienceLevel: "intermediate",
    material: "Tüll, hímzett csipke", size: "S–XL", color: "Fekete",
    includedItems: ["Body", "Tárolótasak"],
    cleaningInstructions: "Kézi mosás 30 fokon.",
    rating: 4.8, reviewCount: 45, popularityScore: 67, valueScore: 70, isNew: true,
  }),
  p({
    brand: "PureForm", name: "PureForm Everyday Csipke Szett", slug: "pureform-everyday-csipke",
    shortDescription: "Kényelmes, hétköznap is hordható csipke szett kedvező áron.",
    price: 8990, category: "fehernemuk", audience: "women", beginnerFriendly: true,
    material: "Csipke, pamut betét", size: "S–XXL", color: "Krém",
    includedItems: ["Melltartó", "Alsó"],
    cleaningInstructions: "Gépi mosás 30 fokon, mosózsákban.",
    rating: 4.3, reviewCount: 118, popularityScore: 69, valueScore: 90,
  }),
  p({
    brand: "Casa Plaisir", name: "Casa Plaisir Soie Luxus Szett", slug: "casa-soie-luxus-szett",
    shortDescription: "Valódi selyem és calais-i csipke luxus szett, kézzel varrt részletekkel.",
    price: 49990, category: "fehernemuk", audience: "women",
    premium: true, luxury: true, material: "Selyem, calais-i csipke", size: "S–L", color: "Pezsgő",
    includedItems: ["Melltartó", "Alsó", "Harisnyatartó", "Luxus díszdoboz"],
    cleaningInstructions: "Kizárólag kézi mosás hideg vízben, selyemmosószerrel.",
    rating: 4.9, reviewCount: 21, popularityScore: 49, valueScore: 55,
  }),

  // ─────────────────────────── HARISNYÁK (3) ───────────────────────────
  p({
    brand: "Velvet Muse", name: "Velvet Muse Noir Combfix", slug: "velvet-noir-combfix",
    shortDescription: "Szilikoncsíkos, csipkeszegélyes combfix – harisnyatartó nélkül is tökéletesen tart.",
    price: 6990, category: "harisnyak", audience: "women", beginnerFriendly: true,
    material: "20 den mikroszál, csipke", size: "S–XL", color: "Fekete",
    includedItems: ["1 pár combfix"],
    cleaningInstructions: "Kézi mosás, fektetve szárítás.",
    rating: 4.6, reviewCount: 134, popularityScore: 77, valueScore: 86, isBestseller: true,
    pairsWellWith: ["velvet-chantilly-csipke-szett"],
  }),
  p({
    brand: "Velvet Muse", name: "Velvet Muse Harisnyatartós Szett", slug: "velvet-harisnyatartos-szett",
    shortDescription: "Klasszikus harisnyatartó öv és harisnya szett, vintage eleganciával.",
    price: 12990, category: "harisnyak", audience: "women",
    material: "Csipke, 15 den harisnya", size: "S–XL", color: "Bordó",
    includedItems: ["Harisnyatartó öv", "1 pár harisnya"],
    cleaningInstructions: "Kézi mosás, fektetve szárítás.",
    rating: 4.7, reviewCount: 66, popularityScore: 68, valueScore: 78,
  }),
  p({
    brand: "PureForm", name: "PureForm Necc Harisnya", slug: "pureform-necc-harisnya",
    shortDescription: "Klasszikus necc harisnya megerősített derékkal, pénztárcabarát áron.",
    price: 3490, category: "harisnyak", audience: "women", beginnerFriendly: true,
    material: "Elasztikus necc", size: "S–XL", color: "Fekete",
    includedItems: ["1 db necc harisnya"],
    cleaningInstructions: "Kézi mosás.",
    rating: 4.2, reviewCount: 89, popularityScore: 60, valueScore: 92,
  }),

  // ─────────────────────────── SZEREPJÁTÉK (2) ───────────────────────────
  p({
    brand: "Velvet Muse", name: "Velvet Muse Szobalány Szett", slug: "velvet-szobalany-szett",
    shortDescription: "Játékos, ízléses szobalány jelmez kötényes ruhával és fejdísszel.",
    price: 15990, category: "szerepjatek", audience: "couples", beginnerFriendly: true,
    material: "Szatén, csipke", size: "S–XL", color: "Fekete-fehér",
    includedItems: ["Ruha", "Kötény", "Fejdísz"],
    cleaningInstructions: "Kézi mosás 30 fokon.",
    rating: 4.4, reviewCount: 58, popularityScore: 63, valueScore: 74,
  }),
  p({
    brand: "Noir Atelier", name: "Noir Atelier Estélyi Maszk Duó", slug: "noir-estelyi-maszk-duo",
    shortDescription: "Két elegáns velencei stílusú maszk párok játékos estéihez.",
    price: 9990, category: "szerepjatek", audience: "couples", beginnerFriendly: true,
    material: "Vegán bőr, szatén szalag", size: "Állítható", color: "Fekete / bordó",
    includedItems: ["2 db maszk", "Tárolótasak"],
    cleaningInstructions: "Nedves ruhával áttörölhető.",
    rating: 4.5, reviewCount: 36, popularityScore: 54, valueScore: 70, isNew: true,
  }),

  // ─────────────────────────── FÉRFI JÁTÉKSZEREK (8) ───────────────────────────
  p({
    brand: "Monsieur", name: "Monsieur Onyx Maszturbátor", slug: "monsieur-onyx-maszturbator",
    shortDescription: "Diszkrét, elegáns külsejű prémium maszturbátor cserélhető belső hüvellyel.",
    price: 19990, category: "ferfi-jatekszerek", audience: "men",
    material: "TPE, ABS ház", beginnerFriendly: true, size: "22 cm", color: "Matt fekete",
    includedItems: ["Maszturbátor", "Tárolótok", "Útmutató"],
    rating: 4.6, reviewCount: 127, popularityScore: 83, valueScore: 82,
    isBestseller: true,
    pairsWellWith: ["terra-aqua-sikosito-150", "lumea-toycare-spray"],
  }),
  p({
    brand: "Monsieur", name: "Monsieur Pocket Diszkrét Maszturbátor", slug: "monsieur-pocket-maszturbator",
    shortDescription: "Zsebméretű, utazásbarát maszturbátor teljesen semleges külsővel.",
    price: 6990, category: "ferfi-jatekszerek", audience: "men",
    material: "TPE", beginnerFriendly: true, size: "12 cm", color: "Grafit",
    rating: 4.3, reviewCount: 94, popularityScore: 68, valueScore: 88,
    pairsWellWith: ["terra-aqua-sikosito-100"],
  }),
  p({
    brand: "Monsieur", name: "Monsieur Vibe Rezgő Maszturbátor", slug: "monsieur-vibe-maszturbator",
    shortDescription: "10 rezgésmódú, újratölthető prémium maszturbátor halk motorral.",
    price: 32990, category: "ferfi-jatekszerek", audience: "men", experienceLevel: "intermediate",
    material: "TPE, szilikon", rechargeable: true, quiet: true, premium: true,
    size: "24 cm", color: "Éjkék", powerType: "rechargeable",
    rating: 4.7, reviewCount: 73, popularityScore: 75, valueScore: 73,
  }),
  p({
    brand: "Monsieur", name: "Monsieur Ring Trio Péniszgyűrű Szett", slug: "monsieur-ring-trio",
    shortDescription: "Három különböző méretű, rugalmas szilikon gyűrű kezdőknek.",
    price: 4990, category: "ferfi-jatekszerek", audience: "men",
    beginnerFriendly: true, waterproof: true, size: "3 méret", color: "Fekete",
    includedItems: ["3 db gyűrű", "Tárolótasak"],
    safetyNotes: "Maximum 30 percig viseld egyhuzamban. Zsibbadás esetén azonnal vedd le.",
    rating: 4.4, reviewCount: 112, popularityScore: 70, valueScore: 90,
  }),
  p({
    brand: "Monsieur", name: "Monsieur Pulse Vibrációs Gyűrű", slug: "monsieur-pulse-vibracios-gyuru",
    shortDescription: "Újratölthető vibrációs péniszgyűrű – párban is élvezetes.",
    price: 12990, category: "ferfi-jatekszerek", audience: "couples",
    waterproof: true, rechargeable: true, quiet: true, beginnerFriendly: true,
    size: "Rugalmas, egy méret", color: "Grafit", powerType: "rechargeable",
    rating: 4.5, reviewCount: 86, popularityScore: 72, valueScore: 80,
    pairsWellWith: ["terra-aqua-sikosito-100"],
  }),
  p({
    brand: "Monsieur", name: "Monsieur Sleeve Textúrázott Mandzsetta", slug: "monsieur-sleeve-mandzsetta",
    shortDescription: "Puha, textúrázott stimulációs mandzsetta – egyszerű, diszkrét, hatásos.",
    price: 3990, category: "ferfi-jatekszerek", audience: "men",
    beginnerFriendly: true, waterproof: true, material: "TPE", size: "14 cm", color: "Áttetsző füst",
    rating: 4.1, reviewCount: 67, popularityScore: 55, valueScore: 89,
  }),
  p({
    brand: "Monsieur", name: "Monsieur Apex Prosztata Masszírozó", slug: "monsieur-apex-prosztata",
    shortDescription: "Ergonomikus, vibrációs prosztata masszírozó haladóknak, távirányítóval.",
    price: 28990, category: "ferfi-jatekszerek", audience: "men", experienceLevel: "advanced",
    waterproof: true, rechargeable: true, quiet: true, premium: true,
    size: "10,5 cm behelyezhető", color: "Matt fekete", powerType: "rechargeable",
    rating: 4.7, reviewCount: 49, popularityScore: 61, valueScore: 68,
    pairsWellWith: ["terra-anal-comfort"],
  }),
  p({
    brand: "Casa Plaisir", name: "Casa Plaisir Gentleman Luxus Szett", slug: "casa-gentleman-luxus-szett",
    shortDescription: "Luxus férfi wellness szett: prémium maszturbátor, síkosító és ápolók díszdobozban.",
    price: 59990, category: "ferfi-jatekszerek", audience: "men",
    premium: true, luxury: true, rechargeable: true, quiet: true,
    size: "Szett", color: "Fekete-arany", powerType: "rechargeable",
    includedItems: ["Prémium maszturbátor", "Síkosító", "Tisztító spray", "Bőr tárolótok"],
    rating: 4.8, reviewCount: 22, popularityScore: 47, valueScore: 56,
  }),

  // ─────────────────────────── PÁROS JÁTÉKOK (8) ───────────────────────────
  p({
    brand: "Duo & Co.", name: "Duo & Co. Connect Páros Vibrátor", slug: "duo-connect-paros-vibrator",
    shortDescription: "Együtt viselhető páros vibrátor appvezérléssel – távolról is összeköt.",
    price: 39990, category: "paros-jatekok", audience: "couples", experienceLevel: "intermediate",
    waterproof: true, rechargeable: true, quiet: true, appControlled: true, premium: true,
    size: "9 cm viselhető", color: "Mélyszilva", powerType: "rechargeable",
    rating: 4.8, reviewCount: 156, popularityScore: 90, valueScore: 76,
    isBestseller: true, isRecommended: true,
    pairsWellWith: ["terra-aqua-sikosito-100", "rose-massage-olaj-levendula"],
  }),
  p({
    brand: "Duo & Co.", name: "Duo & Co. Spark Vibrációs Gyűrű Pároknak", slug: "duo-spark-gyuru",
    shortDescription: "Kezdőbarát vibrációs gyűrű, ami mindkét felet kényezteti.",
    price: 8990, category: "paros-jatekok", audience: "couples",
    beginnerFriendly: true, waterproof: true, quiet: true, powerType: "battery",
    size: "Rugalmas, egy méret", color: "Burgundi",
    rating: 4.4, reviewCount: 103, popularityScore: 74, valueScore: 87,
  }),
  p({
    brand: "Duo & Co.", name: "Duo & Co. Dés Játékkocka Szett", slug: "duo-des-jatekkocka",
    shortDescription: "Romantikus páros játékkocka szett – dobj, és hagyd, hogy a véletlen döntsön.",
    price: 3990, category: "paros-jatekok", audience: "couples", beginnerFriendly: true,
    material: "Fa, vegán bőr tasak", size: "3 kocka", color: "Natúr",
    includedItems: ["3 db kocka", "Tárolótasak", "Játékszabály"],
    cleaningInstructions: "Száraz ruhával törölhető.",
    rating: 4.3, reviewCount: 141, popularityScore: 71, valueScore: 93,
  }),
  p({
    brand: "Duo & Co.", name: "Duo & Co. Distance Távvezérelt Tojás", slug: "duo-distance-tojas",
    shortDescription: "Appból bárhonnan vezérelhető viselhető tojásvibrátor távkapcsolatokhoz is.",
    price: 24990, category: "paros-jatekok", audience: "couples", experienceLevel: "intermediate",
    waterproof: true, rechargeable: true, quiet: true, appControlled: true,
    size: "8,5 cm", color: "Dusty rose", powerType: "rechargeable",
    rating: 4.6, reviewCount: 87, popularityScore: 78, valueScore: 75, isNew: true,
  }),
  p({
    brand: "Rosé Rituals", name: "Rosé Rituals Randevú Doboz", slug: "rose-randevu-doboz",
    shortDescription: "Masszázsolaj, gyertya és páros feladatkártyák egy elegáns randidobozban.",
    price: 13990, category: "paros-jatekok", audience: "couples", beginnerFriendly: true,
    material: "Vegyes", size: "Szett", color: "Pezsgő",
    includedItems: ["Masszázsgyertya", "Masszázsolaj 50 ml", "30 feladatkártya", "Díszdoboz"],
    cleaningInstructions: "Az olajos textíliákat 40 fokon mosd.",
    rating: 4.7, reviewCount: 69, popularityScore: 73, valueScore: 82,
  }),
  p({
    brand: "Duo & Co.", name: "Duo & Co. Harmony Dupla Stimuláló", slug: "duo-harmony-dupla",
    shortDescription: "Aktus közben viselhető, hajlékony dupla stimuláló halk motorral.",
    price: 29990, category: "paros-jatekok", audience: "couples", experienceLevel: "intermediate",
    waterproof: true, rechargeable: true, quiet: true, premium: true,
    size: "10 cm", color: "Bordó", powerType: "rechargeable",
    rating: 4.5, reviewCount: 54, popularityScore: 65, valueScore: 70,
  }),
  p({
    brand: "Duo & Co.", name: "Duo & Co. Feather & Silk Kényeztető Szett", slug: "duo-feather-silk-szett",
    shortDescription: "Pihetoll cirógató és selyemkendő szett az érzéki felfedezéshez.",
    price: 7990, category: "paros-jatekok", audience: "couples", beginnerFriendly: true,
    material: "Toll, szatén", size: "Szett", color: "Fekete / pezsgő",
    includedItems: ["Tollcirógató", "2 db szatén kendő", "Tárolótasak"],
    cleaningInstructions: "A kendők kézzel moshatók.",
    rating: 4.4, reviewCount: 78, popularityScore: 66, valueScore: 85,
  }),
  p({
    brand: "Casa Plaisir", name: "Casa Plaisir Nuit Blanche Luxus Páros Doboz", slug: "casa-nuit-blanche",
    shortDescription: "A legelegánsabb páros ajándékdoboz: prémium játék, selyem kiegészítők, pezsgőtrüffel.",
    price: 79990, category: "paros-jatekok", audience: "couples",
    premium: true, luxury: true, rechargeable: true, quiet: true, powerType: "rechargeable",
    size: "Szett", color: "Fekete-arany",
    includedItems: ["Páros vibrátor", "Selyem szemmaszk", "Masszázsolaj", "Síkosító", "Pezsgőtrüffel", "Luxus doboz"],
    rating: 4.9, reviewCount: 17, popularityScore: 52, valueScore: 54,
  }),

  // ─────────────────────────── BDSM KEZDŐKNEK (6) ───────────────────────────
  p({
    brand: "Noir Atelier", name: "Noir Atelier Soft Touch Kezdő Szett", slug: "noir-soft-touch-kezdo-szett",
    shortDescription: "Puha szemmaszk, plüss bilincs és cirógató toll – a legfinomabb belépő a BDSM világába.",
    price: 14990, category: "bdsm", audience: "couples",
    beginnerFriendly: true, material: "Plüss, szatén, vegán bőr", size: "Szett", color: "Fekete / bordó",
    includedItems: ["Szemmaszk", "Plüss bilincs", "Tollcirógató", "Beleegyezés-kártyák", "Útmutató"],
    cleaningInstructions: "Kézzel tisztítható, kímélő mosószerrel.",
    safetyNotes: "Mindig beszéljétek meg előre a határokat és használjatok biztonsági szót. A bilincset soha ne hagyd felügyelet nélkül viselni.",
    rating: 4.8, reviewCount: 132, popularityScore: 86, valueScore: 84,
    isBestseller: true, isRecommended: true,
    pairsWellWith: ["rose-massage-olaj-levendula", "noir-selyem-kotozoszalag"],
  }),
  p({
    brand: "Noir Atelier", name: "Noir Atelier Selyem Kötözőszalag Duó", slug: "noir-selyem-kotozoszalag",
    shortDescription: "Két puha selyemszalag játékos kötözéshez – gyorsan oldható, kezdőbarát.",
    price: 6990, category: "bdsm", audience: "couples",
    beginnerFriendly: true, material: "Selyem", size: "2 × 150 cm", color: "Bordó",
    includedItems: ["2 db selyemszalag", "Tárolótasak", "Biztonsági útmutató"],
    cleaningInstructions: "Kézi mosás hideg vízben.",
    safetyNotes: "Soha ne kösd el a keringést; tarts kéznél ollót a gyors oldáshoz. Beleegyezés nélkül semmit.",
    rating: 4.6, reviewCount: 88, popularityScore: 69, valueScore: 88,
  }),
  p({
    brand: "Noir Atelier", name: "Noir Atelier Plume Paskoló", slug: "noir-plume-paskolo",
    shortDescription: "Kétoldalú paskoló: egyik oldala puha plüss, a másik sima vegán bőr.",
    price: 8990, category: "bdsm", audience: "couples",
    beginnerFriendly: true, material: "Vegán bőr, plüss", size: "32 cm", color: "Fekete",
    includedItems: ["Paskoló", "Tárolótasak"],
    cleaningInstructions: "Nedves ruhával áttörölhető.",
    safetyNotes: "Kerüld a gerinc, a vese és az ízületek környékét. Kezdjetek finoman, kommunikáljatok folyamatosan.",
    rating: 4.5, reviewCount: 61, popularityScore: 62, valueScore: 80,
  }),
  p({
    brand: "Noir Atelier", name: "Noir Atelier Velours Szemmaszk", slug: "noir-velours-szemmaszk",
    shortDescription: "Bársonyos, fényzáró szemmaszk – az érzékek finomhangolásához.",
    price: 4990, category: "bdsm", audience: "unisex",
    beginnerFriendly: true, material: "Bársony, szatén", size: "Állítható", color: "Mélybordó",
    includedItems: ["Szemmaszk", "Tárolótasak"],
    cleaningInstructions: "Kézzel tisztítható.",
    rating: 4.7, reviewCount: 97, popularityScore: 70, valueScore: 90,
  }),
  p({
    brand: "Noir Atelier", name: "Noir Atelier Cuir Nyakörv Pórázzal", slug: "noir-cuir-nyakorv",
    shortDescription: "Puha béléses vegán bőr nyakörv levehető pórázzal, állítható mérettel.",
    price: 12990, category: "bdsm", audience: "couples", experienceLevel: "intermediate",
    material: "Vegán bőr, fém", size: "Állítható 32–42 cm", color: "Fekete-arany",
    includedItems: ["Nyakörv", "Póráz", "Tárolótasak"],
    cleaningInstructions: "Nedves ruhával áttörölhető, bőrápolóval karbantartható.",
    safetyNotes: "Soha ne húzd meg hirtelen, és ne rögzítsd fix ponthoz. A légutakra gyakorolt nyomás kerülendő.",
    rating: 4.6, reviewCount: 44, popularityScore: 57, valueScore: 72,
  }),
  p({
    brand: "Noir Atelier", name: "Noir Atelier Discipline Prémium Szett", slug: "noir-discipline-premium-szett",
    shortDescription: "Átfogó, igényes BDSM szett haladóbb pároknak: mandzsetták, maszk, paskoló, szalagok.",
    price: 34990, category: "bdsm", audience: "couples", experienceLevel: "intermediate",
    premium: true, material: "Vegán bőr, fém, szatén", size: "Szett", color: "Fekete-arany",
    includedItems: ["Csukló- és bokamandzsetta", "Szemmaszk", "Paskoló", "2 selyemszalag", "Beleegyezés-kártyák", "Díszdoboz"],
    cleaningInstructions: "Nedves ruhával áttörölhető.",
    safetyNotes: "Használat előtt olvassátok el a mellékelt biztonsági útmutatót. Beleegyezés, biztonsági szó és folyamatos kommunikáció nélkül ne használjátok.",
    rating: 4.8, reviewCount: 39, popularityScore: 64, valueScore: 68,
  }),

  // ─────────────────────────── ANÁL JÁTÉKOK (3) ───────────────────────────
  p({
    brand: "PureForm", name: "PureForm Kezdő Anál Szett", slug: "pureform-kezdo-anal-szett",
    shortDescription: "Három, fokozatosan növekvő méretű, biztonsági talpas dugó kezdőknek.",
    price: 9990, category: "analis-jatekok",
    beginnerFriendly: true, waterproof: true, size: "S / M / L", color: "Fekete",
    includedItems: ["3 db anál dugó", "Tárolótasak", "Útmutató"],
    safetyNotes: "Kizárólag biztonsági talpas terméket használj anál játékhoz, bő síkosítással, fokozatosan.",
    rating: 4.5, reviewCount: 106, popularityScore: 72, valueScore: 88, isBestseller: true,
    pairsWellWith: ["terra-anal-comfort", "lumea-toycare-spray"],
  }),
  p({
    brand: "Aurelle", name: "Aurelle Jewel Ékszerdugó", slug: "aurelle-jewel-ekszerdugo",
    shortDescription: "Elegáns, rozéarany ékkővel díszített alumínium dugó, kezdő mérettel.",
    price: 7990, category: "analis-jatekok",
    beginnerFriendly: true, waterproof: true, material: "Eloxált alumínium",
    lubricantCompatible: ["water-based", "silicone-based", "hybrid"],
    size: "7 × 2,8 cm", color: "Rozéarany",
    safetyNotes: "Biztonsági talpas kialakítás. Fém termék – hideg-meleg játékra is alkalmas.",
    rating: 4.6, reviewCount: 58, popularityScore: 61, valueScore: 82,
  }),
  p({
    brand: "Monsieur", name: "Monsieur Wave Vibrációs Anál Stimuláló", slug: "monsieur-wave-anal",
    shortDescription: "Hullámos formájú, újratölthető vibrációs stimuláló tapasztaltabbaknak.",
    price: 22990, category: "analis-jatekok", experienceLevel: "advanced",
    waterproof: true, rechargeable: true, quiet: true, premium: true,
    size: "12 cm behelyezhető", color: "Matt fekete", powerType: "rechargeable",
    safetyNotes: "Biztonsági talpas kialakítás. Bő síkosítással, fokozatosan használd.",
    rating: 4.6, reviewCount: 37, popularityScore: 56, valueScore: 66,
    pairsWellWith: ["terra-anal-comfort"],
  }),

  // ─────────────────────────── MASSZÁZSOLAJOK (3) ───────────────────────────
  p({
    brand: "Rosé Rituals", name: "Rosé Rituals Levendula Masszázsolaj", slug: "rose-massage-olaj-levendula",
    shortDescription: "Nyugtató levendulás masszázsolaj természetes növényi olajokból.",
    price: 5990, category: "masszazsolajok", audience: "couples",
    beginnerFriendly: true, material: "Növényi olaj keverék", size: "100 ml", color: "—",
    includedItems: ["Masszázsolaj 100 ml"],
    cleaningInstructions: "Textilről 40 fokos mosással távolítható el.",
    safetyNotes: "Latex óvszerrel nem használható. Külsőleg alkalmazandó.",
    rating: 4.7, reviewCount: 121, popularityScore: 75, valueScore: 86, isBestseller: true,
  }),
  p({
    brand: "Rosé Rituals", name: "Rosé Rituals Masszázsgyertya Vanília", slug: "rose-masszazsgyertya-vanilia",
    shortDescription: "Testre önthető, melegen kényeztető szója masszázsgyertya vaníliaillattal.",
    price: 7990, category: "masszazsolajok", audience: "couples",
    material: "Szójaviasz, növényi olajok", size: "80 g", color: "—",
    includedItems: ["Masszázsgyertya"],
    safetyNotes: "A megolvadt viasz kb. 45 fokos – csuklón teszteld, mielőtt a bőrre öntenéd. Latex óvszerrel nem használható.",
    rating: 4.6, reviewCount: 84, popularityScore: 68, valueScore: 78,
  }),
  p({
    brand: "Rosé Rituals", name: "Rosé Rituals Illatmentes Masszázsolaj", slug: "rose-massage-olaj-illatmentes",
    shortDescription: "Illatmentes, hipoallergén masszázsolaj érzékeny bőrre, vegán formulával.",
    price: 5490, category: "masszazsolajok",
    vegan: true, fragranceFree: true, beginnerFriendly: true,
    material: "Növényi olaj keverék", size: "100 ml", color: "—",
    includedItems: ["Masszázsolaj 100 ml"],
    safetyNotes: "Latex óvszerrel nem használható. Külsőleg alkalmazandó.",
    rating: 4.5, reviewCount: 63, popularityScore: 59, valueScore: 84,
  }),

  // ─────────────────────────── TISZTÍTÓK ÉS ÁPOLÁS (6) ───────────────────────────
  p({
    brand: "Lumea", name: "Lumea ToyCare Tisztító Spray", slug: "lumea-toycare-spray",
    shortDescription: "Alkoholmentes, bőrbarát játéktisztító spray – minden anyaghoz biztonságos.",
    price: 3990, category: "tisztitok",
    beginnerFriendly: true, vegan: true, fragranceFree: true,
    material: "Alkoholmentes tisztító oldat", size: "150 ml", color: "—",
    includedItems: ["Tisztító spray 150 ml"],
    cleaningInstructions: "Fújd a felületre, hagyd hatni 30 másodpercig, majd töröld át tiszta ruhával.",
    rating: 4.8, reviewCount: 268, popularityScore: 91, valueScore: 94,
    isBestseller: true, isRecommended: true,
  }),
  p({
    brand: "Lumea", name: "Lumea Szatén Tárolótasak Szett", slug: "lumea-tarolotasak",
    shortDescription: "Három méretű, pormentes szatén tárolótasak a játékok higiénikus tárolásához.",
    price: 2990, category: "tisztitok",
    beginnerFriendly: true, material: "Szatén", size: "S / M / L", color: "Pezsgő",
    includedItems: ["3 db tárolótasak"],
    cleaningInstructions: "Kézzel mosható.",
    rating: 4.6, reviewCount: 145, popularityScore: 73, valueScore: 95,
  }),
  p({
    brand: "Lumea", name: "Lumea UV Sterilizáló Doboz", slug: "lumea-uv-sterilizalo",
    shortDescription: "UV-C fényes sterilizáló doboz, amely 3 perc alatt higiénikusan tisztít.",
    price: 24990, category: "tisztitok", premium: true,
    rechargeable: true, material: "ABS, UV-C LED", size: "25 × 12 cm belső tér", color: "Krém",
    powerType: "rechargeable",
    includedItems: ["Sterilizáló doboz", "USB-C kábel"],
    cleaningInstructions: "A doboz belseje nedves ruhával áttörölhető.",
    safetyNotes: "Az UV-C fény szemre és bőrre irritáló – csak zárt fedéllel kapcsold be.",
    rating: 4.7, reviewCount: 56, popularityScore: 63, valueScore: 70, isNew: true,
  }),
  p({
    brand: "Lumea", name: "Lumea Renew Szilikon Ápoló Púder", slug: "lumea-renew-puder",
    shortDescription: "A szilikon játékok selymes tapintását megőrző, bőrbarát ápolópúder.",
    price: 4490, category: "tisztitok",
    material: "Kukoricakeményítő alapú púder", size: "100 g", color: "—",
    includedItems: ["Ápolópúder 100 g"],
    cleaningInstructions: "Tiszta, száraz játékra vidd fel vékonyan.",
    rating: 4.4, reviewCount: 39, popularityScore: 48, valueScore: 82,
  }),
  p({
    brand: "Lumea", name: "Lumea Fresh Habtisztító", slug: "lumea-fresh-habtisztito",
    shortDescription: "Gyorsan száradó habtisztító, ideális TPE és szilikon termékekhez.",
    price: 4990, category: "tisztitok",
    fragranceFree: true, material: "Habzó tisztító oldat", size: "160 ml", color: "—",
    includedItems: ["Habtisztító 160 ml"],
    rating: 4.5, reviewCount: 71, popularityScore: 58, valueScore: 85,
  }),
  p({
    brand: "Lumea", name: "Lumea Care Kit Ápolószett", slug: "lumea-care-kit",
    shortDescription: "Komplett ápolószett: tisztító spray, tárolótasak és ápolópúder együtt, kedvezőbben.",
    price: 8990, category: "tisztitok",
    beginnerFriendly: true, material: "Szett", size: "Szett", color: "—",
    includedItems: ["Tisztító spray 150 ml", "Tárolótasak M", "Ápolópúder 50 g"],
    rating: 4.7, reviewCount: 88, popularityScore: 67, valueScore: 90,
  }),

  // ─────────────────────────── AJÁNDÉKCSOMAGOK ÉS SZETTEK (6) ───────────────────────────
  p({
    brand: "Casa Plaisir", name: "Első Lépések Kezdőszett", slug: "elso-lepesek-kezdoszett",
    shortDescription: "Minden, ami az első felfedezéshez kell: minivibrátor, síkosító, tisztító és tárolótasak.",
    price: 19990, compareAtPrice: 23960, category: "ajandekcsomagok",
    beginnerFriendly: true, quiet: true, waterproof: true, rechargeable: true,
    powerType: "rechargeable", size: "Szett", color: "Púder / pezsgő",
    includedItems: ["Minivibrátor", "Vízbázisú síkosító 100 ml", "Tisztító spray", "Szatén tárolótasak", "Útmutató kezdőknek"],
    rating: 4.9, reviewCount: 174, popularityScore: 93, valueScore: 92,
    isBestseller: true, isRecommended: true,
    pairsWellWith: ["velvet-noir-combfix"],
  }),
  p({
    brand: "Duo & Co.", name: "Páros Felfedező Csomag", slug: "paros-felfedezo-csomag",
    shortDescription: "Páros vibrációs gyűrű, masszázsolaj, játékkocka és síkosító egy elegáns dobozban.",
    price: 24990, compareAtPrice: 28950, category: "ajandekcsomagok", audience: "couples",
    beginnerFriendly: true, quiet: true, powerType: "battery", size: "Szett", color: "Bordó / arany",
    includedItems: ["Vibrációs gyűrű", "Masszázsolaj 100 ml", "Játékkocka szett", "Síkosító 100 ml", "Díszdoboz"],
    rating: 4.8, reviewCount: 98, popularityScore: 84, valueScore: 88,
    isBestseller: true,
  }),
  p({
    brand: "Casa Plaisir", name: "Prémium Szóló Wellness Doboz", slug: "premium-szolo-wellness-doboz",
    shortDescription: "Prémium léghullámos stimuláló, luxus síkosító, UV tisztító és selyemtasak.",
    price: 64990, compareAtPrice: 74960, category: "ajandekcsomagok", audience: "women",
    premium: true, luxury: true, waterproof: true, rechargeable: true, quiet: true,
    powerType: "rechargeable", size: "Szett", color: "Pezsgő / rozéarany",
    includedItems: ["Léghullámos stimuláló", "Luxus síkosító", "UV sterilizáló", "Selyem tárolótasak", "Luxus díszdoboz"],
    rating: 4.9, reviewCount: 41, popularityScore: 66, valueScore: 72,
  }),
  p({
    brand: "Velvet Muse", name: "Fehérnemű + Játék Ajándékszett", slug: "fehernemu-jatek-ajandekszett",
    shortDescription: "Csipke szett, combfix és diszkrét minivibrátor – a teljes esti hangulat egy dobozban.",
    price: 34990, compareAtPrice: 38970, category: "ajandekcsomagok", audience: "women",
    beginnerFriendly: true, quiet: true, rechargeable: true, powerType: "rechargeable",
    size: "S–XL választható", color: "Fekete / rozé",
    includedItems: ["Csipke melltartó + alsó", "Combfix", "Minivibrátor", "Szatén tasak", "Díszdoboz"],
    rating: 4.7, reviewCount: 63, popularityScore: 71, valueScore: 78,
  }),
  p({
    brand: "Lumea", name: "Síkosító + Ápolás Duó Csomag", slug: "sikosito-apolas-duo",
    shortDescription: "A két elengedhetetlen kiegészítő: bestseller síkosító és tisztító spray párban.",
    price: 6490, compareAtPrice: 7480, category: "ajandekcsomagok",
    beginnerFriendly: true, vegan: true, fragranceFree: true, size: "Szett", color: "—",
    includedItems: ["Vízbázisú síkosító 100 ml", "Tisztító spray 150 ml"],
    rating: 4.8, reviewCount: 129, popularityScore: 79, valueScore: 96,
  }),
  p({
    brand: "Noir Atelier", name: "BDSM Felfedező Ajándékdoboz", slug: "bdsm-felfedezo-ajandekdoboz",
    shortDescription: "Kezdőbarát BDSM válogatás: szemmaszk, selyemszalagok, tollcirógató és útmutató.",
    price: 17990, compareAtPrice: 20970, category: "ajandekcsomagok", audience: "couples",
    beginnerFriendly: true, size: "Szett", color: "Fekete / bordó",
    includedItems: ["Bársony szemmaszk", "2 selyemszalag", "Tollcirógató", "Beleegyezés-kártyák", "Biztonsági útmutató", "Díszdoboz"],
    safetyNotes: "A szett minden eleme kezdőbarát. Használat előtt olvassátok el a biztonsági útmutatót.",
    rating: 4.8, reviewCount: 57, popularityScore: 69, valueScore: 84, isNew: true,
  }),

  // ─────────────────────────── INTIM WELLNESS (3) ───────────────────────────
  p({
    brand: "Lumea", name: "Lumea Intim Mosakodógél", slug: "lumea-intim-mosakodogel",
    shortDescription: "pH-barát, illatmentes intim mosakodógél mindennapi használatra.",
    price: 3490, category: "intim-wellness",
    vegan: true, fragranceFree: true, beginnerFriendly: true,
    material: "pH-semleges gél", size: "200 ml", color: "—",
    includedItems: ["Mosakodógél 200 ml"],
    safetyNotes: "Külsőleg használandó kozmetikum. Nem gyógyászati termék.",
    rating: 4.6, reviewCount: 92, popularityScore: 64, valueScore: 88,
  }),
  p({
    brand: "Lumea", name: "Lumea Selyem Kimonó", slug: "lumea-selyem-kimono",
    shortDescription: "Prémium szatén kimonó köntös – a kényeztető esték elegáns alapdarabja.",
    price: 22990, category: "intim-wellness", audience: "unisex",
    premium: true, material: "Szatén", size: "S–XXL", color: "Mélyszilva",
    includedItems: ["Kimonó", "Öv", "Tárolótasak"],
    cleaningInstructions: "Kímélő mosás 30 fokon.",
    rating: 4.8, reviewCount: 47, popularityScore: 61, valueScore: 74,
  }),
  p({
    brand: "Rosé Rituals", name: "Rosé Rituals Fürdőrituálé Szett", slug: "rose-furdoritual-szett",
    shortDescription: "Fürdősó, masszázsolaj és illatgyertya – a tökéletes ráhangolódás rituáléja.",
    price: 12990, category: "intim-wellness", audience: "unisex",
    beginnerFriendly: true, material: "Természetes összetevők", size: "Szett", color: "—",
    includedItems: ["Fürdősó 250 g", "Masszázsolaj 50 ml", "Illatgyertya", "Díszdoboz"],
    rating: 4.7, reviewCount: 68, popularityScore: 62, valueScore: 80,
  }),

  // ───────────── PARTY / AROMA – ÉRZÉKENY, ALAPBÓL LETILTVA (2) ─────────────
  p({
    brand: "PureForm", name: "Aroma Termék Helyőrző A", slug: "aroma-helyorzo-a",
    shortDescription: "Helyőrző termék – csak jogi megfelelőségi ellenőrzés után engedélyezhető.",
    description:
      "Ez a helyőrző rekord az érzékeny (aroma/party) kategória adatszerkezetét demonstrálja. A kategória alapértelmezetten le van tiltva, és csak akkor kapcsolható be az adminfelületen, ha az üzemeltető igazolta a magyarországi és EU-s jogszerű forgalmazhatóságot.",
    price: 0, category: "party-aroma",
    material: "—", size: "—", color: "—",
    includedItems: [], stock: 0, rating: 0, reviewCount: 0,
    popularityScore: 0, valueScore: 0,
    isSensitiveCategory: true, isEnabled: false,
    safetyNotes: "A kategória engedélyezése előtt jogi szakértővel egyeztess.",
    cleaningInstructions: "—",
  }),
  p({
    brand: "PureForm", name: "Aroma Termék Helyőrző B", slug: "aroma-helyorzo-b",
    shortDescription: "Helyőrző termék – csak jogi megfelelőségi ellenőrzés után engedélyezhető.",
    description:
      "Helyőrző rekord az érzékeny kategóriához. Alapértelmezetten inaktív, kizárólag adminisztrátori megerősítéssel engedélyezhető.",
    price: 0, category: "party-aroma",
    material: "—", size: "—", color: "—",
    includedItems: [], stock: 0, rating: 0, reviewCount: 0,
    popularityScore: 0, valueScore: 0,
    isSensitiveCategory: true, isEnabled: false,
    safetyNotes: "A kategória engedélyezése előtt jogi szakértővel egyeztess.",
    cleaningInstructions: "—",
  }),
];

/** Products that are visible in the storefront (enabled + category not admin-disabled). */
export function getVisibleProducts(): Product[] {
  return products.filter((prod) => prod.isEnabled && !prod.isSensitiveCategory);
}

export const productMap = new Map(products.map((prod) => [prod.slug, prod]));

export function getProduct(slug: string): Product | undefined {
  return productMap.get(slug);
}

export function getProductsByCategory(category: string): Product[] {
  return getVisibleProducts().filter((prod) => prod.category === category);
}

export function getBestsellers(limit = 8): Product[] {
  return getVisibleProducts()
    .filter((prod) => prod.isBestseller)
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, limit);
}

export function getNewArrivals(limit = 8): Product[] {
  return getVisibleProducts()
    .filter((prod) => prod.isNew)
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, limit);
}

export function getStarterKits(): Product[] {
  return getVisibleProducts().filter(
    (prod) => prod.category === "ajandekcsomagok" && prod.beginnerFriendly,
  );
}

/** Similar products: same category first, then same audience, by popularity. */
export function getSimilarProducts(product: Product, limit = 4): Product[] {
  return getVisibleProducts()
    .filter((prod) => prod.slug !== product.slug)
    .sort((a, b) => {
      const scoreA = (a.category === product.category ? 2 : 0) + (a.audience === product.audience ? 1 : 0);
      const scoreB = (b.category === product.category ? 2 : 0) + (b.audience === product.audience ? 1 : 0);
      return scoreB - scoreA || b.popularityScore - a.popularityScore;
    })
    .slice(0, limit);
}

export function getPairsWellWith(product: Product): Product[] {
  return product.pairsWellWith
    .map((slug) => productMap.get(slug))
    .filter((prod): prod is Product => Boolean(prod && prod.isEnabled));
}
