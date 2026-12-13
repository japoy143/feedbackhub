import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names safely.
 * cn("px-2", isActive && "bg-black","px-4") -> "bg-black px-4"
 */

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Turn any text into a URL-friendly slug.
 * slugify(" My Product Roadmap! ") -> "my-product-roadmap"
 */

export function slugify(text: string) {
  return text
    .normalize("NFKD") // split accented letters: "é"-> "e" + accent
    .replace(/[̀-ͯ]/g, "") // remove the accents
    .toLocaleLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-") // anything that isn't a letter/number -> "-"
    .replace(/^-+|-+$/g, "") // trim dashes from both ends
    .slice(0, 60);
}

/**
 * A slug that is very unlikely to collide with an existing one.
 * makeUniqueSlug("Acme Roadmap") -> "acme-roadmap-x7k2p9"
 */
export function makeUniqueSlug(text: string) {
  const base = slugify(text) || "board";
  const suffix = crypto.randomUUID().replace(/-/g, "").slice(0, 6);
  return `${base}-${suffix}`;
}

/** Format a date like "Mar 4, 2027"
.
*/
export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
