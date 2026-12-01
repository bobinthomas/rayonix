"use client";

import { useEffect, useState } from "react";

export type AnchorItem = {
  id: string;
  number: string;
  name: string;
};

export default function CapabilitiesAnchorNav({ items }: { items: AnchorItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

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
      { rootMargin: "-30% 0px -50% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Capability areas"
      className="fixed left-5 xl:left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-start gap-3"
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveId(item.id)}
            aria-current={active ? "location" : undefined}
            aria-label={`${item.number} ${item.name}`}
            className={`group inline-flex items-center gap-2.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e22328] ${
              active
                ? "px-2.5 py-1.5 border border-[#e22328] text-[#e22328]"
                : "py-0.5 text-[#7f8a91] hover:text-[#e22328]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-px bg-current transition-all duration-200 ${
                active ? "w-6" : "w-4 group-hover:w-6"
              }`}
            />
            <span
              className={`type-caption font-mono tabular-nums ${
                active ? "font-semibold" : ""
              }`}
            >
              {item.number}
            </span>
            {active && (
              <span className="type-caption font-medium tracking-[0.02em] whitespace-nowrap">
                {item.name}
              </span>
            )}
          </a>
        );
      })}
    </nav>
  );
}
