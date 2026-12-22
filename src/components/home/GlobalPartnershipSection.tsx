"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react";
import Image from "next/image";
import TransformingHeading from "@/components/ui/TransformingHeading";
import MarkerPopup from "./global-map/MarkerPopup";
import { countryMarkers, type CountryMarker } from "./global-map/markers";
import type { Globe3DProps } from "./global-map/Globe3D";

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

/** Auto tour step on the flat map: each marker is highlighted with its popup in turn (west → east). */
const FLAT_STEP_MS = 3200;
/** Auto tour step on the globe: ~1.6 s turn + hold with the popup open. */
const GLOBE_STEP_MS = 4800;
/** After a tap (touch has no mouseleave), the tapped marker stays open this long before the tour resumes. */
const TAP_HOLD_MS = 6000;

// Flat map popup box in SVG user units (the map is scaled with the 1408-wide viewBox).
const POPUP_W = 260;
const POPUP_H = 96;

/** The globe is used from md up, with motion allowed and WebGL available; otherwise the flat map. */
function canUseGlobe() {
  if (!window.matchMedia("(min-width: 768px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function GlobalPartnershipSection() {
  // Marker the visitor is pointing at, focusing or has tapped; pauses the tour.
  const [userMarker, setUserMarker] = useState<string | null>(null);
  const [tourIndex, setTourIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [nearView, setNearView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  // Globe: eligible on this device, and ready (first frame drawn) for the crossfade.
  const [globeWanted, setGlobeWanted] = useState(false);
  const [globeReady, setGlobeReady] = useState(false);
  const [globeFailed, setGlobeFailed] = useState(false);
  // 3D globe component (three.js), loaded in the browser when the section approaches the viewport.
  const [Globe3D, setGlobe3D] = useState<ComponentType<Globe3DProps> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const markerRefs = useRef<Record<string, SVGGElement | null>>({});
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Flat map popup side, measured on screen: the map is cropped (slice) on narrow screens.
  const [popupAlign, setPopupAlign] = useState<CountryMarker["align"]>("center");

  const globeMode = globeWanted && globeReady && !globeFailed;
  const touring = inView && !reducedMotion;
  const tourMarker = countryMarkers[tourIndex];
  const activeMarker = userMarker ?? (touring ? tourMarker.id : null);
  const activePopup = countryMarkers.find((m) => m.id === activeMarker) ?? null;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    // Tour runs only while the section is on screen; the globe loads a little before that.
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    const near = new IntersectionObserver(([entry]) => entry.isIntersecting && setNearView(true), { rootMargin: "600px 0px" });
    io.observe(el);
    near.observe(el);
    return () => {
      io.disconnect();
      near.disconnect();
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setReducedMotion(mq.matches);
      setGlobeWanted(canUseGlobe());
    };
    update();
    mq.addEventListener("change", update);
    wide.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      wide.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!globeWanted || !nearView || Globe3D || globeFailed) return;
    // Not next/dynamic: Cloudflare's next-on-pages cannot resolve a lazy chunk nested in the
    // home page's own lazy sections ("async__chunk_N is not defined" on the edge). Next inlines
    // `typeof window` per bundle, so this import() is dropped from the server bundle entirely.
    if (typeof window !== "undefined") {
      import("./global-map/Globe3D")
        .then((m) => setGlobe3D(() => m.default))
        .catch(() => setGlobeFailed(true));
    }
  }, [globeWanted, nearView, Globe3D, globeFailed]);

  /** Flat map only: is the marker inside the visible width of the section? (Narrow screens crop the map.) */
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
    const id = setInterval(
      () => {
        if (document.visibilityState !== "visible") return;
        setTourIndex((i) => {
          // The globe turns to every marker; the flat map skips markers cropped off screen.
          for (let step = 1; step <= countryMarkers.length; step++) {
            const next = (i + step) % countryMarkers.length;
            if (globeMode || isOnScreen(countryMarkers[next].id)) return next;
          }
          return i;
        });
      },
      globeMode ? GLOBE_STEP_MS : FLAT_STEP_MS,
    );
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [touring, userMarker, globeMode]);

  // Flat map: when the tour (re)starts, skip ahead if the current marker is cropped off screen (e.g. USA on phones).
  useEffect(() => {
    if (!touring || globeMode) return;
    setTourIndex((i) => {
      if (isOnScreen(countryMarkers[i].id)) return i;
      const first = countryMarkers.findIndex((m) => isOnScreen(m.id));
      return first === -1 ? i : first;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [touring, globeMode]);

  // Flat map: place the popup so it stays inside the section horizontally.
  useLayoutEffect(() => {
    if (!activePopup || globeMode) return;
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
  }, [activePopup, globeMode]);

  useEffect(
    () => () => {
      if (tapTimer.current) clearTimeout(tapTimer.current);
    },
    [],
  );

  /** Visitor points at a marker: show it and pause the tour (the tour continues from it afterwards). */
  const holdMarker = useCallback((id: string, moveTour: boolean) => {
    if (tapTimer.current) {
      clearTimeout(tapTimer.current);
      tapTimer.current = null;
    }
    setUserMarker(id);
    if (moveTour) setTourIndex(countryMarkers.findIndex((m) => m.id === id));
  }, []);
  const releaseMarker = useCallback(() => {
    if (tapTimer.current) {
      clearTimeout(tapTimer.current);
      tapTimer.current = null;
    }
    setUserMarker(null);
  }, []);
  /** Tap / click / Enter: open and hold the marker (touch fires mouseenter and click together, so never toggle). */
  const tapMarker = useCallback(
    (id: string) => {
      holdMarker(id, true);
      tapTimer.current = setTimeout(() => {
        tapTimer.current = null;
        setUserMarker(null);
      }, TAP_HOLD_MS);
    },
    [holdMarker],
  );

  // Globe callbacks: hovering shows the popup in place (turning under the cursor would be jumpy);
  // clicking or focusing turns the globe to the marker.
  const onGlobeHover = useCallback((id: string | null) => (id ? holdMarker(id, false) : releaseMarker()), [holdMarker, releaseMarker]);
  const onGlobeReady = useCallback(() => setGlobeReady(true), []);
  const onGlobeError = useCallback(() => setGlobeFailed(true), []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[1060px] lg:min-h-[1340px] bg-[#071629] text-[#f5f6f6] pt-[96px] lg:pt-[116px] pb-[60px] overflow-hidden flex flex-col justify-between rounded-none"
      aria-label="Global Technology and Indian Defence Capability"
      data-node-id="354:2941"
    >
      {/* 1a. 3D globe (md+, motion allowed, WebGL). Fades in over the flat map once its first frame is drawn. */}
      {Globe3D && globeWanted && !globeFailed && (
        <div
          className={`absolute inset-0 select-none transition-opacity duration-700 ${globeReady ? "opacity-100" : "opacity-0"}`}
          role="region"
          aria-label="Interactive Global Defence Network Map"
        >
          <Globe3D
            markers={countryMarkers}
            targetId={tourMarker.id}
            popupId={activeMarker}
            running={inView}
            onHover={onGlobeHover}
            onSelect={tapMarker}
            onReady={onGlobeReady}
            onError={onGlobeError}
          />
        </div>
      )}

      {/* 1b. Flat map (phones, reduced motion, no WebGL, and the placeholder until the globe is ready):
          World Map 2.png (1408x1369) with markers locked to their landmasses in the shared 1408x1369
          coordinate space. The whole SVG drifts slowly (.map-drift) and an auto tour highlights each
          marker with its popup in turn. */}
      <div
        className={`absolute inset-0 select-none overflow-hidden pointer-events-none transition-[opacity,visibility] duration-700 ${
          globeMode ? "opacity-0 invisible" : "opacity-100 visible"
        }`}
        aria-hidden={globeMode || undefined}
      >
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
          <image href="/assets/world-map-2.webp" width={1408} height={1369} preserveAspectRatio="none" />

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
                style={{ pointerEvents: globeMode ? "none" : "all" }}
                role="button"
                tabIndex={globeMode ? -1 : 0}
                aria-label={`${marker.country}: ${marker.role}`}
                onMouseEnter={() => holdMarker(marker.id, true)}
                onMouseLeave={releaseMarker}
                onClick={() => tapMarker(marker.id)}
                onFocus={() => holdMarker(marker.id, true)}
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
                <circle r={32} fill="#000000" fillOpacity={0.001} />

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
                  r={isActive ? (marker.isHQ ? 11 : 9) : marker.isHQ ? 8 : 6}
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
                  r={isActive ? (marker.isHQ ? 6 : 5) : marker.isHQ ? 4.5 : 3.5}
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

          {/* Popup layer: drawn after every marker so it always sits on top of neighbouring markers.
              The box sits at the bottom of the foreignObject so the notch touches the marker. */}
          {activePopup && !globeMode && (
            <g transform={`translate(${activePopup.origX}, ${activePopup.origY})`} style={{ pointerEvents: "none" }}>
              <foreignObject
                x={popupAlign === "left" ? -24 : popupAlign === "right" ? -POPUP_W + 24 : -POPUP_W / 2}
                y={-POPUP_H - 14}
                width={POPUP_W}
                height={POPUP_H}
                className="overflow-visible pointer-events-none"
              >
                <div className="flex h-full w-full flex-col justify-end">
                  <MarkerPopup key={activePopup.id} marker={activePopup} align={popupAlign ?? "center"} className="w-full" />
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
