import type { SolutionPageContent } from "./types";

/**
 * Hand-authored solution pages with no counterpart in the generated (Google Doc import) set.
 * Kept outside src/content/solutions/generated so a re-import does not wipe them.
 * Source: Solutions Doc 16mBA-4w2lZTEs-7auhw283O2V0qBjuVm6eGO2jCL9rQ ("Forest" and "Pollution" tabs).
 */

export const forestSurveillance: SolutionPageContent = {
  slug: "forest-surveillance",
  category: "Civil and Industrial Applications",
  name: "Forest Monitoring",
  layout: "v2",
  seo: {
    title: "Forest Monitoring — Intelligent Forest Awareness | Solutions | Rayonix",
    description:
      "An integrated forest monitoring solution combining satellite intelligence, drone-based sensing and AI analytics for forest health assessment, vegetation monitoring and wildlife tracking.",
  },
  hero: {
    eyebrow: "Forest Monitoring & Intelligence",
    headline: ["Intelligent Monitoring.", "Complete Forest Awareness."],
    intro:
      "An integrated forest monitoring solution combining satellite intelligence, drone-based sensing and AI analytics for forest health assessment, vegetation monitoring and wildlife tracking.",
    cta: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=Forest%20Monitoring%20demo%20request" },
    image: {
      src: "/assets/solutions/forest-surveillance/hero.webp",
      alt: "Surveillance drones tracking a movement path across dense forest canopy",
    },
    badge: "Solution: Forest Monitoring // Satellite, Aerial & Wildlife Intelligence",
  },
  overview: {
    heading: "The Forest as a Connected System.",
    paragraphs: [
      "Combining satellite imagery, aerial sensing and intelligent analytics, Rayonix enables authorities to assess forest health, identify environmental anomalies, monitor wildlife movement and support informed forest management.",
    ],
  },
  // Doc "Capability Highlights": title + description only, no figure label.
  stats: [
    {
      value: "Satellite Intelligence",
      body: "Forest health and vegetation change assessment.",
    },
    {
      value: "Aerial Analytics",
      body: "Automated tree counting, density and plant health analysis.",
    },
    {
      value: "Wildlife Intelligence",
      body: "Animal identification, population counting and movement tracking.",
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
        title: "Forest Health Assessment",
        body: "Monitor vegetation health, density and growth patterns through satellite-based NDVI analysis.",
      },
      {
        title: "Environmental Anomaly Detection",
        body: "Identify and geotag vegetation disturbances and changes in forest health through periodic comparative analysis.",
      },
      {
        title: "Vegetation Analytics",
        body: "Enable automated tree counting, plant density assessment and plant vigour analysis through drone-based sensing.",
      },
      {
        title: "Wildlife Identification & Counting",
        body: "Detect, classify and count elephants, including differentiation between adults and calves.",
      },
      {
        title: "Wildlife Movement Tracking",
        body: "Monitor elephant movement and migration patterns across forest ranges and neighbouring districts to support human–wildlife conflict mitigation.",
      },
    ],
  },
  // Not used by the v2 layout.
  applications: { heading: "", items: [] },
  // Closure CTA unchanged per the doc (only the mailto subject follows the new page name).
  cta: {
    heading: "From Forest Monitoring to Actionable Intelligence.",
    text: "Connect with our team to explore intelligent forest surveillance solutions.",
    primary: { label: "Book a demo", href: "mailto:info@rayonix.in?subject=Forest%20Monitoring%20demo%20request" },
  },
};

export const pollutionMonitoring: SolutionPageContent = {
  slug: "pollution-monitoring",
  category: "Civil and Industrial Applications",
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
