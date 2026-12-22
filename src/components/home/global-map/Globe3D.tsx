"use client";

/**
 * Home "Global Technology" section · 3D globe (Option 2).
 *
 * three.js draws only the sphere (land mask + procedural relief, see scripts/build-globe-texture.mjs)
 * and its atmosphere rim, on a transparent canvas framed as a horizon like the original artwork.
 * Markers and the popup are HTML in an overlay, positioned every frame from the globe's rotation
 * (written through refs, never React state).
 *
 * Load this file only in the browser (GlobalPartnershipSection imports it inside a `typeof window`
 * check): it imports three at module level.
 */

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import MarkerPopup from "./MarkerPopup";
import type { CountryMarker } from "./markers";

// ---- Framing (fractions of the section) -------------------------------------------------
/** Top of the globe (horizon line), from the top of the section. */
const HORIZON_Y = 0.36;
/** Where the active marker settles, from the top of the section. */
const FOCUS_Y = 0.57;
/** Globe radius as a multiple of the section width (large = flatter horizon). */
const RADIUS_PER_WIDTH = 0.72;
/** Atmosphere shell size relative to the globe. */
const ATMO_SCALE = 1.03;

// ---- Motion ------------------------------------------------------------------------------
/** Time to turn from one marker to the next. */
const TURN_MS = 1600;
/** Slow eastward drift while holding on a marker (radians / second). */
const DRIFT = THREE.MathUtils.degToRad(0.5);

const POPUP_W = 260;
const MAX_DPR = 1.5;

const DEG = Math.PI / 180;

/** Unit vector for a lat/lon on three's SphereGeometry UV layout (lon 0 at +x, lon 90E at -z). */
function latLonToVec(lat: number, lon: number) {
  const la = lat * DEG;
  const lo = lon * DEG;
  return new THREE.Vector3(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo));
}

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const hexToVec3 = (hex: string) => {
  const c = new THREE.Color(hex);
  return new THREE.Vector3(c.r, c.g, c.b);
};

