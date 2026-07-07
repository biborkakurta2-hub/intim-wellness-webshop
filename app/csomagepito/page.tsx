import type { Metadata } from "next";
import { BundleBuilder } from "@/components/bundle/BundleBuilder";

export const metadata: Metadata = {
  title: "Csomagépítő – Állítsd össze a saját szetted",
  description:
    "Építs saját intim wellness csomagot: kezdő, páros, prémium vagy ajándék szettet. Minél több terméket választasz, annál nagyobb a kedvezmény.",
};

export default function BundleBuilderPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <header className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-plum-500">
          Csomagépítő
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-plum-950 sm:text-4xl">
          Állítsd össze a saját szetted
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-noir-500">
          Válassz sablont, töltsd fel a lépéseket, és a kedvezmény automatikusan
          érvényesül: 2 termék −5%, 3 termék −8%, 4 vagy több −12%.
        </p>
      </header>
      <BundleBuilder />
    </div>
  );
}
