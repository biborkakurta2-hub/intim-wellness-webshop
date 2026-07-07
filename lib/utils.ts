/** Minimal class combiner (shadcn-style `cn` without extra deps). */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
