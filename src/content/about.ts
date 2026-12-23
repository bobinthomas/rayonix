/** About Us page copy (client content, verbatim). */

export const ABOUT_HERO = {
  title: "About Us",
  paragraphs: [
    "Rayonix is an Indian defence deep-tech company focused on advancing defence and security capabilities through AI-led intelligence, autonomous systems, advanced engineering and manufacturing.",
    "At our core, we combine global technological expertise with indigenous engineering to develop integrated solutions focused on operational effectiveness and real-world deployments.",
  ],
};

export const VISION = {
  heading: "Vision",
  statement:
    "To strengthen India's sovereign defence capabilities in alignment with the vision of Atmanirbhar Bharat, through technology transfer, indigenous manufacturing, technology ownership and independent innovation.",
};

export const MISSION = {
  heading: "Mission",
  statement:
    "To address evolving defence and security requirements through the development, integration and deployment of advanced, mission-ready technologies.",
};

export type Leader = {
  name: string;
  title: string;
  bio: string;
  photo: { src: string; alt: string };
  linkedin: string | null;
};

export const LEADERSHIP_HEADING = "Leadership";

export const LEADERS: Leader[] = [
  {
    name: "RAVI JANARTHANAN",
    title: "Founder",
    bio: "A technology entrepreneur and ecosystem builder driving global technology partnerships, strategic collaborations and indigenous capability development.",
    photo: { src: "/assets/ravi-janarthanan.webp", alt: "Ravi Janarthanan, Founder" },
    linkedin: null,
  },
  {
    name: "AMIT PANDE",
    title: "Co-Founder | Managing Director",
    bio: "A defence industry leader driving strategic growth, business expansion and operational excellence through institutional and industry partnerships.",
    photo: { src: "/assets/amit-pande.webp", alt: "Amit Pande, Co-Founder | Managing Director" },
    linkedin: null,
  },
];

export const OUR_TECHNOLOGY = {
  heading: "Our Technology",
  paragraphs: [
    "Our technology portfolio is backed by global operational experience, combat-proven performance and international defence standards, including NATO-compliant and IDF-deployed systems.",
    "With end-to-end capabilities spanning product development, engineering, system integration, manufacturing and deployment, we translate global technological expertise into indigenous defence capabilities.",
  ],
};

export const ABOUT_SEO = {
  title: "About Us",
  description:
    "Rayonix is an Indian defence deep-tech company focused on advancing defence and security capabilities through AI-led intelligence, autonomous systems, advanced engineering and manufacturing.",
};
