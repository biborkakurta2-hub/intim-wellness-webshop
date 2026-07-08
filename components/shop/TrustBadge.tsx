import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/ui/Icon";

export const trustBadges: { icon: IconName; label: string; detail: string }[] = [
  { icon: "package", label: "Diszkrét csomagolás", detail: "Semleges doboz, jelöletlen feladó" },
  { icon: "shield", label: "18+ biztonságos vásárlás", detail: "Felelős, jogszerű működés" },
  { icon: "truck", label: "Gyors szállítás", detail: "1–3 munkanapon belül" },
  { icon: "sprout", label: "Kezdőbarát ajánlók", detail: "Útmutatók és termékkereső" },
  { icon: "lock", label: "Bizalmas rendelés", detail: "Semleges banki megnevezés" },
];

export function TrustBadge({
  icon,
  label,
  detail,
  className,
}: {
  icon: IconName;
  label: string;
  detail?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border border-noir-900/8 bg-champagne-50 px-4 py-3.5 shadow-soft",
        className,
      )}
    >
      <Icon name={icon} size={22} className="mt-0.5 text-plum-600" />
      <div>
        <p className="text-[13px] font-medium text-noir-900">{label}</p>
        {detail && <p className="mt-0.5 text-xs leading-relaxed text-noir-500">{detail}</p>}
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
