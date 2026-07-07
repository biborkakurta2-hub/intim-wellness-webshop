import type { Audience, CategorySlug, ExperienceLevel, Product } from "@/types/product";
import type {
  BudgetPreference,
  ProductInterest,
  QuizAnswers,
  RecommendationResult,
  ScoredProduct,
} from "@/types/quiz";
import { getVisibleProducts } from "@/lib/data/products";
import { categoryMap } from "@/lib/data/categories";

/**
 * Recommendation engine.
 *
 * Every visible product gets a 0–100 match score built from weighted
 * sub-scores. The weights are intentionally data-driven so the admin
 * dashboard can later expose them as editable "quiz rules".
 */

export const scoreWeights = {
  category: 30,
  budget: 15,
  experience: 12,
  features: 15,
  audience: 10,
  style: 6,
  popularity: 7,
  value: 5,
} as const;

const interestToCategories: Record<ProductInterest, CategorySlug[]> = {
  vibrator: ["vibratorok"],
  dildo: ["mupeniszek"],
  "male-toy": ["ferfi-jatekszerek"],
  couples: ["paros-jatekok"],
  lubricant: ["sikositok"],
  lingerie: ["fehernemuk", "harisnyak", "szerepjatek"],
  bdsm: ["bdsm"],
  "gift-box": ["ajandekcsomagok"],
  "surprise-me": [
    "vibratorok",
    "paros-jatekok",
    "ajandekcsomagok",
    "sikositok",
    "intim-wellness",
  ],
};

/** HUF bands matching the quiz budget options. */
const budgetBands: Record<Exclude<BudgetPreference, "mixed">, { min: number; max: number }> = {
  budget: { min: 0, max: 10000 },
  value: { min: 8000, max: 20000 },
  premium: { min: 18000, max: 50000 },
  luxury: { min: 40000, max: Infinity },
};

function categoryScore(product: Product, answers: QuizAnswers): number {
  const wanted = new Set(answers.interests.flatMap((i) => interestToCategories[i]));
  if (wanted.size === 0) return 0.6; // no preference – neutral
  if (wanted.has(product.category)) return 1;
  // Accessories are near-matches for most toy interests.
  const accessory = product.category === "sikositok" || product.category === "tisztitok";
  const wantsToy = answers.interests.some((i) =>
    ["vibrator", "dildo", "male-toy", "couples", "bdsm", "surprise-me"].includes(i),
  );
  if (accessory && wantsToy) return 0.55;
  return 0.1;
}

function budgetScore(product: Product, answers: QuizAnswers): number {
  if (answers.budget === "mixed") return 0.85;
  const band = budgetBands[answers.budget];
  if (product.price >= band.min && product.price <= band.max) return 1;
  // Soft falloff: being one band away is penalised, not excluded.
  const mid = band.max === Infinity ? band.min * 1.5 : (band.min + band.max) / 2;
  const distance = Math.abs(product.price - mid) / Math.max(mid, 1);
  return Math.max(0, 1 - distance * 0.8);
}

function experienceScore(product: Product, answers: QuizAnswers): number {
  const map: Record<QuizAnswers["experience"], ExperienceLevel> = {
    beginner: "beginner",
    "some-experience": "intermediate",
    advanced: "advanced",
    "premium-seeker": "intermediate",
    "discreet-simple": "beginner",
  };
  const target = map[answers.experience];
  if (product.experienceLevel === target) return 1;
  // Beginners should never be pushed to advanced products.
  if (target === "beginner" && product.experienceLevel === "advanced") return 0.1;
  if (target === "beginner" && product.beginnerFriendly) return 0.9;
  return 0.6;
}

