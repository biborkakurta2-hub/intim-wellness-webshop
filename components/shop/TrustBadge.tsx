import { cn } from "@/lib/utils";

export const trustBadges = [
  { icon: "📦", label: "Diszkrét csomagolás", detail: "Semleges doboz, jelöletlen feladó" },
  { icon: "🔞", label: "18+ biztonságos vásárlás", detail: "Felelős, jogszerű működés" },
  { icon: "🚚", label: "Gyors szállítás", detail: "1–3 munkanapon belül" },
  { icon: "🌱", label: "Kezdőbarát ajánlók", detail: "Kvíz és útmutatók segítenek" },
  { icon: "🔒", label: "Bizalmas rendelés", detail: "Semleges banki megnevezés" },
] as const;

export function TrustBadge({
  icon,
  label,
  detail,
  className,
}: {
  icon: string;
  label: string;
  detail?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-soft",
        className,
      )}
    >
      <span aria-hidden className="text-xl">
        {icon}
      </span>
      <div>
        <p className="text-sm font-semibold text-plum-900">{label}</p>
        {detail && <p className="text-xs text-noir-500">{detail}</p>}
      </div>
    </div>
  );
}

export function TrustBadgeRow({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5", className)}>
      {trustBadges.map((badge) => (
        <TrustBadge key={badge.label} {...badge} />
      ))}
    </div>
  );
}
