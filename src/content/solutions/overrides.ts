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
      cta: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=ICCS%20demo%20request" },
      image: {
        src: "/assets/solutions/iccs/perimeter-fence.webp",
        alt: "Perimeter fence line through winter woodland monitored by ICCS sensors",
      },
      badge: "Solution: ICCS // Integrated Command & Control System",
    },
    overview: {
      image: "/assets/solutions/iccs/overview-bg.webp",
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
      image: {
        src: "/assets/solutions/iccs/drone-dock.webp",
        alt: "ICCS drone lifting off from its perimeter docking station",
      },
      items: [
        {
          title: "Continuous Surveillance",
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
      primary: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=ICCS%20demo%20request" },
    },
  },
  // Website Content Doc, "SDRR" tab — same v2 structure as ICCS.
  sdrr: {
    layout: "v2",
    seo: {
      title: "SDRR — Integrated Mobile Surveillance & Command | Solutions | Rayonix",
      description:
        "A vehicle-mounted solution bringing together surveillance, sensing, counter drone capabilities with integrated command and control.",
    },
    hero: {
      eyebrow: "SDRR · Sarva Drishti Rudra Rakshak",
      headline: ["Integrated Mobile", "Surveillance & Command."],
      headlineNoWrap: true,
      intro:
        "A vehicle-mounted solution bringing together surveillance, sensing, counter drone capabilities with integrated command and control.",
      cta: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=SDRR%20demo%20request" },
      image: {
        src: "/assets/banners/solution-sdrr.webp",
        alt: "SDRR — Sarva Drishti Rudra Rakshak vehicle-mounted surveillance system",
      },
      badge: "Solution: SDRR // Sarva Drishti Rudra Rakshak",
    },
    overview: {
      heading: "SDRR extends integrated surveillance and situational awareness beyond fixed installations.",
      paragraphs: [
        "Security in dynamic and unfamiliar operational environments demands capabilities that extend beyond conventional, stationary systems.",
        "With SDRR, we bring integrated surveillance, situational awareness and protection to a vehicle-mounted architecture.",
      ],
    },
    stats: [
      {
        value: "Field Trials",
        label: "Indian Army",
        body: "Subjected to field trials with the Indian Army, marking a key milestone in the operational evaluation of SDRR.",
      },
      {
        value: "Exercise Kharga Shakti",
        label: "Military Exercise",
        body: "Showcased during Exercise Kharga Shakti at Mahajan, highlighting our integrated mobile surveillance and security capabilities.",
      },
      {
        value: "Army Day 2025",
        label: "Defence Showcase",
        body: "Featured at the Army Day Parade in January 2025, showcasing our capabilities in integrated mobile asset protection.",
      },
    ],
    capabilitiesEyebrow: "Core Capabilities",
    capabilities: {
      heading: "Every Threat Detected. Every Layer Connected.",
      items: [
        {
          title: "Mobile Command & Control",
          body: "Centralised situational awareness and operational management through an integrated vehicle-mounted command centre.",
        },
        {
          title: "Multi-Sensor Surveillance",
          body: "Integrated radar and EO/IR technologies supporting continuous day and night surveillance.",
        },
        {
          title: "Unmanned Aerial Surveillance",
          body: "UAV-enabled reconnaissance and aerial situational awareness.",
        },
        {
          title: "Counter-UAS Protection",
          body: "Integrated counter-drone capabilities addressing aerial security requirements.",
        },
        {
          title: "Operational Mobility",
          body: "A mobile architecture designed to support security and surveillance across diverse terrains and operational environments.",
        },
      ],
    },
    cta: {
      heading: "Integrated Security for Dynamic Environments.",
      text: "Connect with our team to discuss your operational requirements.",
      primary: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=SDRR%20demo%20request" },
    },
  },
};