function featureScore(product: Product, answers: QuizAnswers): number {
  if (answers.features.length === 0) return 0.7;
  let hits = 0;
  for (const f of answers.features) {
    const ok =
      (f === "quiet" && product.quiet) ||
      (f === "waterproof" && product.waterproof) ||
      (f === "rechargeable" && product.rechargeable) ||
      (f === "compact" && product.discreet) ||
      (f === "body-safe" && product.bodySafe) ||
      (f === "easy-clean" && (product.waterproof || product.material.includes("szilikon") || product.material.includes("üveg"))) ||
      (f === "beginner-friendly" && product.beginnerFriendly) ||
      (f === "couples-friendly" && (product.audience === "couples" || product.audience === "unisex")) ||
      (f === "giftable" && (product.category === "ajandekcsomagok" || product.premium || product.isBestseller));
    if (ok) hits += 1;
  }
  return hits / answers.features.length;
}

function audienceScore(product: Product, answers: QuizAnswers): number {
  const target: Audience =
    answers.shoppingFor === "together" ? "couples" : "unisex";
  if (answers.shoppingFor === "together") {
    if (product.audience === "couples") return 1;
    if (product.audience === "unisex") return 0.8;
    return 0.45;
  }
  // Solo/gift shoppers: unisex and the interest-implied audience both fine.
  if (product.audience === target) return 0.9;
  return 0.75;
}

function styleScore(product: Product, answers: QuizAnswers): number {
  switch (answers.style) {
    case "elegant-premium":
      return product.premium || product.luxury ? 1 : 0.55;
    case "minimal-discreet":
      return product.discreet && !product.luxury ? 1 : 0.5;
    case "value":
      return product.valueScore >= 80 ? 1 : product.valueScore / 100;
    case "bold":
      return product.experienceLevel !== "beginner" || product.category === "bdsm" ? 0.95 : 0.6;
    case "cute":
      return product.beginnerFriendly ? 0.95 : 0.6;
    case "classic":
      return 0.8;
  }
}

/** Compose the weighted 0–100 match score with human-readable reasons. */
export function scoreProduct(product: Product, answers: QuizAnswers): ScoredProduct {
  const parts = {
    category: categoryScore(product, answers),
    budget: budgetScore(product, answers),
    experience: experienceScore(product, answers),
    features: featureScore(product, answers),
    audience: audienceScore(product, answers),
    style: styleScore(product, answers),
    popularity: product.popularityScore / 100,
    value: product.valueScore / 100,
  };

  let total = 0;
  for (const key of Object.keys(scoreWeights) as (keyof typeof scoreWeights)[]) {
    total += parts[key] * scoreWeights[key];
  }

  const reasons: string[] = [];
  if (parts.category >= 1) reasons.push("pont abból a kategóriából, ami érdekel");
  if (parts.budget >= 1) reasons.push("beleillik a keretedbe");
  if (product.beginnerFriendly && (answers.experience === "beginner" || answers.experience === "discreet-simple"))
    reasons.push("kezdőbarát");
  if (product.quiet && answers.features.includes("quiet")) reasons.push("halk működésű");
  if (product.waterproof && answers.features.includes("waterproof")) reasons.push("vízálló");
  if (product.rechargeable && answers.features.includes("rechargeable")) reasons.push("újratölthető");
  if (product.bodySafe && answers.features.includes("body-safe")) reasons.push("testbarát anyagból készült");
  if (product.discreet && answers.features.includes("compact")) reasons.push("diszkrét és kompakt");
  if ((product.premium || product.luxury) && (answers.style === "elegant-premium" || answers.experience === "premium-seeker"))
    reasons.push("prémium kivitelű");
  if (product.isBestseller) reasons.push("vásárlóink egyik kedvence");
  if (reasons.length === 0) reasons.push("jó ár-érték arányú, megbízható választás");

  return {
    productSlug: product.slug,
    matchScore: Math.round(Math.min(100, Math.max(0, total))),
    reasons: reasons.slice(0, 4),
  };
}

const experienceLabel: Record<QuizAnswers["experience"], string> = {
  beginner: "kezdő",
  "some-experience": "tapasztalt",
  advanced: "haladó",
  "premium-seeker": "prémium élményt kereső",
  "discreet-simple": "diszkréciót kedvelő",
};

