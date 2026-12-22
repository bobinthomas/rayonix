export interface CountryMarker {
  id: string;
  country: string;
  region: string;
  role: string;
  isHQ?: boolean;
  /** Position on the 3D globe (degrees). */
  lat: number;
  lon: number;
  /** Flat fallback map: pixel position on the 1408 x 1369 world-map-2.webp. */
  origX: number;
  origY: number;
  /** Flat fallback map: preferred popup side. */
  align?: "left" | "center" | "right";
}

/** Partner countries, west → east: this is also the auto tour order. */
export const countryMarkers: CountryMarker[] = [
  {
    id: "usa",
    country: "United States",
    region: "North America",
    role: "Strategic AI & Unmanned Systems",
    lat: 39.5,
    lon: -80,
    origX: 325,
    origY: 608,
    align: "left",
  },
  {
    id: "uk",
    country: "United Kingdom",
    region: "Europe",
    role: "Defence Avionics & Communication",
    lat: 52.5,
    lon: -1.5,
    origX: 662,
    origY: 605,
    align: "center",
  },
  {
    id: "france",
    country: "France",
    region: "Europe",
    role: "Optical & Electro-Optical Systems",
    lat: 46.6,
    lon: 2.4,
    origX: 676,
    origY: 632,
    align: "center",
  },
  {
    id: "sweden",
    country: "Sweden",
    region: "Northern Europe",
    role: "Ground Penetrating Radar & Sensor Systems",
    lat: 60.1,
    lon: 15.6,
    origX: 765,
    origY: 565,
    align: "center",
  },
  {
    id: "south-africa",
    country: "South Africa",
    region: "Africa",
    role: "Tactical Mobility & Border Surveillance",
    lat: -29,
    lon: 25,
    origX: 775,
    origY: 875,
    align: "center",
  },
  {
    id: "israel",
    country: "Israel",
    region: "Middle East",
    role: "Battle-Tested Electro-Optics & C-UAS",
    lat: 31.3,
    lon: 34.9,
    origX: 828,
    origY: 660,
    align: "center",
  },
  {
    id: "india",
    country: "India",
    region: "South Asia",
    role: "Rayonix Central Command & Integration Hub",
    isHQ: true,
    lat: 20.6,
    lon: 78.9,
    origX: 1028,
    origY: 715,
    align: "center",
  },
  {
    id: "sri-lanka",
    country: "Sri Lanka",
    region: "South Asia",
    role: "Maritime & Regional Defence Partnerships",
    lat: 7.9,
    lon: 80.8,
    origX: 1044,
    origY: 770,
    align: "center",
  },
  {
    id: "singapore",
    country: "Singapore",
    region: "Southeast Asia",
    role: "Robotics & Subsurface Intelligence",
    lat: 1.35,
    lon: 103.8,
    origX: 1136,
    origY: 795,
    align: "center",
  },
  {
    id: "japan",
    country: "Japan",
    region: "East Asia",
    role: "Precision Photonics & Edge Compute",
    lat: 36.2,
    lon: 138.3,
    origX: 1335,
    origY: 625,
    align: "right",
  },
  {
    id: "australia",
    country: "Australia",
    region: "Oceania",
    role: "Maritime Domain Awareness & Early Warning",
    lat: -25.3,
    lon: 134,
    origX: 1320,
    origY: 890,
    align: "right",
  },
];
