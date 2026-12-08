import type { SolutionPageContent } from "./types";

/**
 * Hand-authored page revisions layered over the generated (Google Doc) content.
 * Kept outside src/content/solutions/generated so a re-import does not wipe them.
 */
export const solutionOverrides: Record<string, Partial<SolutionPageContent>> = {
  // Figma 838:703 "Rayonix / Solutions / Template · ICCS" (v2 redesign).
  iccs: {
    layout: "v2",
    seo: {
      title: "ICCS — Integrated Perimeter Defence | Solutions | Rayonix",
      description:
        "An end-to-end perimeter security solution combining intelligent surveillance, intrusion detection and integrated command and control.",
    },
    hero: {
      eyebrow: "ICCS · Integrated Command & Control System",
      headline: ["Integrated Perimeter Defence."],
      intro:
        "An end-to-end perimeter security solution combining intelligent surveillance, intrusion detection and integrated command and control.",
      cta: { label: "Explore ICCS", href: "#iccs-overview" },
      secondaryCta: { label: "Contact Us", href: "mailto:info@rayonix.in?subject=ICCS%20enquiry" },
      image: {
        src: "/assets/solutions/iccs/command-centre.png",
        alt: "ICCS command centre with a video wall of live surveillance feeds and a tactical map",
      },
      badge: "Solution: ICCS // Integrated Command & Control System",
    },
    overview: {
      heading: "The Perimeter as a Connected System.",
      paragraphs: [
        "Perimeter security extends beyond physical barriers and standalone surveillance.",
        "With ICCS, we bring distributed sensors, intelligent surveillance and command and control into a unified operational environment, enabling continuous monitoring and centralised incident management.",
      ],
    },
    stats: [
      {
        value: "15+",
        label: "Completed Installations",
        body: "Deployed across the Indian Army’s Northern and Eastern Commands, ICCS delivers integrated perimeter security across diverse terrains and operational environments.",
      },
      {
        value: "18,000 Ft.",
        label: "High-Altitude UAV Trials",
        body: "Tested in demanding high-altitude environments, demonstrating its adaptability to challenging terrains and climatic conditions.",
      },
      {
        value: "Open Architecture",
        label: "Technology-Agnostic Integration",
        body: "Designed to accommodate diverse sensing, surveillance and intelligence technologies, enabling seamless integration and scalability in line with evolving operational requirements.",
      },
    ],
    capabilitiesEyebrow: "Core Capabilities",
    capabilities: {
      heading: "One Platform. Complete Operational Awareness.",
      items: [
        {
          title: "Persistent Surveillance",
          body: "Continuous perimeter monitoring and automated intrusion detection.",
        },
        {
          title: "Unified Situational Awareness",
          body: "Multi-sensor intelligence, visual verification and centralised command and control.",
        },
        {
          title: "Incident Management",
          body: "Real-time event assessment and coordinated incident response.",
        },
        {
          title: "Drone as First Responder (DFR)",
          body: "Autonomous drone deployment for aerial surveillance, incident verification and response support.",
        },
      ],
    },
    cta: {
      heading: "An Integrated Approach to Perimeter Security.",
      text: "Connect with our team to discuss your operational requirements.",
      primary: { label: "Connect With Us", href: "mailto:info@rayonix.in?subject=ICCS%20enquiry" },
    },
  },
};
