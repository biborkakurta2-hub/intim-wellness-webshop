import type { Brand } from "@/types/product";

/** Fictional development brands – replace with real brands at import time. */
export const brands: Brand[] = [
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
