import { defineConfig } from "prisma/config";

/**
 * Prisma 7 configuration. Point DATABASE_URL at PostgreSQL or Supabase, then:
 *   npx prisma migrate dev
 *   npx prisma db seed
 */
export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL ?? "postgresql://localhost:5432/velvet",
  },
  migrations: {
    seed: "npx tsx prisma/seed.ts",
  },
});
