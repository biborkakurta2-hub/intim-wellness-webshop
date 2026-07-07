import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AgeGateModal } from "@/components/layout/AgeGateModal";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { shopConfig } from "@/lib/config";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${shopConfig.domain}`),
  title: {
    default: `${shopConfig.name} – Diszkrét, modern intim webáruház`,
    template: `%s | ${shopConfig.name}`,
  },
  description:
    "Diszkrét, modern és magabiztos intim vásárlás. Prémium vibrátorok, síkosítók, fehérneműk és páros termékek – kezdőbarát ajánlókkal, diszkrét csomagolással.",
  keywords: [
    "intim webáruház",
    "vibrátor",
    "síkosító",
    "diszkrét szállítás",
    "intim wellness",
    "szexshop",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "hu_HU",
    siteName: shopConfig.name,
    title: `${shopConfig.name} – Diszkrét, modern intim webáruház`,
    description:
      "Prémium intim wellness termékek diszkrét csomagolással, kezdőbarát ajánlókkal.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <AgeGateModal />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <CookieBanner />
      </body>
    </html>
  );
}
