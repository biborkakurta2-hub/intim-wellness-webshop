"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * Newsletter lead capture. The demo stores leads in localStorage; production
 * posts to an API route writing `NewsletterLead` rows (see prisma schema).
 */
export function NewsletterForm({ source = "footer" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.includes("@")) return;
    const leads = JSON.parse(window.localStorage.getItem("velvet-leads") ?? "[]");
    leads.push({ email, source, createdAt: new Date().toISOString() });
    window.localStorage.setItem("velvet-leads", JSON.stringify(leads));
    setDone(true);
  };

  if (done) {
    return (
      <p className="rounded-xl bg-champagne-50/10 px-4 py-3 text-sm text-champagne-100">
        Köszönjük a feliratkozást. Hamarosan megérkezik az első kedvezményed.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="E-mail címed"
        aria-label="E-mail cím a hírlevélhez"
        className="w-full max-w-60 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-champagne-50 placeholder:text-champagne-200/50 focus:border-plum-300 focus:outline-none"
      />
      <Button type="submit" variant="gold" size="sm">
        Feliratkozom
      </Button>
    </form>
  );
}
