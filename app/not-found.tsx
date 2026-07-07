import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-noir-900/10 text-noir-400">
        <Icon name="search" size={26} />
      </span>
      <h1 className="mt-5 font-display text-3xl text-noir-900">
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
