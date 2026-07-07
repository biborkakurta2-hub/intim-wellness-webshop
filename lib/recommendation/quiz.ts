import type {
  BudgetPreference,
  FeaturePreference,
  ProductInterest,
  QuizExperience,
  ShoppingFor,
  StylePreference,
} from "@/types/quiz";

/**
 * Quiz step definitions – kept as data so the admin "quiz rules" screen can
 * later edit copy/weights without touching component code.
 */

export interface QuizOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  icon: string;
}

export interface QuizStepDef {
  id: "shoppingFor" | "experience" | "interests" | "style" | "budget" | "features";
  title: string;
  subtitle: string;
  multiple: boolean;
  options: QuizOption[];
}

export const quizSteps: QuizStepDef[] = [
  {
    id: "shoppingFor",
    title: "Kinek keresel terméket?",
    subtitle: "Nincs rossz válasz – csak segítünk pontosabban ajánlani.",
    multiple: false,
    options: [
      { value: "self", label: "Magamnak", icon: "🌸", description: "Saját élményhez keresek valamit" },
      { value: "partner", label: "Páromnak", icon: "💝", description: "Meglepetés vagy figyelmesség a páromnak" },
      { value: "together", label: "Közösen használnánk", icon: "💞", description: "Páros élményekhez" },
      { value: "gift", label: "Ajándékba keresek", icon: "🎁", description: "Barátnak, lánybúcsúra, alkalomra" },
      { value: "browsing", label: "Nem tudom, csak nézelődöm", icon: "👀", description: "Inspirációt gyűjtök" },
    ] satisfies QuizOption<ShoppingFor>[],
  },
  {
    id: "experience",
    title: "Mennyi tapasztalatod van?",
    subtitle: "Ez segít eldönteni, milyen szintű termékeket mutassunk.",
    multiple: false,
    options: [
      { value: "beginner", label: "Teljesen kezdő vagyok", icon: "🌱", description: "Első vásárlás, óvatosan indulnék" },
      { value: "some-experience", label: "Van már tapasztalatom", icon: "🌿", description: "Nem az első termékem lenne" },
      { value: "advanced", label: "Haladó termékeket keresek", icon: "🌳", description: "Ismerem, mit szeretek" },
      { value: "premium-seeker", label: "Prémium élményt keresek", icon: "💎", description: "A minőség a legfontosabb" },
      { value: "discreet-simple", label: "Diszkrét, egyszerű terméket szeretnék", icon: "🤍", description: "Semmi extravagáns" },
    ] satisfies QuizOption<QuizExperience>[],
  },
  {
    id: "interests",
    title: "Mi érdekel leginkább?",
    subtitle: "Több lehetőséget is választhatsz.",
    multiple: true,
    options: [
      { value: "vibrator", label: "Vibrátor", icon: "✨" },
      { value: "dildo", label: "Műpénisz", icon: "◆" },
      { value: "male-toy", label: "Férfi játékszer", icon: "▲" },
      { value: "couples", label: "Páros termék", icon: "❤" },
      { value: "lubricant", label: "Síkosító", icon: "💧" },
      { value: "lingerie", label: "Fehérnemű / harisnya", icon: "🎀" },
      { value: "bdsm", label: "BDSM kiegészítő", icon: "🖤" },
      { value: "gift-box", label: "Ajándékcsomag", icon: "🎁" },
      { value: "surprise-me", label: "Nem tudom, ajánljatok", icon: "🔮" },
    ] satisfies QuizOption<ProductInterest>[],
  },
  {
    id: "style",
    title: "Milyen stílus áll hozzád közel?",
    subtitle: "A megjelenés is számít – válaszd, ami rád jellemző.",
    multiple: false,
    options: [
      { value: "elegant-premium", label: "Elegáns és prémium", icon: "🥂" },
      { value: "cute", label: "Cuki / csajos", icon: "🌷" },
      { value: "minimal-discreet", label: "Minimalista és diszkrét", icon: "◻" },
      { value: "bold", label: "Merészebb", icon: "🔥" },
      { value: "classic", label: "Klasszikus", icon: "🕰" },
      { value: "value", label: "Ár-érték arányban jó", icon: "⚖" },
    ] satisfies QuizOption<StylePreference>[],
  },
  {
    id: "budget",
    title: "Milyen kerettel tervezel?",
    subtitle: "Minden kategóriában van kiváló választás – ársávtól függetlenül.",
    multiple: false,
    options: [
      { value: "budget", label: "Pénztárcabarát", icon: "🪙", description: "kb. 10 000 Ft alatt" },
      { value: "value", label: "Ár-érték bajnok", icon: "🏆", description: "kb. 10–20 000 Ft" },
      { value: "premium", label: "Prémium", icon: "💎", description: "kb. 20–50 000 Ft" },
      { value: "luxury", label: "Luxus", icon: "👑", description: "50 000 Ft felett" },
      { value: "mixed", label: "Vegyesen ajánlhatsz", icon: "🎨", description: "Az ár másodlagos" },
    ] satisfies QuizOption<BudgetPreference>[],
  },
  {
    id: "features",
    title: "Mi fontos számodra?",
    subtitle: "Több lehetőséget is bejelölhetsz.",
    multiple: true,
    options: [
      { value: "quiet", label: "Halk működés", icon: "🤫" },
      { value: "waterproof", label: "Vízálló", icon: "💦" },
      { value: "rechargeable", label: "Újratölthető", icon: "🔋" },
      { value: "compact", label: "Kicsi és diszkrét", icon: "🤏" },
      { value: "body-safe", label: "Testbarát anyag", icon: "🌿" },
      { value: "easy-clean", label: "Könnyen tisztítható", icon: "🫧" },
      { value: "beginner-friendly", label: "Kezdőbarát", icon: "🌱" },
      { value: "couples-friendly", label: "Pároknak is jó", icon: "💞" },
      { value: "giftable", label: "Ajándéknak is alkalmas", icon: "🎁" },
    ] satisfies QuizOption<FeaturePreference>[],
  },
];
