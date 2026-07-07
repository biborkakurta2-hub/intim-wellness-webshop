"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { computeCartTotals, useCart } from "@/lib/cart/store";
import { formatPrice, shopConfig, type ShippingMethodId } from "@/lib/config";
import { Button, buttonClasses } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/Icon";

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
      <div className="mx-auto max-w-lg rounded-2xl border border-noir-900/8 bg-champagne-50 p-10 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-noir-900/10 text-noir-400">
          <Icon name="bag" size={26} />
        </span>
        <h1 className="mt-4 font-display text-2xl text-noir-900">A kosarad üres</h1>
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
        <section className="rounded-2xl border border-noir-900/8 bg-champagne-50 p-6">
          <h2 className="font-display text-lg text-noir-900">1. Elérhetőség</h2>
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
          <p className="mt-3 flex items-center gap-1.5 text-xs text-noir-500">
            <Icon name="lock" size={14} />
            Adataidat bizalmasan kezeljük, csak a rendelés teljesítéséhez használjuk.
          </p>
        </section>

        {/* Shipping */}
        <section className="rounded-2xl border border-noir-900/8 bg-champagne-50 p-6">
          <h2 className="font-display text-lg text-noir-900">2. Szállítás</h2>
          <div className="mt-4 space-y-2">
            {shopConfig.shipping.methods.map((item) => (
              <label
                key={item.id}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors ${
                  shippingMethod === item.id
                    ? "border-noir-900 bg-champagne-100"
                    : "border-noir-900/10 hover:border-noir-300"
                }`}
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === item.id}
                    onChange={() => setShippingMethod(item.id)}
                    className="accent-noir-900"
                  />
                  <span>
                    <span className="block font-medium text-noir-900">{item.name}</span>
                    <span className="text-xs text-noir-500">{item.eta}</span>
                  </span>
                </span>
                <span className="font-medium text-noir-900">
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
              className="h-4 w-4 rounded accent-noir-900"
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

          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-noir-900/8 bg-champagne-100/60 px-4 py-3 text-sm text-noir-700">
            <Icon name="package" size={18} className="mt-px shrink-0 text-plum-600" />
            <span>
              <strong className="font-medium text-noir-900">
                Diszkrét csomagolás alapértelmezetten.
              </strong>{" "}
              Semleges doboz, jelöletlen tartalom, feladóként „
              {shopConfig.shipping.senderName}” szerepel.
            </span>
          </div>
        </section>

        {/* Payment placeholder */}
        <section className="rounded-2xl border border-noir-900/8 bg-champagne-50 p-6">
          <h2 className="font-display text-lg text-noir-900">3. Fizetés</h2>
          <div className="mt-4 rounded-2xl border-2 border-dashed border-noir-200 p-5 text-center">
            <Icon name="lock" size={20} className="mx-auto text-noir-400" />
            <p className="mt-2 text-sm font-medium text-noir-800">Demó fizetési integráció</p>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-noir-500">
              Éles környezetben itt jelenik meg a Stripe kártyás fizetés – az
              integráció úgy készült, hogy magyar szolgáltatók (Barion, SimplePay)
              később bővítményként hozzáadhatók legyenek.
            </p>
            <div className="mt-3 flex justify-center gap-2 text-xs text-noir-400">
              <span className="rounded-lg border border-noir-900/10 px-2.5 py-1">Stripe (demó)</span>
              <span className="rounded-lg border border-noir-900/10 px-2.5 py-1">Barion – hamarosan</span>
              <span className="rounded-lg border border-noir-900/10 px-2.5 py-1">SimplePay – hamarosan</span>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-noir-500">
            <Icon name="lock" size={14} />
            A bankszámlakivonaton semleges megnevezés jelenik meg.
          </p>
        </section>
      </div>

      {/* Order summary */}
      <aside>
        <div className="sticky top-20 rounded-2xl border border-noir-900/8 bg-champagne-100/50 p-6">
          <h2 className="font-display text-lg text-noir-900">Rendelésed</h2>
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
          <div className="mt-4 border-t border-noir-900/8 pt-4">
            {couponCode ? (
              <div className="flex items-center justify-between text-sm">
                <Badge variant="success"><Icon name="check" size={13} /> {couponCode}</Badge>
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
                {couponError && <p className="mt-1.5 text-xs text-burgundy-700">{couponError}</p>}
              </>
            )}
          </div>

          <div className="mt-4 space-y-1.5 border-t border-noir-900/8 pt-4 text-sm">
            <div className="flex justify-between text-noir-600">
              <span>Részösszeg</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </div>
            {totals.bundleDiscount > 0 && (
              <div className="flex justify-between font-medium text-plum-700">
                <span>Csomagkedvezmény (−{totals.bundlePercent}%)</span>
                <span>−{formatPrice(totals.bundleDiscount)}</span>
              </div>
            )}
            {totals.couponDiscount > 0 && (
              <div className="flex justify-between font-medium text-plum-700">
                <span>Kupon (−{totals.couponPercent}%)</span>
                <span>−{formatPrice(totals.couponDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-noir-600">
              <span>Szállítás ({method.name})</span>
              <span>{shippingFee === 0 ? "Ingyenes" : formatPrice(shippingFee)}</span>
            </div>
            <div className="flex justify-between border-t border-noir-900/8 pt-2 font-display text-lg text-noir-900">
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
