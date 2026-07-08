# Termékképek

Ide másold a termékfotókat (jogtiszta, saját vagy engedélyezett képeket).

Ajánlott: négyzetes (1:1) arány, legalább 800×800 px, JPG vagy WEBP, max ~300 KB.

## Használat

1. Másold a fájlt ebbe a mappába, pl. `lovetoy-21cm.jpg`.
2. A `lib/data/products.ts` fájlban a termék `imageUrls` mezőjébe írd be az
   elérési utat (a `/public` NÉLKÜL), pl.:

   imageUrls: ["/products/lovetoy-21cm.jpg"],

   Több kép is megadható – az első lesz a fő kép, a többi a galériában jelenik meg:

   imageUrls: ["/products/lovetoy-21cm-1.jpg", "/products/lovetoy-21cm-2.jpg"],

Ha nincs kép megadva, a webshop a letisztult helyőrző ikont mutatja.