const EARTH_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vP;
  void main() {
    vUv = uv;
    vP = position;
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EARTH_FRAG = /* glsl */ `
  uniform sampler2D uMask;
  uniform vec3 uOceanNear;
  uniform vec3 uOceanFar;
  uniform vec3 uLandLo;
  uniform vec3 uLandHi;
  uniform vec3 uAtmo;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vP;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    // 3 octaves: the finest detail stays a few pixels wide on screen (no shimmering).
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // Crisp coastline from the bilinear-filtered mask.
    float m = texture2D(uMask, vUv).r;
    float w = max(fwidth(m), 0.015);
    float land = smoothstep(0.5 - w, 0.5 + w, m);

    // Embossed relief on land (procedural, so the mask file stays small): a height field whose
    // screen-space slope lights it from the upper left, like the original artwork.
    float h = fbm(vP * 42.0) * 0.6 + (1.0 - abs(fbm(vP * 70.0) * 2.0 - 1.0)) * 0.4;
    vec2 grad = vec2(dFdx(h), dFdy(h));
    vec3 bump = normalize(vec3(-grad * 9.0, 1.0));
    float emboss = clamp(dot(bump, normalize(vec3(-0.55, 0.55, 0.65))), 0.0, 1.0);
    vec3 landCol = mix(uLandLo, uLandHi, clamp(0.15 + emboss * 0.85 + (h - 0.5) * 0.35, 0.0, 1.0));

    // Ocean lightens towards the horizon.
    float facing = clamp(vN.z, 0.0, 1.0);
    vec3 ocean = mix(uOceanFar, uOceanNear, smoothstep(0.0, 0.9, facing));
    // Faint shoreline glow on the water side.
    float shore = (1.0 - land) * smoothstep(0.12, 0.5, m);
    ocean += uAtmo * shore * 0.18;

    vec3 col = mix(ocean, landCol, land);

    // Soft key light from above, then atmospheric haze at the limb.
    float light = 0.78 + 0.3 * clamp(dot(vN, normalize(vec3(-0.15, 0.85, 0.5))), 0.0, 1.0);
    col *= light;
    float rim = pow(1.0 - facing, 3.0);
    col = mix(col, uAtmo, rim * 0.8);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const ATMO_VERT = /* glsl */ `
  varying vec3 vN;
  void main() {
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMO_FRAG = /* glsl */ `
  uniform vec3 uAtmo;
  uniform float uZEdge;
  varying vec3 vN;
  void main() {
    // Back faces of the shell: brightest right at the globe's limb, fading outwards.
    float t = clamp(-vN.z / uZEdge, 0.0, 1.0);
    // Thin bright rim plus a soft haze.
    float i = pow(t, 6.0) * 0.9 + pow(t, 2.0) * 0.25;
    gl_FragColor = vec4(uAtmo, i);
  }
`;

export interface Globe3DProps {
  markers: CountryMarker[];
  /** The globe turns to bring this marker to the focus point. */
  targetId: string;
  /** Marker whose popup should show (shown for the target once the turn has finished). */
  popupId: string | null;
  /** Render loop on/off (section on screen). */
  running: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  onReady: () => void;
  onError: () => void;
}

export default function Globe3D({ markers, targetId, popupId, running, onHover, onSelect, onReady, onError }: Globe3DProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const markerEls = useRef<Record<string, HTMLButtonElement | null>>({});
  const popupEl = useRef<HTMLDivElement>(null);

  // Live values read by the render loop.
  const live = useRef({
    running,
    targetId,
    shownId: null as string | null,
    pos: {} as Record<string, { x: number; y: number; facing: number }>,
  });
  // Marker the globe has finished turning to (the target's popup waits for it).
  const [settledId, setSettledId] = useState<string | null>(null);
  const [popupAlign, setPopupAlign] = useState<"left" | "center" | "right">("center");
  // Set by the scene effect: turn to a new target / (re)start the render loop.
  const retarget = useRef<(id: string) => void>(() => {});
  const startLoop = useRef<() => void>(() => {});

  const shownId = popupId && (popupId !== targetId || settledId === targetId) ? popupId : null;
  const shownMarker = markers.find((m) => m.id === shownId) ?? null;

  live.current.running = running;
  live.current.shownId = shownId;

  // ---- Scene setup (once) ----------------------------------------------------------------
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    // A fresh canvas per mount: a disposed renderer's context is lost for good, so a remount
    // (React strict mode, page transitions) must not reuse the old canvas.
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 w-full h-full";
    canvas.setAttribute("aria-hidden", "true");
    wrap.insertBefore(canvas, wrap.firstChild);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      canvas.remove();
      onError();
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);

    const globe = new THREE.Group();
    scene.add(globe);

    const earthGeo = new THREE.SphereGeometry(1, 256, 128);
    const earthMat = new THREE.ShaderMaterial({
      vertexShader: EARTH_VERT,
      fragmentShader: EARTH_FRAG,
      uniforms: {
        uMask: { value: null },
        uOceanNear: { value: hexToVec3("#0b1f38") },
        uOceanFar: { value: hexToVec3("#1c3a5e") },
        uLandLo: { value: hexToVec3("#45566b") },
        uLandHi: { value: hexToVec3("#b8c5d3") },
        uAtmo: { value: hexToVec3("#8cc4f2") },
      },
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    globe.add(earth);

    const atmoGeo = new THREE.SphereGeometry(1, 256, 128);
    const atmoMat = new THREE.ShaderMaterial({
      vertexShader: ATMO_VERT,
      fragmentShader: ATMO_FRAG,
      uniforms: {
        uAtmo: { value: hexToVec3("#cfe6ff") },
        uZEdge: { value: Math.sqrt(1 - 1 / (ATMO_SCALE * ATMO_SCALE)) },
      },
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const atmo = new THREE.Mesh(atmoGeo, atmoMat);
    atmo.renderOrder = 1;
    scene.add(atmo);

    const markerVecs = Object.fromEntries(markers.map((m) => [m.id, latLonToVec(m.lat, m.lon)]));
    const byId = Object.fromEntries(markers.map((m) => [m.id, m]));

    // Layout (px), recomputed on resize.
    const L = { W: 1, H: 1, R: 1, horizonY: 0, centerY: 0, phiFocus: 0 };
    const layout = () => {
      const W = wrap.clientWidth || 1;
      const H = wrap.clientHeight || 1;
      const R = W * RADIUS_PER_WIDTH;
      const horizonY = H * HORIZON_Y;
      L.W = W;
      L.H = H;
      L.R = R;
      L.horizonY = horizonY;
      L.centerY = horizonY + R; // globe centre, px from the top
      L.phiFocus = Math.asin(THREE.MathUtils.clamp(1 - (H * FOCUS_Y - horizonY) / R, -1, 1));

      renderer.setSize(W, H, false);
      camera.left = -W / 2;
      camera.right = W / 2;
      camera.top = H / 2;
      camera.bottom = -H / 2;
      camera.near = 0.1;
      camera.far = R * 6;
      camera.position.set(0, 0, R * 3);
      camera.updateProjectionMatrix();

      globe.scale.setScalar(R);
      globe.position.set(0, H / 2 - L.centerY, 0);
      atmo.scale.setScalar(R * ATMO_SCALE);
      atmo.position.copy(globe.position);
    };

    /** Rotation (x tilt, y spin) that brings a marker to the focus point. */
    const anglesFor = (id: string) => {
      const m = byId[id];
      return { a: m.lat * DEG - L.phiFocus, b: -Math.PI / 2 - m.lon * DEG };
    };

    // Rotation state.
    const rot = { a: 0, b: 0 };
    let tween: { from: { a: number; b: number }; to: { a: number; b: number }; start: number } | null = null;

    layout();
    const first = anglesFor(live.current.targetId);
    rot.a = first.a;
    rot.b = first.b;

    retarget.current = (id: string) => {
      const to = anglesFor(id);
      // Shortest way round (tour steps are always eastward and < 180°, so it keeps one direction).
      let db = to.b - rot.b;
      db = ((((db + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
      tween = { from: { ...rot }, to: { a: to.a, b: rot.b + db }, start: performance.now() };
    };

    const tmp = new THREE.Vector3();
    const place = () => {
      globe.rotation.set(rot.a, rot.b, 0, "XYZ");
      for (const m of markers) {
        tmp.copy(markerVecs[m.id]).applyEuler(globe.rotation);
        const x = L.W / 2 + tmp.x * L.R;
        const y = L.centerY - tmp.y * L.R;
        const facing = tmp.z;
        live.current.pos[m.id] = { x, y, facing };
        const el = markerEls.current[m.id];
        if (el) {
          const o = THREE.MathUtils.smoothstep(facing, 0.06, 0.22) * (y < L.H ? 1 : 0);
          el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          el.style.opacity = String(o);
          el.style.visibility = o < 0.05 ? "hidden" : "visible";
        }
      }
      const sid = live.current.shownId;
      if (sid && popupEl.current) {
        const p = live.current.pos[sid];
        popupEl.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      }
    };

    let raf = 0;
    let last = performance.now();
    let loaded = false;
    // The texture can finish loading after this mount was cleaned up (strict mode, quick navigation).
    let disposed = false;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (tween) {
        const t = Math.min((now - tween.start) / TURN_MS, 1);
        const e = easeInOutCubic(t);
        rot.a = tween.from.a + (tween.to.a - tween.from.a) * e;
        rot.b = tween.from.b + (tween.to.b - tween.from.b) * e;
        if (t >= 1) {
          tween = null;
          setSettledId(live.current.targetId);
        }
      } else {
        rot.b -= DRIFT * dt;
      }
      place();
      renderer.render(scene, camera);
      raf = live.current.running && document.visibilityState === "visible" ? requestAnimationFrame(frame) : 0;
    };
    const start = () => {
      if (!raf && loaded && live.current.running && document.visibilityState === "visible") {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    startLoop.current = start;

    const texture = new THREE.TextureLoader().load(
      "/assets/globe/land-mask.webp",
      () => {
        if (disposed) return;
        loaded = true;
        place();
        renderer.render(scene, camera);
        setSettledId(live.current.targetId);
        onReady();
        start();
      },
      undefined,
      () => {
        if (!disposed) onError();
      },
    );
    texture.colorSpace = THREE.NoColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    earthMat.uniforms.uMask.value = texture;

    const ro = new ResizeObserver(() => {
      layout();
      if (!tween) rot.a = anglesFor(live.current.targetId).a;
      if (loaded) {
        place();
        renderer.render(scene, camera);
      }
    });
    ro.observe(wrap);
    document.addEventListener("visibilitychange", start);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", start);
      startLoop.current = () => {};
      retarget.current = () => {};
      texture.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
    // Scene is built once; live values are read through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Resume the loop when the section comes back on screen.
  useEffect(() => {
    if (running) startLoop.current();
  }, [running]);

  // Turn to a new target.
  useEffect(() => {
    if (live.current.targetId === targetId) return;
    live.current.targetId = targetId;
    retarget.current(targetId);
    startLoop.current();
  }, [targetId]);

  // Keep the popup inside the section: flip it to the side with room.
  useLayoutEffect(() => {
    if (!shownId) return;
    const p = live.current.pos[shownId];
    const W = wrapRef.current?.clientWidth ?? 0;
    if (!p || !W) return;
    if (p.x - POPUP_W / 2 < 16) setPopupAlign("left");
    else if (p.x + POPUP_W / 2 > W - 16) setPopupAlign("right");
    else setPopupAlign("center");
    if (popupEl.current) popupEl.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
  }, [shownId]);

  const popupLeft = popupAlign === "left" ? -24 : popupAlign === "right" ? -(POPUP_W - 24) : -POPUP_W / 2;

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden">
      {/* The canvas is created by the scene effect (see above). */}
      <div className="absolute inset-0 pointer-events-none">
        {markers.map((m) => {
          const isActive = m.id === shownId;
          return (
            <button
              key={m.id}
              ref={(el) => {
                markerEls.current[m.id] = el;
              }}
              type="button"
              aria-label={`${m.country}: ${m.role}`}
              className="absolute left-0 top-0 -ml-8 -mt-8 w-16 h-16 rounded-full pointer-events-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e22328]/70"
              style={{ opacity: 0, visibility: "hidden", willChange: "transform, opacity" }}
              onMouseEnter={() => onHover(m.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onSelect(m.id)}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(m.id)}
            >
              <svg viewBox="-32 -32 64 64" className="w-16 h-16 overflow-visible" aria-hidden="true">
                <defs>
                  <filter id={`glow-${m.id}`} x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#e22328" floodOpacity="0.85" />
                  </filter>
                </defs>
                {/* Radar pulse */}
                <circle r={m.isHQ ? 5 : 4} fill="#e22328">
                  <animate attributeName="r" values={m.isHQ ? "5; 24; 28" : "4; 18; 22"} dur={m.isHQ ? "1.8s" : "2.6s"} repeatCount="indefinite" />
                  <animate attributeName="opacity" values={m.isHQ ? "0.85; 0.25; 0" : "0.75; 0.2; 0"} dur={m.isHQ ? "1.8s" : "2.6s"} repeatCount="indefinite" />
                </circle>
                {/* Lock-on ring while highlighted */}
                {isActive && (
                  <circle r={14} fill="none" stroke="#e22328" strokeWidth={1.5}>
                    <animate attributeName="r" values="10; 30" dur="1.4s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" values="0.9; 0" dur="1.4s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle
                  r={isActive ? (m.isHQ ? 11 : 9) : m.isHQ ? 8 : 6}
                  fill="#e22328"
                  fillOpacity={isActive ? 0.4 : m.isHQ ? 0.35 : 0.2}
                  stroke="#e22328"
                  strokeWidth={1}
                  strokeOpacity={isActive || m.isHQ ? 0.9 : 0.6}
                  className="transition-all duration-300"
                />
                <circle
                  r={isActive ? (m.isHQ ? 6 : 5) : m.isHQ ? 4.5 : 3.5}
                  fill="#e22328"
                  filter={`url(#glow-${m.id})`}
                  className="transition-all duration-300"
                />
                <circle r={m.isHQ ? 1.8 : 1.4} fill="#ffffff" fillOpacity={0.95} />
              </svg>
            </button>
          );
        })}

        {/* Popup, positioned on the active marker every frame */}
        {shownMarker && (
          <div ref={popupEl} className="absolute left-0 top-0 w-0 h-0" style={{ willChange: "transform" }}>
            <div className="absolute bottom-[20px]" style={{ left: popupLeft, width: POPUP_W }}>
              <MarkerPopup key={shownMarker.id} marker={shownMarker} align={popupAlign} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
