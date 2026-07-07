"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { computeCartTotals, useCart } from "@/lib/cart/store";
import { formatPrice, shopConfig, type ShippingMethodId } from "@/lib/config";
import { Button, buttonClasses } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/**
 * Mock checkout flow. The payment step is a placeholder wired for a Stripe
 * demo integration; the provider abstraction leaves room for Hungarian
 * providers (Barion, SimplePay) later – see lib/payments/README notes.
 */
export function CheckoutForm() {
  const router = useRouter();
  const { lines, couponCode, hasFullQuizBundle, applyCoupon, clearCoupon, clear } = useCart();
  const [shippingMethod, setShippingMethod] = useState<ShippingMethodId>("home");
  const [billingSame, setBillingSame] = useState(true);
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const totals = computeCartTotals(lines, couponCode, hasFullQuizBundle);
  const method = shopConfig.shipping.methods.find((item) => item.id === shippingMethod)!;
  const shippingFee = totals.shippingEstimate === 0 ? 0 : method.price;
  const grandTotal = totals.subtotal - totals.bundleDiscount - totals.couponDiscount + shippingFee;

  const tryCoupon = () => {
    setCouponError(null);
    if (!applyCoupon(couponInput)) {
      setCouponError("Ez a kuponkód nem érvényes.");
    } else {
      setCouponInput("");
    }
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    // Demo: a real implementation creates an Order row + payment intent here.
    window.setTimeout(() => {
      clear();
      router.push("/penztar/siker");
    }, 900);
  };

  if (lines.length === 0) {
    return (
      <div className="glass mx-auto max-w-lg rounded-4xl p-10 text-center">
        <span aria-hidden className="text-4xl">🛍</span>
        <h1 className="mt-3 font-display text-2xl font-semibold text-plum-950">
          A kosarad üres
        </h1>
        <p className="mt-2 text-sm text-noir-500">
          Nézz körül a termékeink között, vagy kérj személyre szabott ajánlást.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/termekek" className={buttonClasses("primary")}>
            Termékek böngészése
          </Link>
          <Link href="/kviz" className={buttonClasses("outline")}>
            Ajánló kvíz
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="space-y-8">
        {/* Contact */}
        <section className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
          <h2 className="font-display text-lg font-semibold text-plum-950">1. Elérhetőség</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="email">E-mail cím *</Label>
              <Input id="email" type="email" required placeholder="te@example.hu" autoComplete="email" />
            </div>
            <div>
              <Label htmlFor="phone">Telefonszám *</Label>
              <Input id="phone" type="tel" required placeholder="+36 30 123 4567" autoComplete="tel" />
            </div>
          </div>
          <p className="mt-3 text-xs text-noir-500">
            🔒 Adataidat bizalmasan kezeljük, csak a rendelés teljesítéséhez használjuk.
          </p>
        </section>

        {/* Shipping */}
        <section className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
          <h2 className="font-display text-lg font-semibold text-plum-950">2. Szállítás</h2>
          <div className="mt-4 space-y-2">
            {shopConfig.shipping.methods.map((item) => (
              <label
                key={item.id}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors ${
                  shippingMethod === item.id
                    ? "border-plum-500 bg-plum-50"
                    : "border-plum-100 hover:border-plum-300"
                }`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === item.id}
                    onChange={() => setShippingMethod(item.id)}
                    className="accent-plum-700"
                  />
                  <span>
                    <span className="block font-medium text-noir-900">{item.name}</span>
                    <span className="text-xs text-noir-500">{item.eta}</span>
                  </span>
                </span>
                <span className="font-semibold text-plum-900">
                  {totals.shippingEstimate === 0 ? "Ingyenes" : formatPrice(item.price)}
                </span>
              </label>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Teljes név *</Label>
              <Input id="name" required autoComplete="name" />
            </div>
            <div>
              <Label htmlFor="zip">Irányítószám *</Label>
              <Input id="zip" required inputMode="numeric" autoComplete="postal-code" />
            </div>
            <div>
              <Label htmlFor="city">Város *</Label>
              <Input id="city" required autoComplete="address-level2" />
            </div>
            <div>
              <Label htmlFor="address">Utca, házszám *</Label>
              <Input id="address" required autoComplete="street-address" />
            </div>
          </div>

          <label className="mt-4 flex items-center gap-2 text-sm text-noir-700">
            <input
              type="checkbox"
              checked={billingSame}
              onChange={(event) => setBillingSame(event.target.checked)}
              className="h-4 w-4 rounded accent-plum-700"
            />
            A számlázási cím megegyezik a szállítási címmel
          </label>
          {!billingSame && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="billing-name">Számlázási név *</Label>
                <Input id="billing-name" required />
              </div>
              <div>
                <Label htmlFor="billing-zip">Irányítószám *</Label>
                <Input id="billing-zip" required inputMode="numeric" />
              </div>
              <div>
                <Label htmlFor="billing-city">Város *</Label>
                <Input id="billing-city" required />
              </div>
              <div>
                <Label htmlFor="billing-address">Utca, házszám *</Label>
                <Input id="billing-address" required />
              </div>
            </div>
          )}

          <div className="mt-4 rounded-2xl bg-plum-50 px-4 py-3 text-sm text-plum-900">
            📦 <strong>Diszkrét csomagolás – alapértelmezetten.</strong> Semleges
            doboz, jelöletlen tartalom, feladóként „{shopConfig.shipping.senderName}”
            szerepel.
          </div>
        </section>

        {/* Payment placeholder */}
        <section className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-plum-100/60">
          <h2 className="font-display text-lg font-semibold text-plum-950">3. Fizetés</h2>
          <div className="mt-4 rounded-2xl border-2 border-dashed border-plum-200 p-5 text-center">
            <p className="text-sm font-medium text-noir-800">💳 Demó fizetési integráció</p>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-noir-500">
              Éles környezetben itt jelenik meg a Stripe kártyás fizetés – az
              integráció úgy készült, hogy magyar szolgáltatók (Barion, SimplePay)
              később bővítményként hozzáadhatók legyenek.
            </p>
            <div className="mt-3 flex justify-center gap-2 text-xs text-noir-400">
              <span className="rounded-lg border border-plum-100 px-2.5 py-1">Stripe (demó)</span>
              <span className="rounded-lg border border-plum-100 px-2.5 py-1">Barion – hamarosan</span>
              <span className="rounded-lg border border-plum-100 px-2.5 py-1">SimplePay – hamarosan</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-noir-500">
            🔒 A bankszámlakivonaton semleges megnevezés jelenik meg.
          </p>
        </section>
      </div>

      {/* Order summary */}
      <aside>
        <div className="glass sticky top-20 rounded-3xl p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-plum-950">Rendelésed</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {lines.map((line) => (
              <li key={line.slug} className="flex justify-between gap-3">
                <span className="text-noir-700">
                  {line.name} <span className="text-noir-400">×{line.quantity}</span>
                </span>
                <span className="whitespace-nowrap font-medium text-noir-900">
                  {formatPrice(line.price * line.quantity)}
                </span>
              </li>
            ))}
          </ul>

          {/* Coupon */}
          <div className="mt-4 border-t border-plum-100 pt-4">
            {couponCode ? (
              <div className="flex items-center justify-between text-sm">
                <Badge variant="success">✓ {couponCode}</Badge>
                <button
                  type="button"
                  onClick={clearCoupon}
                  className="text-xs text-noir-500 underline-offset-2 hover:underline"
                >
                  Eltávolítás
                </button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <Input
                    value={couponInput}
                    onChange={(event) => setCouponInput(event.target.value)}
                    placeholder="Kuponkód"
                    aria-label="Kuponkód"
                    className="rounded-full"
                  />
                  <Button variant="outline" size="sm" onClick={tryCoupon}>
                    Beváltás
                  </Button>
                </div>
                {couponError && <p className="mt-1.5 text-xs text-rose-700">{couponError}</p>}
              </>
            )}
          </div>

          <div className="mt-4 space-y-1.5 border-t border-plum-100 pt-4 text-sm">
            <div className="flex justify-between text-noir-600">
              <span>Részösszeg</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </div>
            {totals.bundleDiscount > 0 && (
              <div className="flex justify-between font-medium text-emerald-700">
                <span>Csomagkedvezmény (−{totals.bundlePercent}%)</span>
                <span>−{formatPrice(totals.bundleDiscount)}</span>
              </div>
            )}
            {totals.couponDiscount > 0 && (
              <div className="flex justify-between font-medium text-emerald-700">
                <span>Kupon (−{totals.couponPercent}%)</span>
                <span>−{formatPrice(totals.couponDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-noir-600">
              <span>Szállítás ({method.name})</span>
              <span>{shippingFee === 0 ? "Ingyenes" : formatPrice(shippingFee)}</span>
            </div>
            <div className="flex justify-between border-t border-plum-100 pt-2 text-lg font-semibold text-plum-950">
              <span>Fizetendő</span>
              <span>{formatPrice(grandTotal)}</span>
            </div>
          </div>

          <Button type="submit" size="lg" className="mt-5 w-full" disabled={submitting}>
            {submitting ? "Feldolgozás…" : "Megrendelem"}
          </Button>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-noir-400">
            A „Megrendelem” gombbal elfogadod az{" "}
            <Link href="/aszf" className="underline">ÁSZF-et</Link> és az{" "}
            <Link href="/adatvedelem" className="underline">adatkezelési tájékoztatót</Link>.
          </p>
        </div>
      </aside>
    </form>
  );
}
