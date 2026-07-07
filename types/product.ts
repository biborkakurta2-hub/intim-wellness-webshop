/**
 * Central product domain types. The runtime app reads typed seed data from
 * `lib/data`, while `prisma/schema.prisma` mirrors this shape for a real
 * PostgreSQL/Supabase deployment.
 */

export type CategorySlug =
  | "vibratorok"
  | "mupeniszek"
  | "ferfi-jatekszerek"
  | "paros-jatekok"
  | "sikositok"
  | "ovszerek"
  | "fehernemuk"
  | "harisnyak"
  | "szerepjatek"
  | "bdsm"
  | "analis-jatekok"
  | "masszazsolajok"
  | "tisztitok"
  | "ajandekcsomagok"
  | "intim-wellness"
  | "party-aroma"; // sensitive category, disabled by default

export type Audience = "women" | "men" | "couples" | "unisex";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export type PowerType =
  | "rechargeable"
  | "battery"
  | "manual"
  | "none";

export type LubricantType = "water-based" | "silicone-based" | "hybrid" | "oil-based";

export interface Product {
  id: string;
  brand: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  /** Price in HUF. */
  price: number;
  /** Original price in HUF when discounted. */
  compareAtPrice?: number;
  category: CategorySlug;
  audience: Audience;
  experienceLevel: ExperienceLevel;
  material: string;
  bodySafe: boolean;
  waterproof: boolean;
  rechargeable: boolean;
  quiet: boolean;
  appControlled: boolean;
  beginnerFriendly: boolean;
  premium: boolean;
  luxury: boolean;
  discreet: boolean;
  /** Which lubricant types are safe to use with the product. */
  lubricantCompatible: LubricantType[];
  /** For lubricants: the lubricant's own type. */
  lubricantType?: LubricantType;
  vegan?: boolean;
  fragranceFree?: boolean;
  size: string;
  color: string;
  powerType: PowerType;
  includedItems: string[];
  cleaningInstructions: string;
  safetyNotes: string;
  imageUrls: string[];
  stock: number;
  /** 0–5 average rating. */
  rating: number;
  reviewCount: number;
  /** 0–100, used by the recommendation engine. */
  popularityScore: number;
  /** 0–100 price/value score, used by the recommendation engine. */
  valueScore: number;
  isBestseller: boolean;
  isNew: boolean;
  isRecommended: boolean;
  /** Sensitive (chemical/aroma) products stay hidden until an admin enables the category. */
  isSensitiveCategory: boolean;
  isEnabled: boolean;
  /** Slugs of products that pair well with this one. */
  pairsWellWith: string[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Short marketing tagline shown on cards. */
  tagline: string;
  /** Longer intro paragraph for the category landing page. */
  intro: string;
  /** Educational blurb shown on the category page. */
  education: { title: string; body: string };
  audienceHint?: Audience;
  isSensitive: boolean;
  /** Tailwind gradient classes used by placeholder art. */
  gradient: string;
  icon: string;
}

export interface Brand {
  slug: string;
  name: string;
  tagline: string;
}
