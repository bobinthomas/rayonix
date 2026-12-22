"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { searchSite, SEARCH_INDEX, type SearchEntry } from "@/content/search-index";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_LINK_HREFS = ["/solutions", "/domains/subsurface", "/domains/surface", "/domains/aerial", "/contact"];
const QUICK_LINKS: SearchEntry[] = QUICK_LINK_HREFS.map((href) =>
  SEARCH_INDEX.find((e) => e.href === href),
).filter((e): e is SearchEntry => Boolean(e));

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => searchSite(query), [query]);
  const hasQuery = query.trim().length > 0;

  // Reset on open, focus the input, lock body scroll
  useEffect(() => {
    if (!isOpen) return;
    setQuery("");
    setActiveIndex(0);
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown" && results.length > 0) {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp" && results.length > 0) {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      go(results[activeIndex].href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[2200] flex justify-center px-4 sm:px-6 pt-20 sm:pt-28 pb-6 bg-[#080f12]/80 backdrop-blur-[12px] anim-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Search the site"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[720px] h-fit max-h-full flex flex-col bg-[#10181c] border border-[#253035] rounded-[4px] shadow-[0_24px_64px_rgba(0,0,0,0.5)] overflow-hidden">
        {/* Input row */}
        <div className="flex items-center gap-3 px-5 h-16 border-b border-[#253035]">
          <Search className="w-5 h-5 shrink-0 text-[#e22328]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search products, solutions and pages"
            aria-label="Search the site"
            role="combobox"
            aria-expanded={hasQuery && results.length > 0}
            aria-controls={listId}
            aria-activedescendant={hasQuery && results[activeIndex] ? `${listId}-${activeIndex}` : undefined}
            autoComplete="off"
            spellCheck={false}
            className="flex-1 min-w-0 bg-transparent type-body-lg text-[#f5f6f6] placeholder:text-[#64748b] outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-1.5 text-[#bdc4c8] hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] rounded-[2px]"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto">
          {!hasQuery && (
            <div className="px-5 py-5 flex flex-col gap-3">
              <p className="type-eyebrow text-[#64748b]">Quick links</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={false}
                    onClick={onClose}
                    className="px-3 py-1.5 type-small text-[#f5f6f6] border border-[#253035] rounded-[2px] hover:border-[#e22328] hover:text-white transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e22328]"
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {hasQuery && results.length === 0 && (
            <p className="px-5 py-8 type-body text-[#bdc4c8]">
              No results for &ldquo;{query.trim()}&rdquo;. Try a product, domain or solution name.
            </p>
          )}

          {hasQuery && results.length > 0 && (
            <ul id={listId} role="listbox" aria-label="Search results" className="py-2">
              {results.map((entry, i) => {
                const active = i === activeIndex;
                return (
                  <li key={entry.href} id={`${listId}-${i}`} role="option" aria-selected={active}>
                    <Link
                      href={entry.href}
                      prefetch={false}
                      onClick={onClose}
                      onMouseEnter={() => setActiveIndex(i)}
                      tabIndex={-1}
                      className={`group flex items-center gap-4 px-5 py-3 border-l-2 transition-colors ${
                        active ? "bg-[#182227] border-[#e22328]" : "border-transparent"
                      }`}
                    >
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <span className="text-[11px] font-medium text-[#64748b]">{entry.group}</span>
                        <span className="type-body font-medium text-[#f5f6f6]">{entry.title}</span>
                        <span className="type-small text-[#bdc4c8] truncate">{entry.description}</span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-colors ${active ? "text-[#e22328]" : "text-[#253035]"}`}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
