import type { Metadata } from "next";
import { CheckoutForm } from "@/components/shop/CheckoutForm";

export const metadata: Metadata = {
  title: "Pénztár",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-plum-950">Pénztár</h1>
        <p className="mt-2 text-sm text-noir-500">
          Bizalmas rendelés, diszkrét csomagolás, biztonságos fizetés.
        </p>
      </header>
      <CheckoutForm />
    </div>
  );
}
