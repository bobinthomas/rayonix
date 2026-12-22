import type { SolutionPageContent } from "./types";
import { generatedSolutions } from "./generated";
import { solutionHeroImages } from "./hero-images";
import { solutionOverrides } from "./overrides";
import { handAuthoredSolutions } from "./pages";
import { contactHref } from "../site";

/**
 * All solution pages, served at /solutions/<slug>. Rebuilt by scripts/import-solutions.mjs.
 *
 * Enquiry buttons ("Request a demo", "Schedule a … demo") are pointed at the
 * Contact page here rather than in the generated files, so a re-import keeps them.
 */
const toContact = (slug: string, href: string) =>
  href.startsWith("mailto:") ? contactHref("sales", slug) : href;

export const solutions: SolutionPageContent[] = [...generatedSolutions, ...handAuthoredSolutions]
  .map((s): SolutionPageContent => ({ ...s, ...solutionOverrides[s.slug] }))
  .map((s) => ({
  ...s,
  hero: {
    ...s.hero,
    image: s.hero.image ?? solutionHeroImages[s.slug],
    cta: { ...s.hero.cta, href: toContact(s.slug, s.hero.cta.href) },
    ...(s.hero.secondaryCta
      ? { secondaryCta: { ...s.hero.secondaryCta, href: toContact(s.slug, s.hero.secondaryCta.href) } }
      : {}),
  },
  cta: {
    ...s.cta,
    primary: { ...s.cta.primary, href: toContact(s.slug, s.cta.primary.href) },
    ...(s.cta.secondary
      ? { secondary: { ...s.cta.secondary, href: toContact(s.slug, s.cta.secondary.href) } }
      : {}),
  },
}));

export function getSolution(slug: string): SolutionPageContent | undefined {
  return solutions.find((s) => s.slug === slug);
}

export type { SolutionPageContent } from "./types";
