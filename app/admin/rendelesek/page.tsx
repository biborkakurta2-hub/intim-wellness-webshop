import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/config";

/** Demo order list – production reads the Order table with pagination. */
const demoOrders = [
  { id: "VLV-2026-0128", date: "2026-07-06", total: 24990, status: "Feldolgozás alatt", items: 3 },
  { id: "VLV-2026-0127", date: "2026-07-06", total: 12990, status: "Fizetve", items: 1 },
  { id: "VLV-2026-0126", date: "2026-07-05", total: 45480, status: "Feladva", items: 4 },
  { id: "VLV-2026-0125", date: "2026-07-05", total: 8990, status: "Kézbesítve", items: 1 },
  { id: "VLV-2026-0124", date: "2026-07-04", total: 64990, status: "Kézbesítve", items: 5 },
];

const statusVariant: Record<string, "plum" | "gold" | "success" | "rose"> = {
  "Feldolgozás alatt": "plum",
  Fizetve: "gold",
  Feladva: "plum",
  Kézbesítve: "success",
};

export default function AdminOrdersPage() {
  return (
    <div>
      <h1 className="mb-1 font-display text-xl font-semibold text-plum-950">Rendelések</h1>
      <p className="mb-5 text-sm text-noir-500">
        Demó adatok – éles környezetben az Order tábla tartalma jelenik meg.
      </p>
      <div className="overflow-x-auto rounded-3xl bg-white/80 shadow-soft ring-1 ring-plum-100/60">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-plum-100 text-left text-xs uppercase tracking-wider text-noir-500">
              <th className="px-5 py-3">Azonosító</th>
              <th className="px-5 py-3">Dátum</th>
              <th className="px-5 py-3">Tételek</th>
              <th className="px-5 py-3">Összeg</th>
              <th className="px-5 py-3">Állapot</th>
            </tr>
          </thead>
          <tbody>
            {demoOrders.map((order) => (
              <tr key={order.id} className="border-b border-plum-50 last:border-0">
                <td className="px-5 py-3 font-mono text-xs text-noir-800">{order.id}</td>
                <td className="px-5 py-3 text-noir-600">{order.date}</td>
                <td className="px-5 py-3 text-noir-600">{order.items} db</td>
                <td className="px-5 py-3 font-medium text-noir-900">
                  {formatPrice(order.total)}
                </td>
                <td className="px-5 py-3">
                  <Badge variant={statusVariant[order.status] ?? "default"}>
                    {order.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
