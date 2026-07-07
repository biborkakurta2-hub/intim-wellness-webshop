import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Custom line-icon system for the Velvet storefront.
 *
 * Every glyph is drawn on a 24×24 grid with a consistent 1.5 stroke, round
 * caps/joins and `currentColor`, so icons inherit text colour and sit calmly
 * next to editorial type. This replaces emoji usage across the site with a
 * single, deliberate pictogram language.
 */

export type IconName =
  // navigation / ui
  | "search"
  | "bag"
  | "user"
  | "menu"
  | "close"
  | "plus"
  | "minus"
  | "check"
  | "arrow-right"
  | "arrow-left"
  | "chevron-right"
  | "chevron-down"
  | "filter"
  | "trash"
  | "star"
  | "sparkle"
  | "refresh"
  | "swap"
  | "mail"
  | "phone"
  | "chat"
  // trust / commerce
  | "package"
  | "shield"
  | "truck"
  | "lock"
  | "leaf"
  | "gem"
  | "eye-off"
  | "headset"
  | "heart"
  | "gift"
  | "sprout"
  // product attributes
  | "droplet"
  | "battery"
  | "volume"
  | "wave"
  | "app"
  | "ruler"
  // categories
  | "wand" // vibrators
  | "orbit" // dildos / forms
  | "male" // men
  | "female" // women
  | "couples"
  | "lingerie"
  | "stocking"
  | "mask" // roleplay / bdsm
  | "knot" // bdsm
  | "ring" // anal / rings
  | "oil" // massage
  | "spray" // toy care
  | "spark" // wellness
  | "warning";

type PathProps = { paths: React.ReactNode };

