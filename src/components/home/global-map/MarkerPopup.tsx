import React from "react";
import type { CountryMarker } from "./markers";

/**
 * Tactical HUD popup (country + role) with a pointer notch on its bottom edge.
 * Shared by the flat map (inside an SVG foreignObject) and the 3D globe overlay.
 * `align` says which side of the marker the box extends to; the notch follows.
 */
export default function MarkerPopup({
  marker,
  align,
  className = "",
}: {
  marker: CountryMarker;
  align: "left" | "center" | "right";
  className?: string;
}) {
  return (
    <div
      className={`map-popup-in relative bg-[#080f12]/95 backdrop-blur-md px-3.5 py-2.5 rounded-[2px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.85)] select-none flex flex-col gap-1 ${className}`}
      aria-hidden="true"
    >
      {/* Corner Hairline Brackets */}
      <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#e22328]" />
      <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-[#e22328]" />
      <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-[#e22328]" />
      <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#e22328]" />

      {/* Header Row: Country Name + HQ tag */}
      <div className="flex items-center justify-between gap-2 w-full">
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full bg-[#e22328] ${marker.isHQ ? "animate-pulse" : ""}`} />
          <span className="text-[13px] font-bold text-[#f5f6f6] tracking-wide uppercase font-sans">{marker.country}</span>
        </div>
        {marker.isHQ && (
          <span className="text-[9px] font-mono tracking-wider px-1 bg-[#e22328]/20 text-[#e22328] font-bold border border-[#e22328]/40 rounded-[2px]">
            HQ
          </span>
        )}
      </div>

      {/* Role */}
      <span className="text-[11px] leading-[15px] text-[#bdc4c8] font-sans">{marker.role}</span>

      {/* Downward Pointer Notch */}
      <div
        className={`absolute top-full w-2 h-2 -mt-1 bg-[#080f12] border-r border-b border-white/20 rotate-45 ${
          align === "left" ? "left-[20px]" : align === "right" ? "right-[20px]" : "left-1/2 -translate-x-1/2"
        }`}
      />
    </div>
  );
}
