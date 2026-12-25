/**
 * Solution page content model (Figma: "Rayonix / Solutions / Template", node 838:703).
 *
 * Plain serialisable data so it can later move to a CMS unchanged.
 * Pages are generated from the client's Google Doc by
 * `node scripts/import-solutions.mjs`.
 */

export interface SolutionLink {
  label: string;
  href: string;
}

export interface SolutionItem {
  title: string;
  body: string;
}

export interface SolutionPageContent {
  /** URL slug: /solutions/<slug> */
  slug: string;
  /** Mega menu group, shown as the third breadcrumb. */
  category: "Defence & Homeland" | "Critical Infrastructure Protection" | "Civil and Industrial Applications";
  /** Short name used in breadcrumbs and the hero HUD (e.g. "ICCS"). */
  name: string;

  seo: { title: string; description: string };

  hero: {
    /** Red uppercase line above the headline (e.g. "ICCS · Integrated Command & Control System"). */
    eyebrow: string;
    /** Headline split into lines; each sentence is its own line on desktop. */
    headline: string[];
    /** Keep each headline line on one line (no extra wrapping) from the sm breakpoint up. */
    headlineNoWrap?: boolean;
    intro: string;
    cta: SolutionLink;
    /** Outlined button beside the main CTA (v2 layout). */
    secondaryCta?: SolutionLink;
    /** Hero visual. Without one, the tactical grid placeholder is shown. */
    image?: { src: string; alt: string };
    /** HUD badge text on the visual. */
    badge: string;
  };

  /**
   * "v2" = Figma 838:703 revision (ICCS): light hero, full-bleed visual, overview statement
   * over a dimmed photo, white stat rows, capabilities as list + visual, no Applications.
   */
  layout?: "v2";
  /** v2: centred statement under the full-bleed visual. Paragraphs render separately. */
  overview?: { heading: string; paragraphs: string[]; /** Decorative backdrop (shown at 30%). */ image?: string };
  /** v2: white hairline stat rows (figure, optional label, description). */
  stats?: { value: string; label?: string; body: string }[];
  /** v2: eyebrow over the capabilities heading (default "Key Capabilities"). */
  capabilitiesEyebrow?: string;

  capabilities: {
    /** Omitted when the doc gives none: only the eyebrow is shown. */
    heading?: string;
    items: SolutionItem[];
    /** v2: visual beside the list. Falls back to the template image. `fit: "contain"` shows a diagram uncropped. */
    image?: { src: string; alt: string; fit?: "contain" };
    /** v2: optional video beside the list instead of a static image. */
    video?: { src: string; poster?: string };
  };
  applications: {
    heading: string;
    items: SolutionItem[];
    /** Visual beside the applications list. Falls back to the template image when omitted. */
    image?: { src: string; alt: string };
  };
  /** Optional section (not in the Figma template; used by a few pages). */
  valueProposition?: { heading: string; items: SolutionItem[] };

  cta: {
    heading: string;
    text: string;
    primary: SolutionLink;
    /** Only shown when a downloadable file exists. */
    secondary?: SolutionLink;
  };
}
