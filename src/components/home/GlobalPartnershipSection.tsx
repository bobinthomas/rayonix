"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import TransformingHeading from "@/components/ui/TransformingHeading";

interface CountryMarker {
  id: string;
  country: string;
  region: string;
  role: string;
  isHQ?: boolean;
  // Exact continental pixel coordinates on the 1408 x 1369 World Map 2.png
  origX: number;
  origY: number;
  align?: "left" | "center" | "right";
}

const countryMarkers: CountryMarker[] = [
  {
    id: "usa",
    country: "United States",
    region: "North America",
    role: "Strategic AI & Unmanned Systems",
    origX: 325,
    origY: 608,
    align: "left",
  },
  {
    id: "uk",
    country: "United Kingdom",
    region: "Europe",
    role: "Defence Avionics & Communication",
    origX: 662,
    origY: 605,
    align: "center",
  },
  {
    id: "france",
    country: "France",
    region: "Europe",
    role: "Optical & Electro-Optical Systems",
    origX: 676,
    origY: 632,
    align: "center",
  },
  {
    id: "sweden",
    country: "Sweden",
    region: "Northern Europe",
    role: "Ground Penetrating Radar & Sensor Systems",
    origX: 765,
    origY: 565,
    align: "center",
  },
  {
    id: "south-africa",
    country: "South Africa",
    region: "Africa",
    role: "Tactical Mobility & Border Surveillance",
    origX: 775,
    origY: 875,
    align: "center",
  },
  {
    id: "israel",
    country: "Israel",
    region: "Middle East",
    role: "Battle-Tested Electro-Optics & C-UAS",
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
    origX: 1028,
    origY: 715,
    align: "center",
  },
  {
    id: "sri-lanka",
    country: "Sri Lanka",
    region: "South Asia",
    role: "Maritime & Regional Defence Partnerships",
    origX: 1044,
    origY: 770,
    align: "center",
  },
  {
    id: "singapore",
    country: "Singapore",
    region: "Southeast Asia",
    role: "Robotics & Subsurface Intelligence",
    origX: 1136,
    origY: 795,
    align: "center",
  },
  {
    id: "japan",
    country: "Japan",
    region: "East Asia",
    role: "Precision Photonics & Edge Compute",
    origX: 1335,
    origY: 625,
    align: "right",
  },
  {
    id: "australia",
    country: "Australia",
    region: "Oceania",
    role: "Maritime Domain Awareness & Early Warning",
    origX: 1320,
    origY: 890,
    align: "right",
  },
];

// Partner logos, in Figma display order (7 per row from md up: 14 logos = 2 equal rows; 2 per row on mobile).
const partners = [
  { name: "XTEND", file: "xtend" },
  { name: "Hivebotics", file: "hivebotics" },
  { name: "Orca Optronics", file: "orca-optronics" },
  { name: "KIRO", file: "kiro" },
  { name: "GMafcon Security Technologies", file: "gmafcon" },
  { name: "Rayonix partner mark", file: "a-mark" },
  { name: "OSINT Losena Ltd.", file: "osint-losena" },
  { name: "Frenel Imaging", file: "frenel-imaging" },
  { name: "Guideline Geo", file: "guideline-geo" },
  { name: "Cirotta", file: "cirotta" },
  { name: "Vanguard Systems Ltd.", file: "vanguard-systems" },
  { name: "Ariel Photonics", file: "ariel-photonics" },
  { name: "Innoviz Technologies", file: "innoviz" },
  { name: "Tyndall FX", file: "tyndall-fx" },
];

/** Auto tour: each marker is highlighted with its popup in turn (west → east, array order). */
const TOUR_STEP_MS = 3200;
/** After a tap (touch has no mouseleave), the tapped marker stays open this long before the tour resumes. */
const TAP_HOLD_MS = 6000;

// Popup box in SVG user units (the map is scaled with the 1408-wide viewBox).
const POPUP_W = 260;
const POPUP_H = 96;

