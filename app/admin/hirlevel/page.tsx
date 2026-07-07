"use client";

import { useLocalStorageArray } from "@/lib/use-local-storage";

interface Lead {
  email: string;
  source: string;
  createdAt: string;
}

export default function AdminNewsletterPage() {
  // Demo: leads live in localStorage; production reads NewsletterLead rows.
  const leads = useLocalStorageArray<Lead>("velvet-leads");

  return (
    <div>
      <h1 className="mb-1 font-display text-xl font-semibold text-plum-950">
        Hírlevél feliratkozók
      </h1>
      <p className="mb-5 text-sm text-noir-500">
        A demóban az ezen az eszközön leadott feliratkozások látszanak.
      </p>
      {leads.length === 0 ? (
        <div className="rounded-3xl bg-white/80 p-8 text-center text-sm text-noir-500 shadow-soft ring-1 ring-plum-100/60">
          Még nincs feliratkozó. Próbáld ki a lábléc vagy a főoldal űrlapját!
        </div>
      ) : (
        <ul className="space-y-2">
          {leads
            .slice()
            .reverse()
            .map((lead, index) => (
              <li
                key={index}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/80 px-5 py-3 text-sm shadow-soft ring-1 ring-plum-100/60"
              >
                <span className="font-medium text-noir-900">{lead.email}</span>
                <span className="text-xs text-noir-500">
                  {lead.source} · {new Date(lead.createdAt).toLocaleString("hu-HU")}
                </span>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