const shoppingForLabel: Record<QuizAnswers["shoppingFor"], string> = {
  self: "magadnak vásárolsz",
  partner: "a párodnak keresel meglepetést",
  together: "közös élményekhez válogatsz",
  gift: "ajándékot keresel",
  browsing: "még csak nézelődsz",
};

/** Build the full recommendation page payload from the quiz answers. */
export function buildRecommendation(answers: QuizAnswers): RecommendationResult {
  const pool = getVisibleProducts().filter((prod) => prod.stock > 0);
  const scored = pool
    .map((prod) => ({ product: prod, scored: scoreProduct(prod, answers) }))
    .sort((a, b) => b.scored.matchScore - a.scored.matchScore);

  // Top 5, max 2 per category so the list feels curated rather than repetitive.
  const top: ScoredProduct[] = [];
  const perCategory = new Map<string, number>();
  for (const { product, scored: sp } of scored) {
    if (product.category === "tisztitok" || product.category === "sikositok") continue;
    const count = perCategory.get(product.category) ?? 0;
    if (count >= 2) continue;
    perCategory.set(product.category, count + 1);
    top.push(sp);
    if (top.length === 5) break;
  }

  const topSlugs = new Set(top.map((t) => t.productSlug));

  // Starter kit: best matching beginner gift box not already in the top list.
  const starterKit = scored.find(
    ({ product }) =>
      product.category === "ajandekcsomagok" &&
      product.beginnerFriendly &&
      !topSlugs.has(product.slug),
  )?.scored;

  // Add-ons: lubricant + toy cleaner + storage, lingerie if relevant.
  const addOns: ScoredProduct[] = [];
  const addOnPick = (predicate: (prod: Product) => boolean) => {
    const hit = scored.find(
      ({ product }) =>
        predicate(product) &&
        !topSlugs.has(product.slug) &&
        !addOns.some((a) => a.productSlug === product.slug),
    );
    if (hit) addOns.push(hit.scored);
  };
  addOnPick((prod) => prod.category === "sikositok");
  addOnPick((prod) => prod.category === "tisztitok" && prod.slug.includes("spray"));
  addOnPick((prod) => prod.category === "tisztitok" && prod.slug.includes("tarolotasak"));
  if (answers.interests.includes("lingerie")) {
    addOnPick((prod) => prod.category === "fehernemuk" || prod.category === "harisnyak");
  }

  const wantedCategories = answers.interests.flatMap((i) => interestToCategories[i]);
  const recommendedCategory: CategorySlug =
    wantedCategories.find((cat) => categoryMap.has(cat)) ?? "vibratorok";

  const profileSummary = `A válaszaid alapján ${shoppingForLabel[answers.shoppingFor]}, ${
    experienceLabel[answers.experience]
  } felhasználóként. Olyan termékeket válogattunk, amelyek diszkrétek, testbarát anyagból készültek, és illenek a stílusodhoz.`;

  return {
    profileSummary,
    recommendedCategory,
    audience: answers.shoppingFor === "together" ? "couples" : "unisex",
    experienceLevel:
      answers.experience === "advanced"
        ? "advanced"
        : answers.experience === "some-experience" || answers.experience === "premium-seeker"
          ? "intermediate"
          : "beginner",
    top,
    starterKit,
    addOns,
  };
}

/** Alternative suggestion for the "Másikat mutass" swap action. */
export function findAlternative(
  answers: QuizAnswers,
  replaceSlug: string,
  excludeSlugs: string[],
): ScoredProduct | undefined {
  const exclude = new Set([...excludeSlugs, replaceSlug]);
  const replaced = getVisibleProducts().find((prod) => prod.slug === replaceSlug);
  const pool = getVisibleProducts().filter(
    (prod) =>
      !exclude.has(prod.slug) &&
      prod.stock > 0 &&
      (replaced ? prod.category === replaced.category : true),
  );
  const fallbackPool = pool.length > 0
    ? pool
    : getVisibleProducts().filter((prod) => !exclude.has(prod.slug) && prod.stock > 0);
  return fallbackPool
    .map((prod) => scoreProduct(prod, answers))
    .sort((a, b) => b.matchScore - a.matchScore)[0];
}
