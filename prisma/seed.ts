/**
 * Database seed script. Mirrors the typed seed data in `lib/data` into
 * PostgreSQL. This file is intentionally excluded from the Next.js build
 * (see tsconfig.json) – the demo storefront runs on static data and the
 * `@prisma/client` types below only exist after `npx prisma generate`.
 *
 * To use a real database:
 *   1. export DATABASE_URL=postgresql://...   (PostgreSQL or Supabase)
 *   2. npx prisma generate
 *   3. npx prisma migrate dev
 *   4. npx prisma db seed
 *
 * Real products can later be imported the same way (manual entry or CSV →
 * map rows to the ProductInput shape used here).
 */
import { PrismaClient, Audience, ExperienceLevel, PowerType } from "@prisma/client";
import { products } from "../lib/data/products";
import { categories } from "../lib/data/categories";
import { brands } from "../lib/data/brands";
import { shopConfig } from "../lib/config";

const prisma = new PrismaClient();

const audienceMap: Record<string, Audience> = {
  women: Audience.WOMEN,
  men: Audience.MEN,
  couples: Audience.COUPLES,
  unisex: Audience.UNISEX,
};

const levelMap: Record<string, ExperienceLevel> = {
  beginner: ExperienceLevel.BEGINNER,
  intermediate: ExperienceLevel.INTERMEDIATE,
  advanced: ExperienceLevel.ADVANCED,
};

const powerMap: Record<string, PowerType> = {
  rechargeable: PowerType.RECHARGEABLE,
  battery: PowerType.BATTERY,
  manual: PowerType.MANUAL,
  none: PowerType.NONE,
};

async function main() {
  for (const brand of brands) {
    await prisma.brand.upsert({
      where: { slug: brand.slug },
      update: { name: brand.name, tagline: brand.tagline },
      create: { slug: brand.slug, name: brand.name, tagline: brand.tagline },
    });
  }

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, tagline: category.tagline, intro: category.intro },
      create: {
        slug: category.slug,
        name: category.name,
        tagline: category.tagline,
        intro: category.intro,
        isSensitive: category.isSensitive,
        // Sensitive categories ship disabled; an admin must enable them
        // after confirming HU/EU legal compliance.
        isEnabled: !category.isSensitive,
      },
    });
  }

  const brandBySlugName = new Map(brands.map((b) => [b.name, b.slug]));

  for (const product of products) {
    const brandSlug = brandBySlugName.get(product.brand) ?? brands[0].slug;
    const brand = await prisma.brand.findUniqueOrThrow({ where: { slug: brandSlug } });
    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: product.category },
    });

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        slug: product.slug,
        name: product.name,
        description: product.description,
        shortDescription: product.shortDescription,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        brandId: brand.id,
        categoryId: category.id,
        audience: audienceMap[product.audience],
        experienceLevel: levelMap[product.experienceLevel],
        material: product.material,
        bodySafe: product.bodySafe,
        waterproof: product.waterproof,
        rechargeable: product.rechargeable,
        quiet: product.quiet,
        appControlled: product.appControlled,
        beginnerFriendly: product.beginnerFriendly,
        premium: product.premium,
        luxury: product.luxury,
        discreet: product.discreet,
        lubricantCompatible: product.lubricantCompatible,
        lubricantType: product.lubricantType,
        vegan: product.vegan ?? false,
        fragranceFree: product.fragranceFree ?? false,
        size: product.size,
        color: product.color,
        powerType: powerMap[product.powerType],
        includedItems: product.includedItems,
        cleaningInstructions: product.cleaningInstructions,
        safetyNotes: product.safetyNotes,
        imageUrls: product.imageUrls,
        stock: product.stock,
        rating: product.rating,
        reviewCount: product.reviewCount,
        popularityScore: product.popularityScore,
        valueScore: product.valueScore,
        isBestseller: product.isBestseller,
        isNew: product.isNew,
        isRecommended: product.isRecommended,
        isSensitiveCategory: product.isSensitiveCategory,
        isEnabled: product.isEnabled,
        pairsWellWith: product.pairsWellWith,
      },
    });
  }

  await prisma.storeSetting.upsert({
    where: { key: "shop" },
    update: {},
    create: { key: "shop", value: JSON.parse(JSON.stringify(shopConfig)) },
  });

  console.log(`Seeded ${brands.length} brands, ${categories.length} categories, ${products.length} products.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
