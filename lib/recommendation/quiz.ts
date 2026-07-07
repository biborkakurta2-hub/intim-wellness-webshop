import type {
  BudgetPreference,
  FeaturePreference,
  ProductInterest,
  QuizExperience,
  ShoppingFor,
  StylePreference,
} from "@/types/quiz";

/**
 * Product-finder step definitions – kept as data so the admin "quiz rules"
 * screen can later edit copy/weights without touching component code.
 *
 * Options are intentionally icon-free: the finder reads as a calm, professional
 * questionnaire rather than a playful quiz.
 */

export interface QuizOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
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
    subtitle: "Nincs rossz válasz – ez csak segít pontosabban ajánlani.",
    multiple: false,
    options: [
      { value: "self", label: "Magamnak", description: "Saját élményhez keresek valamit" },
      { value: "partner", label: "Páromnak", description: "Figyelmesség vagy meglepetés a páromnak" },
      { value: "together", label: "Közösen használnánk", description: "Páros élményekhez" },
      { value: "gift", label: "Ajándékba", description: "Alkalomra, barátnak" },
      { value: "browsing", label: "Csak tájékozódom", description: "Inspirációt gyűjtök" },
    ] satisfies QuizOption<ShoppingFor>[],
  },
  {
    id: "experience",
    title: "Mennyi tapasztalatod van?",
    subtitle: "Ez segít eldönteni, milyen szintű termékeket mutassunk.",
    multiple: false,
    options: [
      { value: "beginner", label: "Kezdő vagyok", description: "Első vásárlás, óvatosan indulnék" },
      { value: "some-experience", label: "Van tapasztalatom", description: "Nem az első termékem lenne" },
      { value: "advanced", label: "Haladó termékeket keresek", description: "Tudom, mit szeretek" },
      { value: "premium-seeker", label: "Prémium élményt keresek", description: "A minőség a legfontosabb" },
      { value: "discreet-simple", label: "Diszkrét, egyszerű terméket", description: "Semmi túlzás" },
    ] satisfies QuizOption<QuizExperience>[],
  },
  {
    id: "interests",
    title: "Mi érdekel leginkább?",
    subtitle: "Több lehetőséget is választhatsz.",
    multiple: true,
    options: [
      { value: "vibrator", label: "Vibrátor" },
      { value: "dildo", label: "Műpénisz" },
      { value: "male-toy", label: "Férfi termékek" },
      { value: "couples", label: "Páros termékek" },
      { value: "lubricant", label: "Síkosító" },
      { value: "lingerie", label: "Fehérnemű / harisnya" },
      { value: "bdsm", label: "BDSM kiegészítők" },
      { value: "gift-box", label: "Ajándékcsomag" },
      { value: "surprise-me", label: "Nem tudom, ajánljatok" },
    ] satisfies QuizOption<ProductInterest>[],
  },
  {
    id: "style",
    title: "Milyen stílus áll hozzád közel?",
    subtitle: "A megjelenés is számít – válaszd, ami rád jellemző.",
    multiple: false,
    options: [
      { value: "elegant-premium", label: "Elegáns és prémium" },
      { value: "cute", label: "Lágy és letisztult" },
      { value: "minimal-discreet", label: "Minimalista és diszkrét" },
      { value: "bold", label: "Merészebb" },
      { value: "classic", label: "Klasszikus" },
      { value: "value", label: "Jó ár-érték arány" },
    ] satisfies QuizOption<StylePreference>[],
  },
  {
    id: "budget",
    title: "Milyen kerettel tervezel?",
    subtitle: "Minden ársávban van kiváló választás.",
    multiple: false,
    options: [
      { value: "budget", label: "Pénztárcabarát", description: "kb. 10 000 Ft alatt" },
      { value: "value", label: "Ár-érték", description: "kb. 10–20 000 Ft" },
      { value: "premium", label: "Prémium", description: "kb. 20–50 000 Ft" },
      { value: "luxury", label: "Luxus", description: "50 000 Ft felett" },
      { value: "mixed", label: "Vegyesen ajánlhatsz", description: "Az ár másodlagos" },
    ] satisfies QuizOption<BudgetPreference>[],
  },
  {
    id: "features",
    title: "Mi fontos számodra?",
    subtitle: "Több lehetőséget is bejelölhetsz.",
    multiple: true,
    options: [
      { value: "quiet", label: "Halk működés" },
      { value: "waterproof", label: "Vízálló" },
      { value: "rechargeable", label: "Újratölthető" },
      { value: "compact", label: "Kicsi és diszkrét" },
      { value: "body-safe", label: "Testbarát anyag" },
      { value: "easy-clean", label: "Könnyen tisztítható" },
      { value: "beginner-friendly", label: "Kezdőbarát" },
      { value: "couples-friendly", label: "Pároknak is jó" },
      { value: "giftable", label: "Ajándéknak is alkalmas" },
    ] satisfies QuizOption<FeaturePreference>[],
  },
];
