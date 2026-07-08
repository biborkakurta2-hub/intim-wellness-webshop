import type { Brand } from "@/types/product";

/**
 * Development brands. Most are fictional placeholders; real brands (e.g.
 * Lovetoy) can be added here as the catalogue is populated with licensed
 * product data.
 */
export const brands: Brand[] = [
  { slug: "lovetoy", name: "Lovetoy", tagline: "Valósághű élmények, elérhető áron" },
  { slug: "aurelle", name: "Aurelle", tagline: "Skandináv minimalizmus, prémium szilikon" },
  { slug: "noir-atelier", name: "Noir Atelier", tagline: "Elegáns BDSM és fetish kollekciók" },
  { slug: "velvet-muse", name: "Velvet Muse", tagline: "Editorial fehérnemű és harisnya" },
  { slug: "lumea", name: "Lumea", tagline: "Intim wellness és ápolás" },
  { slug: "duo-and-co", name: "Duo & Co.", tagline: "Páros élmények specialistája" },
  { slug: "terra-intima", name: "Terra Intima", tagline: "Vegán, illatmentes síkosítók" },
  { slug: "monsieur", name: "Monsieur", tagline: "Diszkrét férfi wellness" },
  { slug: "rose-rituals", name: "Rosé Rituals", tagline: "Masszázs és rituálék" },
  { slug: "pureform", name: "PureForm", tagline: "Testbarát alapdarabok korrekt áron" },
  { slug: "casa-plaisir", name: "Casa Plaisir", tagline: "Luxus ajándékdobozok" },
];

export const brandMap = new Map(brands.map((b) => [b.slug, b]));
