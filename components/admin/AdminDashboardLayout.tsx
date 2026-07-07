"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/ui/Icon";

const navigation: { href: string; label: string; icon: IconName }[] = [
  { href: "/admin", label: "Áttekintés", icon: "spark" },
  { href: "/admin/termekek", label: "Termékek", icon: "package" },
  { href: "/admin/kategoriak", label: "Kategóriák", icon: "filter" },
  { href: "/admin/kedvezmenyek", label: "Kedvezmények", icon: "gem" },
  { href: "/admin/kviz-szabalyok", label: "Termékkereső", icon: "search" },
  { href: "/admin/rendelesek", label: "Rendelések", icon: "bag" },
  { href: "/admin/hirlevel", label: "Hírlevél leadek", icon: "mail" },
  { href: "/admin/bannerek", label: "Bannerek", icon: "gift" },
];

export function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between rounded-2xl bg-noir-950 px-6 py-4">
        <div>
          <p className="font-display text-lg text-champagne-50">Velvet Admin</p>
          <p className="text-xs text-champagne-200/60">
            Demó felület – éles környezetben bejelentkezéshez kötött
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-champagne-200/80 hover:text-champagne-50"
        >
          <Icon name="arrow-left" size={15} />
          Vissza a boltba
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
                      "flex items-center gap-2.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-noir-900 text-champagne-50"
                        : "border border-noir-900/8 bg-champagne-50 text-noir-700 hover:bg-champagne-100",
                    )}
                  >
                    <Icon name={item.icon} size={17} />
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
