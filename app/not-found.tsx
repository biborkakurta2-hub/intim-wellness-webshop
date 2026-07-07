import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6">
      <span aria-hidden className="text-5xl">🌸</span>
      <h1 className="mt-4 font-display text-3xl font-semibold text-plum-950">
        Ez az oldal nem található
      </h1>
      <p className="mt-3 text-noir-500">
        Lehet, hogy a termék már nem elérhető, vagy a link hibás. Nézz körül a
        kínálatunkban – vagy kérj személyre szabott ajánlást.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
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
