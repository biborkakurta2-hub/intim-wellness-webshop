import type { Audience, CategorySlug, ExperienceLevel } from "./product";

export type ShoppingFor =
  | "self"
  | "partner"
  | "together"
  | "gift"
  | "browsing";

export type QuizExperience =
  | "beginner"
  | "some-experience"
  | "advanced"
  | "premium-seeker"
  | "discreet-simple";

export type ProductInterest =
  | "vibrator"
  | "dildo"
  | "male-toy"
  | "couples"
  | "lubricant"
  | "lingerie"
  | "bdsm"
  | "gift-box"
  | "surprise-me";

export type StylePreference =
  | "elegant-premium"
  | "cute"
  | "minimal-discreet"
  | "bold"
  | "classic"
  | "value";

export type BudgetPreference =
  | "budget"
  | "value"
  | "premium"
  | "luxury"
  | "mixed";

export type FeaturePreference =
  | "quiet"
  | "waterproof"
  | "rechargeable"
  | "compact"
  | "body-safe"
  | "easy-clean"
  | "beginner-friendly"
  | "couples-friendly"
  | "giftable";

export interface QuizAnswers {
  shoppingFor: ShoppingFor;
  experience: QuizExperience;
  interests: ProductInterest[];
  style: StylePreference;
  budget: BudgetPreference;
  features: FeaturePreference[];
}

export interface ScoredProduct {
  productSlug: string;
  /** 0–100 overall match. */
  matchScore: number;
  /** Human-readable reasons feeding the "Miért ajánljuk?" copy. */
  reasons: string[];
}

export interface RecommendationResult {
  /** Short Hungarian summary of the customer profile. */
  profileSummary: string;
  recommendedCategory: CategorySlug;
  audience: Audience;
  experienceLevel: ExperienceLevel;
  top: ScoredProduct[];
  starterKit?: ScoredProduct;
  addOns: ScoredProduct[];
}