export default function GlobalPartnershipSection() {
  // Marker the visitor is pointing at, focusing or has tapped; pauses the tour.
  const [userMarker, setUserMarker] = useState<string | null>(null);
  const [tourIndex, setTourIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const markerRefs = useRef<Record<string, SVGGElement | null>>({});
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Popup side, measured on screen: the map is cropped (slice) on narrow screens, so the static
  // `align` hint can push the popup off the edge.
  const [popupAlign, setPopupAlign] = useState<CountryMarker["align"]>("center");

  const touring = inView && !reducedMotion;
  const activeMarker = userMarker ?? (touring ? countryMarkers[tourIndex].id : null);
  const activePopup = countryMarkers.find((m) => m.id === activeMarker) ?? null;

  // Run the tour only while the section is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /** Is the marker inside the visible width of the section? (Narrow screens crop the map's sides.) */
  const isOnScreen = (id: string) => {
    const el = markerRefs.current[id];
    const box = sectionRef.current?.getBoundingClientRect();
    if (!el || !box) return true;
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    return x > box.left + 16 && x < box.right - 16;
  };

  useEffect(() => {
    if (!touring || userMarker) return;
    const id = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setTourIndex((i) => {
        // Next marker that is actually on screen; stay put if none is.
        for (let step = 1; step <= countryMarkers.length; step++) {
          const next = (i + step) % countryMarkers.length;
          if (isOnScreen(countryMarkers[next].id)) return next;
        }
        return i;
      });
    }, TOUR_STEP_MS);
    return () => clearInterval(id);
  }, [touring, userMarker]);

  // When the tour (re)starts, skip ahead if the current marker is cropped off screen (e.g. USA on phones).
  useEffect(() => {
    if (!touring) return;
    setTourIndex((i) => {
      if (isOnScreen(countryMarkers[i].id)) return i;
      const first = countryMarkers.findIndex((m) => isOnScreen(m.id));
      return first === -1 ? i : first;
    });
  }, [touring]);

  // Place the popup so it stays inside the section horizontally.
  useLayoutEffect(() => {
    if (!activePopup) return;
    const el = markerRefs.current[activePopup.id];
    const box = sectionRef.current?.getBoundingClientRect();
    const scale = svgRef.current?.getScreenCTM()?.a ?? 1;
    if (!el || !box) return;
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const half = (POPUP_W / 2) * scale;
    if (x - half < box.left + 8) setPopupAlign("left");
    else if (x + half > box.right - 8) setPopupAlign("right");
    else setPopupAlign(activePopup.align ?? "center");
  }, [activePopup]);

  useEffect(() => () => {
    if (tapTimer.current) clearTimeout(tapTimer.current);
  }, []);

  /** Visitor takes over: show this marker and continue the tour from it afterwards. */
  const holdMarker = (id: string) => {
    if (tapTimer.current) clearTimeout(tapTimer.current);
    setUserMarker(id);
    setTourIndex(countryMarkers.findIndex((m) => m.id === id));
  };
  const releaseMarker = () => {
    if (tapTimer.current) clearTimeout(tapTimer.current);
    setUserMarker(null);
  };
  // Touch fires mouseenter and click together, so a tap always opens (never toggles) and holds the popup.
  const tapMarker = (id: string) => {
    holdMarker(id);
    tapTimer.current = setTimeout(() => {
      tapTimer.current = null;
      setUserMarker(null);
    }, TAP_HOLD_MS);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[1060px] lg:min-h-[1340px] bg-[#071629] text-[#f5f6f6] pt-[96px] lg:pt-[116px] pb-[60px] overflow-hidden flex flex-col justify-between rounded-none"
      aria-label="Global Technology and Indian Defence Capability"
      data-node-id="354:2941"
    >
      {/* 1. Background 3D Sci-Fi World Map & Tactical Markers inside Unified SVG Coordinate Space
          Using World Map 2.png (1408x1369). The top portion (0-450px) naturally blends into #071629
          providing organic dark breathing room for the header text. All markers are locked to their
          continental landmasses in the shared 1408x1369 coordinate space. The whole SVG drifts slowly
          (.map-drift) and an auto tour highlights each marker with its popup in turn. */}
      <div className="absolute inset-0 select-none overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 1408 1369"
          preserveAspectRatio="xMidYMin slice"
          ref={svgRef}
          className="map-drift w-full h-full pointer-events-none"
          role="region"
          aria-label="Interactive Global Defence Network Map"
        >
          <defs>
            <filter id="hud-glow-red" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#e22328" floodOpacity="0.85" />
            </filter>
          </defs>

          {/* Base Map Graphic — World Map 2 */}
          <image
            href="/assets/world-map-2.webp"
            width={1408}
            height={1369}
            preserveAspectRatio="none"
          />

          {/* Pinned Tactical Markers — Coincident with map landmasses at all viewports */}
          {countryMarkers.map((marker) => {
            const isActive = activeMarker === marker.id;
            return (
              <g
                key={marker.id}
                ref={(el) => {
                  markerRefs.current[marker.id] = el;
                }}
                transform={`translate(${marker.origX}, ${marker.origY})`}
                className={`cursor-pointer focus:outline-none group ${isActive ? "is-active" : ""}`}
                style={{ pointerEvents: "all" }}
                role="button"
                tabIndex={0}
                aria-label={`${marker.country}: ${marker.role}`}
                onMouseEnter={() => holdMarker(marker.id)}
                onMouseLeave={releaseMarker}
                onClick={() => tapMarker(marker.id)}
                onFocus={() => holdMarker(marker.id)}
                onBlur={releaseMarker}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    tapMarker(marker.id);
                  }
                }}
              >
                <title>{`${marker.country}: ${marker.role}`}</title>

                {/* Expanded hit target circle — 32px radius (64px diameter) */}
                <circle r={32} fill="#000000" fillOpacity={0.001} style={{ pointerEvents: "all" }} />

                {/* SMIL Animated Radar Pulse Ring */}
                <circle r={marker.isHQ ? 5 : 4} fill="#e22328" style={{ pointerEvents: "none" }}>
                  <animate
                    attributeName="r"
                    values={marker.isHQ ? "5; 24; 28" : "4; 18; 22"}
                    dur={marker.isHQ ? "1.8s" : "2.6s"}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values={marker.isHQ ? "0.85; 0.25; 0" : "0.75; 0.2; 0"}
                    dur={marker.isHQ ? "1.8s" : "2.6s"}
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Active: a wider "lock-on" ring that pulses while the marker is highlighted */}
                {isActive && (
                  <circle r={14} fill="none" stroke="#e22328" strokeWidth={1.5} style={{ pointerEvents: "none" }}>
                    <animate attributeName="r" values="10; 34" dur="1.4s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" values="0.9; 0" dur="1.4s" repeatCount="indefinite" />
                  </circle>
                )}

                {/* Secondary Ring */}
                <circle
                  r={isActive ? (marker.isHQ ? 11 : 9) : (marker.isHQ ? 8 : 6)}
                  fill="#e22328"
                  fillOpacity={isActive ? 0.4 : marker.isHQ ? 0.35 : 0.2}
                  stroke="#e22328"
                  strokeWidth={1}
                  strokeOpacity={isActive || marker.isHQ ? 0.9 : 0.6}
                  className="transition-all duration-300 motion-reduce:transition-none"
                  style={{ pointerEvents: "none" }}
                />

                {/* Core Solid Red Target Dot */}
                <circle
                  r={isActive ? (marker.isHQ ? 6 : 5) : (marker.isHQ ? 4.5 : 3.5)}
                  fill="#e22328"
                  filter="url(#hud-glow-red)"
                  className="transition-all duration-300 motion-reduce:transition-none"
                  style={{ pointerEvents: "none" }}
                />

                {/* Inner Center White Dot */}
                <circle r={marker.isHQ ? 1.8 : 1.4} fill="#ffffff" fillOpacity={0.95} style={{ pointerEvents: "none" }} />

              </g>
            );
          })}

          {/* Popup layer: drawn after every marker so it always sits on top of neighbouring markers. */}
          {activePopup && (
            <g transform={`translate(${activePopup.origX}, ${activePopup.origY})`} style={{ pointerEvents: "none" }}>
              {/* Tactical HUD popup (country + role) via SVG foreignObject; the box sits at the bottom of the
                  foreignObject so the notch always touches the marker whatever the text height. */}
              <foreignObject
                x={popupAlign === "left" ? -24 : popupAlign === "right" ? -POPUP_W + 24 : -POPUP_W / 2}
                y={-POPUP_H - 14}
                width={POPUP_W}
                height={POPUP_H}
                className="overflow-visible pointer-events-none"
                aria-hidden="true"
              >
                <div className="flex h-full w-full flex-col justify-end">
                  <div
                    key={activePopup.id}
                    className="map-popup-in relative bg-[#080f12]/95 backdrop-blur-md px-3.5 py-2.5 rounded-[2px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.85)] select-none flex flex-col gap-1 w-full"
                  >
                    {/* Corner Hairline Brackets */}
                    <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#e22328]" />
                    <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-[#e22328]" />
                    <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-[#e22328]" />
                    <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#e22328]" />

                    {/* Header Row: Country Name + HQ tag */}
                    <div className="flex items-center justify-between gap-2 w-full">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full bg-[#e22328] ${activePopup.isHQ ? "animate-pulse" : ""}`} />
                        <span className="text-[13px] font-bold text-[#f5f6f6] tracking-wide uppercase font-sans">
                          {activePopup.country}
                        </span>
                      </div>
                      {activePopup.isHQ && (
                        <span className="text-[9px] font-mono tracking-wider px-1 bg-[#e22328]/20 text-[#e22328] font-bold border border-[#e22328]/40 rounded-[2px]">
                          HQ
                        </span>
                      )}
                    </div>

                    {/* Role */}
                    <span className="text-[11px] leading-[15px] text-[#bdc4c8] font-sans">{activePopup.role}</span>

                    {/* Downward Pointer Notch */}
                    <div
                      className={`absolute top-full w-2 h-2 -mt-1 bg-[#080f12] border-r border-b border-white/20 rotate-45 ${
                        popupAlign === "left"
                          ? "left-[20px]"
                          : popupAlign === "right"
                          ? "right-[20px]"
                          : "left-1/2 -translate-x-1/2"
                      }`}
                    />
                  </div>
                </div>
              </foreignObject>
            </g>
          )}
        </svg>
      </div>

      {/* 2. Content Container: Strict Left-Flush Alignment of Header, Subtext, and Logos Card
          pointer-events-none allows mouse events to pass through directly to the underlying map dots */}
      <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col justify-between flex-1 gap-12 lg:gap-20 pointer-events-none">
        {/* Editorial Content with Decrypt Animation matching Figma node 354:2945 */}
        <div className="w-full pointer-events-auto">
          <TransformingHeading
            as="h2"
            segments={[
              {
                text: "Global Technology.",
                className: "text-[#f5f6f6]",
              },
              {
                text: "\nIndian Defence Capability",
                className: "text-[#f5f6f6]",
              },
              {
                text: ".",
                className: "text-[#e22328] font-bold",
              },
            ]}
            accentDot={false}
            className="type-hero"
          />

          <p className="type-body-lg text-[#bdc4c8] max-w-[1080px] mt-6">
            We bring field-proven defence technologies from across the world to India through strategic global partnerships, combining international expertise with local integration and deployment capabilities.
          </p>
        </div>

        {/* 3. Global Partner Logos Card matching Figma node 354:2952
            Strictly aligned edge-to-edge with the 1256px container column */}
        <div
          className="w-full bg-white/[0.08] backdrop-blur-md p-[10px] sm:p-[12px] rounded-[4px] border border-white/10 shadow-2xl pointer-events-auto"
          data-node-id="354:2952"
        >
          <ul
            className="rounded-[2px] bg-[#f6f7f9] p-4 sm:p-6 lg:p-8 grid grid-cols-2 md:grid-cols-7 gap-3 sm:gap-4 lg:gap-[14px]"
            data-node-id="354:2953"
            aria-label="Global defence and technology partners"
          >
            {partners.map((partner) => (
              <li
                key={partner.file}
                className="relative aspect-[263/243] rounded-[8px] border border-[#e4e7ec] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
              >
                <Image
                  src={`/assets/partners/${partner.file}.webp`}
                  alt={partner.name}
                  width={526}
                  height={486}
                  sizes="(max-width: 767px) 45vw, (max-width: 1279px) 14vw, 175px"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
