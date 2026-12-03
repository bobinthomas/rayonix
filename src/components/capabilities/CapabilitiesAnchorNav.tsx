"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const FLAP_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function SplitFlapLabel({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);
  const prevTextRef = useRef(text);

  useEffect(() => {
    if (prevTextRef.current === text) return;
    prevTextRef.current = text;

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = 12;
    const timer = window.setInterval(() => {
      frame += 1;
      const lockedCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < lockedCount) return ch;
          return FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)];
        })
        .join("");
      setDisplay(next);

      if (frame >= totalFrames) {
        window.clearInterval(timer);
        setDisplay(text);
      }
    }, 38);

    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <span className="truncate tracking-[0.02em]" aria-label={text}>
      {display}
    </span>
  );
}

export type AnchorItem = {
  id: string;
  number: string;
  name: string;
};

export default function CapabilitiesAnchorNav({ items }: { items: AnchorItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [open, setOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 80) {
        setNavVisible(true);
      } else if (y - lastScrollYRef.current > 6) {
        setNavVisible(false);
      } else if (lastScrollYRef.current - y > 6) {
        setNavVisible(true);
      }
      lastScrollYRef.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const activeItem = items.find((i) => i.id === activeId) ?? items[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    setOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className={`sticky z-40 w-full bg-[#080f12]/95 backdrop-blur-md border-b border-[#253035] py-3.5 transition-[top] duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
        navVisible ? "top-[80px]" : "top-0"
      }`}
    >
      <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex justify-center">
        <div ref={containerRef} className="relative w-full max-w-[520px]">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-label="Jump to capability section"
            className="w-full flex items-center justify-between gap-4 px-4 py-3 border border-[#e22328] bg-[#080f12] text-[#e22328] transition-colors duration-200 hover:bg-[#10181c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e22328]"
          >
            <span className="flex items-center gap-2.5 type-body font-medium truncate">
              <SplitFlapLabel text={`${activeItem?.number ?? ""} ${activeItem?.name ?? ""}`.trim()} />
            </span>
            <ChevronDown
              className={`size-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                open ? "rotate-180" : "rotate-0"
              }`}
              aria-hidden="true"
            />
          </button>

          <div
            role="listbox"
            aria-label="Capability sections"
            className={`absolute left-0 right-0 mt-1 border border-[#e22328]/70 bg-[#080f12]/95 backdrop-blur-md shadow-2xl origin-top transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              open
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 -translate-y-2 pointer-events-none"
            }`}
          >
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left type-small transition-colors duration-150 border-b border-[#253035] last:border-b-0 ${
                    isActive
                      ? "bg-[#e22328]/15 text-[#e22328] font-medium"
                      : "text-[#bdc4c8] hover:bg-[#10181c] hover:text-white"
                  }`}
                >
                  <span className="font-mono tabular-nums text-[#e22328]">{item.number}</span>
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
