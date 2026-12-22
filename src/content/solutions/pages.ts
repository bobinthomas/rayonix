import type { SolutionPageContent } from "./types";

/**
 * Hand-authored solution pages with no counterpart in the generated (Google Doc import) set.
 * Kept outside src/content/solutions/generated so a re-import does not wipe them.
 * Source: Solutions Doc 16mBA-4w2lZTEs-7auhw283O2V0qBjuVm6eGO2jCL9rQ ("Forest" and "Pollution" tabs).
 */

export const forestSurveillance: SolutionPageContent = {
  slug: "forest-surveillance",
  category: "Critical Infrastructure Protection",
  name: "Forest Surveillance",
  layout: "v2",
  seo: {
    title: "Forest Surveillance & Intelligence | Solutions | Rayonix",
    description:
      "An AI-driven forest surveillance solution combining satellite intelligence, aerial sensing and terrain analytics for continuous monitoring and early threat detection.",
  },
  hero: {
    eyebrow: "Forest Surveillance & Intelligence",
    headline: ["Intelligent Monitoring.", "Complete Forest Awareness."],
    intro:
      "An AI-driven forest surveillance solution combining satellite intelligence, aerial sensing and terrain analytics for continuous monitoring and early threat detection.",
    cta: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=Forest%20Surveillance%20demo%20request" },
    image: {
      src: "/assets/solutions/forest-surveillance/hero.webp",
      alt: "Surveillance drones tracking a movement path across dense forest canopy",
    },
    badge: "Solution: Forest Surveillance // Forest Surveillance & Intelligence",
  },
  overview: {
    heading: "The Forest as a Connected System.",
    paragraphs: [
      "Forest surveillance extends beyond conventional observation. By combining satellite imagery, LiDAR mapping, thermal sensing and AI analytics, Rayonix enables continuous monitoring and actionable environmental intelligence.",
    ],
  },
  stats: [
    {
      value: "5,000 km²",
      label: "Wide-Area Forest Monitoring",
      body: "Continuous surveillance across extensive forest terrain.",
    },
    {
      value: "2 m × 2 m",
      label: "Grid-Based Analysis",
      body: "AI-powered monitoring of terrain and environmental anomalies.",
    },
    {
      value: "30–50 cm",
      label: "High-Resolution Satellite Imagery",
      body: "Optical satellite imagery for detailed terrain observation and change detection.",
    },
  ],
  capabilitiesEyebrow: "Core Capabilities",
  capabilities: {
    heading: "One Platform. Complete Forest Intelligence.",
    image: {
      src: "/assets/solutions/forest-surveillance/capabilities.webp",
      alt: "Aerial view of forest and settlements with AI detection boxes on individual trees",
    },
    items: [
      {
        title: "Continuous Surveillance",
        body: "Wide-area monitoring through high-resolution satellite imagery and aerial sensing.",
      },
      {
        title: "AI-Based Detection",
        body: "Identification of human movement, group activity and temporary encampments.",
      },
      {
        title: "Terrain Intelligence",
        body: "LiDAR mapping and 3D terrain modelling for environmental and movement analysis.",
      },
      {
        title: "Anomaly & Fire Detection",
        body: "Identification of vegetation disturbances, unusual heat signatures and potential fire incidents.",
      },
    ],
  },
  // Not used by the v2 layout.
  applications: { heading: "", items: [] },
  cta: {
    heading: "From Forest Monitoring to Actionable Intelligence.",
    text: "Connect with our team to explore intelligent forest surveillance solutions.",
    primary: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=Forest%20Surveillance%20demo%20request" },
  },
};

export const pollutionMonitoring: SolutionPageContent = {
  slug: "pollution-monitoring",
  category: "Critical Infrastructure Protection",
  name: "Pollution Monitoring",
  layout: "v2",
  seo: {
    title: "Pollution Monitoring — Intelligent Environmental Monitoring | Solutions | Rayonix",
    description:
      "Integrated aerial and ground-based sensing for pollution detection, air quality monitoring and environmental assessment.",
  },
  hero: {
    eyebrow: "Intelligent Environmental Monitoring",
    headline: ["Detecting Pollution.", "Mapping Environmental Impact."],
    intro:
      "Integrated aerial and ground-based sensing for pollution detection, air quality monitoring and environmental assessment.",
    cta: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=Pollution%20Monitoring%20demo%20request" },
    image: {
      src: "/assets/solutions/pollution-monitoring/hero.webp",
      alt: "Drone measuring air quality over a forest fire, with a live particulate and gas readout",
    },
    badge: "Solution: Pollution Monitoring // Intelligent Environmental Monitoring",
  },
  overview: {
    heading: "The Environment as a Connected System.",
    paragraphs: [
      "Combining multi-gas detection, air quality sensing, aerial mapping and smart water sampling for comprehensive environmental monitoring.",
    ],
  },
  stats: [
    {
      value: "9 Gases",
      label: "Simultaneous Gas Detection",
      body: "Monitoring multiple gases through advanced UAV-based sensing.",
    },
    {
      value: "4G LTE",
      label: "Real-Time Connectivity",
      body: "Enabling live data transmission and environmental monitoring.",
    },
    {
      value: "2 × 1L",
      label: "Water Sampling Capacity",
      body: "Dual-container sampling through an aerial collection system.",
    },
  ],
  capabilitiesEyebrow: "Core Capabilities",
  capabilities: {
    image: {
      src: "/assets/solutions/pollution-monitoring/capabilities.webp",
      alt: "Drone sampling emissions over an industrial plant, with a live gas concentration readout",
    },
    items: [
      {
        title: "Multi-Gas Detection",
        body: "Monitoring toxic gases, VOCs and hazardous emissions.",
      },
      {
        title: "Air Quality Monitoring",
        body: "Measuring particulate matter and environmental conditions.",
      },
      {
        title: "Aerial Pollution Mapping",
        body: "2D and 3D visualisation of gas concentrations.",
      },
      {
        title: "Smart Water Sampling",
        body: "UAV-based liquid collection with automated controls.",
      },
    ],
  },
  // Not used by the v2 layout.
  applications: { heading: "", items: [] },
  cta: {
    heading: "Monitor More. Detect Earlier. Act Smarter.",
    text: "Technology-driven environmental intelligence for informed monitoring and response.",
    primary: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=Pollution%20Monitoring%20demo%20request" },
  },
};

export const handAuthoredSolutions: SolutionPageContent[] = [forestSurveillance, pollutionMonitoring];
