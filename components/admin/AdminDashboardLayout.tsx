"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/admin", label: "Áttekintés", icon: "📊" },
  { href: "/admin/termekek", label: "Termékek", icon: "📦" },
  { href: "/admin/kategoriak", label: "Kategóriák", icon: "🗂" },
  { href: "/admin/kedvezmenyek", label: "Kedvezmények", icon: "🏷" },
  { href: "/admin/kviz-szabalyok", label: "Kvíz szabályok", icon: "🧩" },
  { href: "/admin/rendelesek", label: "Rendelések", icon: "🧾" },
  { href: "/admin/hirlevel", label: "Hírlevél leadek", icon: "✉️" },
  { href: "/admin/bannerek", label: "Bannerek", icon: "🖼" },
];

export function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between rounded-3xl bg-noir-950 px-6 py-4">
        <div>
          <p className="font-display text-lg font-semibold text-champagne-50">
            Velvet Admin
          </p>
          <p className="text-xs text-champagne-200/60">
            Demó felület – éles környezetben bejelentkezéshez kötött
          </p>
        </div>
        <Link href="/" className="text-sm text-champagne-200/80 hover:text-champagne-50">
          ← Vissza a boltba
        </Link>
      </div>

      <div className="lg:grid lg:grid-cols-[230px_1fr] lg:gap-6">
        <nav aria-label="Admin navigáció" className="mb-6 lg:mb-0">
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {navigation.map((item) => {
              const active =
                item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 whitespace-nowrap rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-plum-800 text-champagne-50"
                        : "bg-white/70 text-noir-700 hover:bg-plum-100",
                    )}
                  >
                    <span aria-hidden>{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
