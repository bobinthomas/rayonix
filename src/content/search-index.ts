/**
 * Site search index for the header search overlay.
 * Built from the mega menu data, so every page reachable from the menu is searchable.
 */
import { megaMenuData, type MegaMenuTab } from "./mega-menu";

export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  /** Where the page sits in the menu, e.g. "Subsurface · Detect". */
  group: string;
}

const TAB_LANDING: Record<MegaMenuTab, { title: string; href: string; description: string }> = {
  subsurface: { title: "Subsurface", href: "/domains/subsurface", description: megaMenuData.subsurface.subtitle },
  surface: { title: "Surface", href: "/domains/surface", description: megaMenuData.surface.subtitle },
  aerial: { title: "Aerial", href: "/domains/aerial", description: megaMenuData.aerial.subtitle },
  solutions: { title: "Solutions", href: "/solutions", description: megaMenuData.solutions.subtitle },
  company: { title: "About us", href: "/about", description: megaMenuData.company.subtitle },
};

function buildIndex(): SearchEntry[] {
  const seen = new Set<string>();
  const entries: SearchEntry[] = [];
  const add = (entry: SearchEntry) => {
    if (seen.has(entry.href)) return;
    seen.add(entry.href);
    entries.push(entry);
  };

  (Object.keys(megaMenuData) as MegaMenuTab[]).forEach((tab) => {
    const landing = TAB_LANDING[tab];
    add({ ...landing, group: landing.title });
    megaMenuData[tab].modes.forEach((mode) => {
      mode.items.forEach((item) => {
        add({
          title: item.title,
          description: item.description,
          href: item.href,
          group: `${landing.title} · ${mode.label}`,
        });
      });
    });
  });

  return entries;
}

export const SEARCH_INDEX: SearchEntry[] = buildIndex();

/** Rank entries for a query: every word must match; title matches rank above description matches. */
export function searchSite(query: string, limit = 8): SearchEntry[] {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of SEARCH_INDEX) {
    const title = entry.title.toLowerCase();
    const haystack = `${title} ${entry.description.toLowerCase()} ${entry.group.toLowerCase()}`;
    if (!words.every((w) => haystack.includes(w))) continue;

    let score = 0;
    for (const w of words) {
      if (title.startsWith(w)) score += 6;
      else if (title.split(/\W+/).some((part) => part.startsWith(w))) score += 4;
      else if (title.includes(w)) score += 2;
      else score += 1;
    }
    scored.push({ entry, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map((s) => s.entry);
}
