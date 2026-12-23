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
      headline: ["Integrated", "Perimeter Defence."],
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
      heading: "Security Beyond Fixed Infrastructure.",
      paragraphs: [
        "Designed for dynamic and unfamiliar operational environments, SDRR brings integrated surveillance, situational awareness and protection to a unified vehicle-mounted architecture.",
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
      primary: { label: "Connect With Us", href: "mailto:info@rayonix.in?subject=SDRR%20demo%20request" },
    },
  },

  gmts: {
    layout: "v2",
    seo: {
      title: "GMTS — Intelligent Checkpoint Management | Solutions | Rayonix",
      description:
        "An integrated security solution combining AI-enabled identity recognition, movement monitoring and centralised intelligence management.",
    },
    hero: {
      eyebrow: "GRID MONITORING & TRACKING SYSTEM",
      headline: ["Intelligent", "Checkpoint Management."],
      intro:
        "An integrated security solution combining AI-enabled identity recognition, movement monitoring and centralised intelligence management.",
      cta: { label: "Book a Demo", href: "mailto:info@rayonix.in?subject=GMTS%20demo%20request" },
      badge: "Solution: GMTS // Grid Monitoring & Tracking System",
    },
    overview: {
      heading: "Beyond Identity Verification.",
      paragraphs: [
        "With GMTS, we bring identity recognition, movement records and information correlation into a unified operational environment, enabling enhanced situational awareness and informed security decision-making.",
      ],
    },
    stats: [
      {
        value: "Field-Deployed",
        label: "Operational Deployment",
        body: "Deployed in operational environments, GMTS supports intelligent checkpoint management, real-time identity verification and enhanced situational awareness.",
      },
      {
        value: "Connected Architecture",
        label: "Grid-Based Monitoring",
        body: "Enables centralised visibility across connected checkpoints, facilitating movement tracking, pattern recognition and cross-location behavioural analysis.",
      },
      {
        value: "Integrated Intelligence",
        label: "Multi-Source Intelligence Correlation",
        body: "Unifies identity, behavioural and relational intelligence within a common operational environment, enabling proactive threat identification and informed decision-making.",
      },
    ],
    capabilitiesEyebrow: "Core Capabilities",
    capabilities: {
      heading: "Unified Checkpoint Intelligence.",
      items: [
        {
          title: "Real-Time Identity Recognition & Tracking",
          body: "AI-enabled facial recognition and identity tracking across connected checkpoints.",
        },
        {
          title: "Behavioural & Pattern Analysis",
          body: "Analysis of movement history, behavioural patterns and anomalies across locations.",
        },
        {
          title: "Relationship Mapping",
          body: "Mapping of associations and relationships between individuals and networks.",
        },
        {
          title: "Individual Threat Index Assessment",
          body: "Generation of an individual-level threat index to support security screening and risk assessment.",
        },
        {
          title: "Integrated Intelligence & Decision Support",
          body: "Correlation of multi-source intelligence into actionable insights for informed operational decision-making.",
        },
      ],
    },
    cta: {
      heading: "Intelligence Beyond the Checkpoint.",
      text: "Connect with our team to discuss your operational requirements.",
      primary: { label: "Book a Demo", href: "mailto:info@rayonix.in?subject=GMTS%20demo%20request" },
    },
  },

  srop: {
    layout: "v2",
    seo: {
      title: "SROP — Intelligence-Led Convoy Security | Solutions | Rayonix",
      description:
        "An integrated convoy security solution combining aerial reconnaissance, intelligent anomaly detection and centralised operational intelligence.",
    },
    hero: {
      eyebrow: "SROP · Smartization of Road Opening Procedure",
      headline: ["Intelligence-Led", "Convoy Security."],
      intro:
        "An integrated convoy security solution combining aerial reconnaissance, intelligent anomaly detection and centralised operational intelligence.",
      cta: { label: "Book a Demo", href: "mailto:info@rayonix.in?subject=SROP%20demo%20request" },
      badge: "Solution: SROP // Smartization of Road Opening Procedure",
    },
    overview: {
      heading: "Beyond Conventional Convoy Protection.",
      paragraphs: [
        "Convoy security demands continuous awareness of evolving conditions across the operational environment.",
        "With SROP, we bring aerial surveillance, intelligent anomaly detection and command-level verification into a unified operational architecture, enabling proactive security assessments and informed decision-making.",
      ],
    },
    stats: [
      {
        value: "Field-Deployed",
        label: "Operational Deployment",
        body: "Deployed in operational environments, SROP supports intelligence-led convoy security and enhanced situational awareness.",
      },
      {
        value: "AI-Enabled",
        label: "Intelligent Anomaly Detection",
        body: "Leverages AI-driven visual analysis to identify environmental anomalies and deviations from established conditions.",
      },
      {
        value: "Integrated UAV Architecture",
        label: "Multi-Platform Aerial Intelligence",
        body: "Combines fixed-wing and multirotor UAV capabilities within a unified surveillance architecture, enabling comprehensive aerial situational awareness.",
      },
    ],
    capabilitiesEyebrow: "Core Capabilities",
    capabilities: {
      heading: "Proactive Aerial Convoy Surveillance.",
      items: [
        {
          title: "Aerial Reconnaissance",
          body: "High-resolution aerial surveillance for environmental assessment and situational awareness.",
        },
        {
          title: "Intelligent Anomaly Detection",
          body: "AI-enabled identification of visual anomalies and environmental deviations.",
        },
        {
          title: "Command-Level Verification",
          body: "Centralised visual assessment and verification of identified anomalies.",
        },
        {
          title: "Real-Time Convoy Surveillance",
          body: "Integrated electro-optical and infrared surveillance supporting continuous situational awareness during convoy movement.",
        },
        {
          title: "Integrated Operational Intelligence",
          body: "Consolidation of aerial intelligence and visual assessments to support informed decision-making.",
        },
      ],
    },
    cta: {
      heading: "A Proactive Approach to Convoy Security.",
      text: "Connect with our team to discuss your operational requirements.",
      primary: { label: "Book a Demo", href: "mailto:info@rayonix.in?subject=SROP%20demo%20request" },
    },
  },

  "ied-detection": {
    layout: "v2",
    seo: {
      title: "IED Detection — Subsurface Threat Detection | Solutions | Rayonix",
      description:
        "An integrated detection solution combining airborne sensing, multi-sensor intelligence and intelligent anomaly detection for early identification of concealed explosive threats.",
    },
    hero: {
      eyebrow: "IED DETECTION · SUBSURFACE INTELLIGENCE",
      headline: ["Subsurface", "Threat Detection."],
      intro:
        "An integrated detection solution combining airborne sensing, multi-sensor intelligence and intelligent anomaly detection for early identification of concealed explosive threats.",
      cta: { label: "Book a Demo", href: "mailto:info@rayonix.in?subject=IED%20Detection%20demo%20request" },
      badge: "Solution: IED Detection // Multi-Sensor Subsurface Sensing",
    },
    overview: {
      heading: "Intelligence Beyond the Visible.",
      paragraphs: [
        "Concealed threats demand detection capabilities that extend beyond conventional visual surveillance.",
        "With our IED Detection solution, we bring surface and subsurface sensing, intelligent anomaly detection and multi-sensor analysis into a unified operational architecture, supporting proactive threat assessment and enhanced personnel safety.",
      ],
    },
    stats: [
      {
        value: "Field-Trialled",
        label: "Operational Evaluation",
        body: "Evaluated in field environments, including Exercise Kharga Shakti, for concealed threat detection and route clearance applications.",
      },
      {
        value: "Multi-Sensor Architecture",
        label: "Integrated Detection Technologies",
        body: "Combines Ground Penetrating Radar (GPR), spectroscopy, magnetometry and photogrammetry within a unified sensing architecture to support comprehensive threat assessment.",
      },
      {
        value: "Terrain Adaptability",
        label: "Remote Detection Capabilities",
        body: "Designed for remote assessment across diverse and challenging terrains, including snow-covered, rocky and inaccessible environments, while minimising personnel exposure to potential hazards.",
      },
    ],
    capabilitiesEyebrow: "Core Capabilities",
    capabilities: {
      heading: "Multi-Sensor Concealed Threat Detection.",
      image: {
        src: "/assets/solutions/ied-cap.webp",
        alt: "Multi-sensor detection architecture",
      },
      items: [
        {
          title: "Concealed Threat Detection",
          body: "Airborne surface and subsurface sensing for early identification of potential concealed explosive threats.",
        },
        {
          title: "Multi-Sensor Intelligence",
          body: "Correlation of complementary sensor inputs to support comprehensive threat assessment.",
        },
        {
          title: "Intelligent Anomaly Detection",
          body: "Identification of environmental and subsurface anomalies for further assessment and verification.",
        },
        {
          title: "Multi-Terrain Surveillance",
          body: "Remote assessment of challenging, hazardous and inaccessible operational environments.",
        },
        {
          title: "Route Clearance & Decision Support",
          body: "Actionable intelligence and timely alerts to support route clearance operations while minimising personnel exposure to potential threats.",
        },
      ],
    },
    cta: {
      heading: "Extending Detection Beyond the Visible.",
      text: "Connect with our team to explore integrated threat detection solutions.",
      primary: { label: "Book a Demo", href: "mailto:info@rayonix.in?subject=IED%20Detection%20demo%20request" },
    },
  },

  "foliage-penetration": {
    layout: "v2",
    seo: {
      title: "Foliage Penetration — Intelligent Through-Cover Surveillance | Solutions | Rayonix",
      description:
        "A LiDAR-based surveillance solution designed to extend situational awareness across densely vegetated and visually obstructed environments.",
    },
    hero: {
      eyebrow: "FOLIAGE PENETRATION · 3D SPATIAL SENSING",
      headline: ["Intelligent", "Through-Cover Surveillance."],
      intro:
        "A LiDAR-based surveillance solution designed to extend situational awareness across densely vegetated and visually obstructed environments.",
      cta: { label: "Book a Demo", href: "mailto:info@rayonix.in?subject=Foliage%20Penetration%20demo%20request" },
      badge: "Solution: Foliage Penetration // Through-Cover Spatial Sensing",
    },
    overview: {
      heading: "Extending Visibility Through Natural Cover.",
      paragraphs: [
        "Dense vegetation and natural concealment present significant limitations to conventional surveillance systems.",
        "With our Foliage Penetration solution, we bring advanced spatial sensing and intelligent perception into an integrated surveillance architecture designed to enhance situational awareness in complex environments.",
      ],
    },
    stats: [
      {
        value: "Under Trials",
        label: "Operational Evaluation",
        body: "Currently undergoing trials to evaluate through-cover surveillance capabilities across diverse operational environments.",
      },
      {
        value: "LiDAR-Based Architecture",
        label: "Advanced Spatial Sensing",
        body: "Leverages three-dimensional spatial sensing and intelligent analytics to support environmental perception.",
      },
      {
        value: "Restricted-Visibility Surveillance",
        label: "Environmental Adaptability",
        body: "Designed for surveillance applications where dense vegetation, natural obstructions and limited illumination restrict conventional visibility.",
      },
    ],
    capabilitiesEyebrow: "Core Capabilities",
    capabilities: {
      heading: "Through-Cover Spatial Intelligence.",
      video: {
        src: "/assets/foliage-penetration-v2.mp4",
        poster: "/assets/banners/solution-foliage-penetration.webp",
      },
      items: [
        {
          title: "Through-Cover Surveillance",
          body: "Designed to extend situational awareness in environments characterised by dense foliage and natural cover.",
        },
        {
          title: "Intelligent Movement Detection",
          body: "Sensor-based detection and classification of human movement.",
        },
        {
          title: "3D Spatial Intelligence",
          body: "Spatial representation of the surrounding environment to support situational awareness.",
        },
        {
          title: "Environmental Perception",
          body: "Intelligent analysis of spatial information across complex and cluttered environments.",
        },
        {
          title: "Low-Light Surveillance",
          body: "Active sensing independent of ambient illumination.",
        },
      ],
    },
    cta: {
      heading: "Advancing Surveillance Through Spatial Intelligence.",
      text: "Connect with our team to explore emerging surveillance capabilities.",
      primary: { label: "Book a Demo", href: "mailto:info@rayonix.in?subject=Foliage%20Penetration%20demo%20request" },
    },
  },

  "warrior-drone-buddy": {
    layout: "v2",
    seo: {
      title: "Warrior Drone Buddy — Soldier-Centric Aerial Intelligence | Solutions | Rayonix",
      description:
        "A compact, hand-launched UAV platform integrating voice-controlled operation with aerial reconnaissance and surveillance capabilities for the individual soldier.",
    },
    hero: {
      eyebrow: "WARRIOR DRONE BUDDY · SOLDIER-CENTRIC UAV",
      headline: ["Soldier-Centric", "Aerial Intelligence."],
      intro:
        "A compact, hand-launched UAV platform integrating voice-controlled operation with aerial reconnaissance and surveillance capabilities for the individual soldier.",
      cta: { label: "Book a Demo", href: "mailto:info@rayonix.in?subject=Warrior%20Drone%20Buddy%20demo%20request" },
      badge: "Solution: Warrior Drone Buddy // Hand-Launched Tactical UAV",
    },
    overview: {
      heading: "The Self-Reliant Soldier.",
      paragraphs: [
        "Warrior Drone Buddy is a compact, soldier-portable aerial platform intended for reconnaissance, surveillance and loitering munition applications, integrating aerial technology with an intuitive human-machine interface.",
      ],
    },
    stats: [
      {
        value: "INNOYODHA",
        label: "Defence Innovation",
        body: "Selected under INNOYODHA for its soldier-centric approach to aerial technology.",
      },
      {
        value: "20-Minute Endurance",
        label: "Personal Aerial Intelligence",
        body: "A compact, hand-launched UAV designed to support rapid reconnaissance and aerial surveillance.",
      },
      {
        value: "Voice-Controlled",
        label: "Intuitive Human-Machine Interaction",
        body: "Integrates voice-based controls to simplify operator interaction with the aerial platform.",
      },
    ],
    capabilitiesEyebrow: "Core Capabilities",
    capabilities: {
      heading: "On-Demand Tactical Aerial Observation.",
      // Own image so the section keeps the original photo; the hero banner (hero-images.ts) is the launch photo.
      image: {
        src: "/assets/banners/solution-warrior-drone-buddy.webp",
        alt: "Warrior Drone Buddy UAV in flight over forested hills",
      },
      items: [
        {
          title: "Rapid Aerial Reconnaissance",
          body: "On-demand aerial observation for enhanced environmental awareness.",
        },
        {
          title: "Real-Time Surveillance",
          body: "Live aerial imagery supporting individual situational awareness and visual assessment.",
        },
        {
          title: "Hand-Launch Capability",
          body: "Compact, lightweight architecture designed for individual soldier portability.",
        },
        {
          title: "Intelligent Voice Control",
          body: "Voice-enabled operation through an intuitive human-machine interface.",
        },
      ],
    },
    cta: {
      heading: "Redefining Human–Machine Interaction.",
      text: "Connect with our team to explore emerging soldier-centric technologies.",
      primary: { label: "Connect With Us", href: "mailto:info@rayonix.in?subject=Warrior%20Drone%20Buddy%20enquiry" },
    },
  },

  // Solutions Doc (16mBA-4w2lZTEs-7auhw283O2V0qBjuVm6eGO2jCL9rQ), "Critical Infrastructure" tab.
  "critical-infrastructure-protection": {
    layout: "v2",
    seo: {
      title: "Critical Infrastructure Protection — Integrated Ground & Aerial Security | Solutions | Rayonix",
      description:
        "Layered protection against ground intrusions and aerial threats through integrated detection and response systems.",
    },
    hero: {
      eyebrow: "Integrated Ground & Aerial Security",
      headline: ["Two Domains.", "One Integrated Security Ecosystem."],
      intro:
        "Layered protection against ground intrusions and aerial threats through integrated detection and response systems.",
      cta: { label: "Explore capabilities", href: "#critical-infrastructure-protection-capabilities" },
      image: {
        src: "/assets/solutions/critical-infrastructure-protection/hero.webp",
        alt: "Offshore platform inside a layered protective dome tracking an approaching aerial threat",
      },
      badge: "Solution: Critical Infrastructure Protection // Ground & Aerial Security",
    },
    overview: {
      heading: "Every Threat. One Integrated Security Framework.",
      paragraphs: [
        "Combining electronic intrusion detection, digital fencing and counter-drone technologies to strengthen perimeter security across critical installations.",
      ],
    },
    stats: [
      {
        value: "3–6 m",
        label: "Intrusion Detection Precision",
        body: "Pinpoint localisation of fence disturbances through V-ALERT.",
      },
      {
        value: "Up to 4 km",
        label: "Counter-Drone Coverage",
        body: "Long-range electronic countermeasures against hostile drones.",
      },
      {
        value: "360°",
        label: "Aerial Threat Coverage",
        body: "Fixed jamming systems designed for all-direction protection.",
      },
    ],
    capabilitiesEyebrow: "Core Capabilities",
    capabilities: {
      image: {
        src: "/assets/solutions/critical-infrastructure-protection/capabilities.webp",
        alt: "Layered counter-drone coverage: hard-kill interceptor and netcatcher ranges, soft-kill RF jamming up to 4+ km",
        fit: "contain",
      },
      items: [
        {
          title: "Pinpoint Intrusion Detection",
          body: "Localising perimeter disturbances with 3–6 m detection precision through independent sensor alarms.",
        },
        {
          title: "Digital Electric Fencing",
          body: "High-voltage deterrence with continuous wire-break monitoring.",
        },
        {
          title: "RF Jamming & GNSS Spoofing",
          body: "Electronic countermeasures against unauthorised drone operations.",
        },
        {
          title: "Net-Based Drone Capture",
          body: "Physical interception of hostile drones while minimising collateral damage.",
        },
      ],
    },
    // The v2 layout has no Value Proposition section; drop the one from the older generated copy.
    valueProposition: undefined,
    cta: {
      heading: "Protection from Every Direction.",
      text: "Integrated ground and aerial defence for critical installations.",
      primary: {
        label: "Request a demo",
        href: "mailto:info@rayonix.in?subject=Critical%20Infrastructure%20Protection%20demo%20request",
      },
    },
  },
};