const icons: Record<IconName, PathProps> = {
  // ── UI ──────────────────────────────────────────────────────────
  search: { paths: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></> },
  bag: {
    paths: (
      <>
        <path d="M6 8h12l-1 12H7L6 8Z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </>
    ),
  },
  user: { paths: <><circle cx="12" cy="8" r="3.5" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" /></> },
  menu: { paths: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></> },
  close: { paths: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></> },
  plus: { paths: <><path d="M12 5v14" /><path d="M5 12h14" /></> },
  minus: { paths: <path d="M5 12h14" /> },
  check: { paths: <path d="m5 12.5 4.5 4.5L19 7" /> },
  "arrow-right": { paths: <><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></> },
  "arrow-left": { paths: <><path d="M20 12H5" /><path d="m11 6-6 6 6 6" /></> },
  "chevron-right": { paths: <path d="m9 5 7 7-7 7" /> },
  "chevron-down": { paths: <path d="m5 9 7 7 7-7" /> },
  filter: { paths: <path d="M4 6h16l-6 7v5l-4 2v-7L4 6Z" /> },
  trash: {
    paths: (
      <>
        <path d="M5 7h14" />
        <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
        <path d="M7 7l1 12h8l1-12" />
      </>
    ),
  },
  star: { paths: <path d="M12 4.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4L7.5 18l.9-5L4.8 9.8l5-.7L12 4.5Z" /> },
  sparkle: { paths: <path d="M12 4c.5 3.5 1.5 4.5 5 5-3.5.5-4.5 1.5-5 5-.5-3.5-1.5-4.5-5-5 3.5-.5 4.5-1.5 5-5Z" /> },
  refresh: {
    paths: (
      <>
        <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8" />
        <path d="M20 4v4h-4" />
        <path d="M20 12a8 8 0 0 1-13.7 5.6L4 16" />
        <path d="M4 20v-4h4" />
      </>
    ),
  },
  swap: { paths: <><path d="M7 8h11l-3-3" /><path d="M17 16H6l3 3" /></> },
  mail: { paths: <><rect x="4" y="6" width="16" height="12" rx="2" /><path d="m5 8 7 5 7-5" /></> },
  phone: { paths: <path d="M6 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4 6a2 2 0 0 1 2-2Z" /> },
  chat: { paths: <path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" /> },

  // ── Trust / commerce ────────────────────────────────────────────
  package: {
    paths: (
      <>
        <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
        <path d="m4 7 8 4 8-4" />
        <path d="M12 21V11" />
      </>
    ),
  },
  shield: { paths: <><path d="M12 3.5 5.5 6v5c0 4 2.8 7 6.5 8.5C15.7 18 18.5 15 18.5 11V6L12 3.5Z" /><path d="m9.5 11.5 2 2 3.5-3.5" /></> },
  truck: {
    paths: (
      <>
        <path d="M3 7h11v8H3z" />
        <path d="M14 10h4l3 3v2h-7" />
        <circle cx="7.5" cy="17.5" r="1.5" />
        <circle cx="16.5" cy="17.5" r="1.5" />
      </>
    ),
  },
  lock: { paths: <><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7.5a4 4 0 0 1 8 0V10" /><path d="M12 14v2.5" /></> },
  leaf: { paths: <><path d="M5 19c0-8 6-13 14-13 0 8-6 13-14 13Z" /><path d="M5 19c3-4 6-6 10-7.5" /></> },
  gem: { paths: <><path d="M6 4h12l3 5-9 11L3 9l3-5Z" /><path d="M3 9h18" /><path d="m9 4-1.5 5L12 20l4.5-11L15 4" /></> },
  "eye-off": {
    paths: (
      <>
        <path d="M4 12s3-6 8-6c1.6 0 3 .6 4.2 1.4" />
        <path d="M20 12s-3 6-8 6c-1.6 0-3-.6-4.2-1.4" />
        <circle cx="12" cy="12" r="2.2" />
        <path d="m4 4 16 16" />
      </>
    ),
  },
  headset: {
    paths: (
      <>
        <path d="M5 13v-1a7 7 0 0 1 14 0v1" />
        <rect x="3.5" y="13" width="3.5" height="6" rx="1.2" />
        <rect x="17" y="13" width="3.5" height="6" rx="1.2" />
        <path d="M19 19a4 4 0 0 1-4 3h-2" />
      </>
    ),
  },
  heart: { paths: <path d="M12 20S4 14.5 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 14.5 12 20 12 20Z" /> },
  gift: {
    paths: (
      <>
        <path d="M5 11h14v9H5z" />
        <path d="M4 8h16v3H4z" />
        <path d="M12 8v12" />
        <path d="M12 8S10.5 4 8.5 4.5 9.5 8 12 8Zm0 0s1.5-4 3.5-3.5S14.5 8 12 8Z" />
      </>
    ),
  },
  sprout: { paths: <><path d="M12 20v-8" /><path d="M12 12C9 12 6 10 6 6c4 0 6 2 6 6Z" /><path d="M12 13c3 0 6-2 6-6-4 0-6 2-6 6Z" /></> },

  // ── Product attributes ──────────────────────────────────────────
  droplet: { paths: <path d="M12 3.5c3 4 5.5 6.7 5.5 9.5a5.5 5.5 0 0 1-11 0C6.5 10.2 9 7.5 12 3.5Z" /> },
  battery: { paths: <><rect x="3" y="8" width="15" height="8" rx="2" /><path d="M21 11v2" /><path d="M7 12h4" /></> },
  volume: { paths: <><path d="M4 10v4h3l4 3V7l-4 3H4Z" /><path d="M15 9.5a3.5 3.5 0 0 1 0 5" /></> },
  wave: { paths: <path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" /> },
  app: { paths: <><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 18h2" /></> },
  ruler: { paths: <><rect x="3" y="8" width="18" height="8" rx="1.5" /><path d="M7 8v3" /><path d="M11 8v4" /><path d="M15 8v3" /></> },

  // ── Categories ──────────────────────────────────────────────────
  wand: { paths: <><path d="M6 18 16 8" /><circle cx="18" cy="6" r="2.5" /><path d="M5 15h.01M8 20h.01M4 20h.01" /></> },
  orbit: { paths: <><ellipse cx="12" cy="12" rx="4" ry="8" /><path d="M12 4v16" /></> },
  male: { paths: <><circle cx="10" cy="14" r="5" /><path d="m14 10 5-5" /><path d="M15 5h4v4" /></> },
  female: { paths: <><circle cx="12" cy="9" r="5" /><path d="M12 14v7" /><path d="M9 18h6" /></> },
  couples: { paths: <><circle cx="8.5" cy="8" r="3" /><circle cx="15.5" cy="8" r="3" /><path d="M3.5 20a5 5 0 0 1 9-3M20.5 20a5 5 0 0 0-9-3" /></> },
  lingerie: { paths: <><path d="M4 7c2.5 0 3.5 1.5 4 3M20 7c-2.5 0-3.5 1.5-4 3" /><path d="M4 7l1.5 6a3.5 3.5 0 0 0 6.5-1 3.5 3.5 0 0 0 6.5 1L20 7" /><path d="M4 7h16" /></> },
  stocking: { paths: <><path d="M9 3h6v6l-1 5a2 2 0 1 1-4 0L9 9V3Z" /><path d="M9 6h6" /></> },
  mask: { paths: <><path d="M3.5 9c2-1 4.5-1 8.5-1s6.5 0 8.5 1c0 4-2 6-4 6-1.5 0-2.5-1-4.5-1s-3 1-4.5 1c-2 0-4-2-4-6Z" /><path d="M7.5 11h1M15.5 11h1" /></> },
  knot: { paths: <><path d="M8 8a4 4 0 0 1 8 8" /><path d="M16 8a4 4 0 0 0-8 8" /></> },
  ring: { paths: <><circle cx="12" cy="14" r="5.5" /><path d="M9.5 8.5 12 4l2.5 4.5" /></> },
  oil: { paths: <><path d="M9 4h6v3l1 2v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9l1-2V4Z" /><path d="M8 12h8" /></> },
  spray: { paths: <><rect x="8" y="9" width="7" height="11" rx="2" /><path d="M8 12h7" /><path d="M15 6h3M15 9h3M18 5v5" /><path d="M11 9V6h1" /></> },
  spark: { paths: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><circle cx="12" cy="12" r="3" /></> },
  warning: { paths: <><path d="M12 4 3 19h18L12 4Z" /><path d="M12 10v4" /><path d="M12 16.5h.01" /></> },
};

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
  /** Stroke width; defaults to 1.5 for the standard line weight. */
  strokeWidth?: number;
}

export function Icon({ name, size = 20, strokeWidth = 1.5, className, ...props }: IconProps) {
  const glyph = icons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      {...props}
    >
      {glyph.paths}
    </svg>
  );
}
