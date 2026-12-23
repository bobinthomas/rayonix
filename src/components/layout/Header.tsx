"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search } from "lucide-react";
import MobileMenu from "./MobileMenu";
import SearchOverlay from "./SearchOverlay";
import MegaMenu, { MegaMenuTab } from "./MegaMenu";

const COMPANY_PREFIXES = [
  "/about",
  "/ecosystem",
  "/capabilities",
  "/platforms",
  "/news",
  "/blog",
  "/careers",
  "/contact",
];

function getActiveRouteTab(pathname: string | null): MegaMenuTab | null {
  if (!pathname) return null;
  if (pathname.startsWith("/subsurface") || pathname.startsWith("/domains/subsurface")) {
    return "subsurface";
  }
  if (pathname.startsWith("/surface") || pathname.startsWith("/domains/surface")) {
    return "surface";
  }
  if (pathname.startsWith("/aerial") || pathname.startsWith("/domains/aerial")) {
    return "aerial";
  }
  if (pathname.startsWith("/solutions")) {
    return "solutions";
  }
  if (COMPANY_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return "company";
  }
  return null;
}

export default function Header() {
  const pathname = usePathname();
  const activeRouteTab = getActiveRouteTab(pathname);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // Element to refocus when search closes (the icon that opened it, or whatever had focus for Ctrl+K)
  const searchReturnFocusRef = useRef<HTMLElement | null>(null);
  const [activeMegaTab, setActiveMegaTab] = useState<MegaMenuTab | null>(null);
  const [displayTab, setDisplayTab] = useState<MegaMenuTab>("subsurface");
  const headerRef = useRef<HTMLDivElement>(null);
  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    setIsScrolled(window.scrollY > 12);
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);

      if (y <= 80) {
        setIsHeaderVisible(true);
      } else if (y - lastScrollYRef.current > 6) {
        setIsHeaderVisible(false);
      } else if (lastScrollYRef.current - y > 6) {
        setIsHeaderVisible(true);
      }
      lastScrollYRef.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTabEnter = (tab: MegaMenuTab) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setDisplayTab(tab);
    setActiveMegaTab(tab);
  };

  const handleCloseMegaMenu = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      setActiveMegaTab(null);
    }, 150);
  };

  const handleCancelClose = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const openSearch = (trigger?: HTMLElement | null) => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    searchReturnFocusRef.current =
      trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setActiveMegaTab(null);
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    searchReturnFocusRef.current?.focus({ preventScroll: true });
  };

  const openSearchRef = useRef(openSearch);
  openSearchRef.current = openSearch;

  // Ctrl+K / Cmd+K opens site search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isMenuOpen = activeMegaTab !== null;
  const showHeader = isHeaderVisible || isMenuOpen || mobileMenuOpen || searchOpen;
  const isTabHighlighted = (tab: MegaMenuTab) =>
    activeMegaTab !== null ? activeMegaTab === tab : activeRouteTab === tab;

  useEffect(() => {
    if (typeof document !== "undefined") {
      if (isMenuOpen) {
        document.documentElement.classList.add("megamenu-open");
      } else {
        document.documentElement.classList.remove("megamenu-open");
      }
    }
    return () => {
      if (typeof document !== "undefined") {
        document.documentElement.classList.remove("megamenu-open");
      }
    };
  }, [isMenuOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && activeMegaTab) {
      e.preventDefault();
      setActiveMegaTab(null);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setActiveMegaTab(null);
    }
  };

  return (
    <>
      <div
        ref={headerRef}
        onMouseLeave={handleCloseMegaMenu}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        className={`fixed top-0 left-0 right-0 min-[700px]:top-4 min-[700px]:left-4 min-[700px]:right-4 z-50 transform transition-transform motion-reduce:transition-none duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform ${
          !showHeader
            ? "-translate-y-[calc(100%+20px)]"
            : isScrolled
            ? "translate-y-0 min-[700px]:-translate-y-4"
            : "translate-y-0"
        }`}
      >
        {/* Persistent invariant-height Header (80px at all times: zero layout jump) */}
        <header
          className={`h-[80px] w-full flex items-center transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isMenuOpen
              ? "bg-[#10181c] border-b border-x border-[#253035]"
              : isScrolled
              ? "bg-[#080f12]/95 backdrop-blur-[20px] backdrop-saturate-[180%] border-b border-x border-[#253035]"
              : "bg-transparent border-b border-x border-transparent"
          }`}
        >
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex items-center justify-between">
            {/* 1. Left Section: Logo */}
            <div className="flex items-center min-w-[160px] lg:w-[220px]">
              <Link
                href="/"
                onClick={() => setActiveMegaTab(null)}
                className="flex items-center group focus:outline-none focus-visible:ring-1 focus-visible:ring-rayonix-accent"
                aria-label="Rayonix Home"
              >
                <div className="relative w-[144px] h-[40px]">
                  <Image
                    src="/assets/rayonix-logo.svg"
                    alt="Rayonix"
                    width={144}
                    height={40}
                    priority
                    className="object-contain"
                  />
                </div>
              </Link>
            </div>

            {/* 2. Middle / Center Section: Operational Domains */}
            <nav
              className="hidden md:flex flex-1 items-center justify-center gap-8 lg:gap-12 h-[80px]"
              aria-label="Domain Navigation"
            >
              {/* Subsurface */}
              <div
                onMouseEnter={() => handleTabEnter("subsurface")}
                onMouseLeave={handleCloseMegaMenu}
                className={`relative flex items-center h-full transition-colors duration-200 ${
                  isTabHighlighted("subsurface")
                    ? "border-b-[3px] border-[#e22328]"
                    : "border-b-[3px] border-transparent"
                }`}
              >
                <Link
                  href="/domains/subsurface"
                  prefetch={false}
                  aria-current={activeRouteTab === "subsurface" ? "true" : undefined}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("subsurface");
                    }
                  }}
                  className={`inline-flex items-center type-small font-medium transition-colors outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] py-2 ${
                    isTabHighlighted("subsurface") ? "text-white" : "text-[#f5f6f6] hover:text-white"
                  }`}
                >
                  <span>Subsurface</span>
                </Link>
                <button
                  type="button"
                  aria-expanded={activeMegaTab === "subsurface"}
                  aria-controls="rayonix-mega-menu-panel"
                  aria-haspopup="true"
                  aria-label="Toggle Subsurface navigation menu"
                  onClick={() =>
                    activeMegaTab === "subsurface"
                      ? setActiveMegaTab(null)
                      : handleTabEnter("subsurface")
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("subsurface");
                    }
                  }}
                  className="ml-1 p-1 inline-flex items-center justify-center text-[#f5f6f6]/70 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] rounded-[2px]"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeMegaTab === "subsurface"
                        ? "rotate-180 text-[#e22328]"
                        : "text-[#f5f6f6]/70"
                    }`}
                  />
                </button>
              </div>

              {/* Surface */}
              <div
                onMouseEnter={() => handleTabEnter("surface")}
                onMouseLeave={handleCloseMegaMenu}
                className={`relative flex items-center h-full transition-colors duration-200 ${
                  isTabHighlighted("surface")
                    ? "border-b-[3px] border-[#e22328]"
                    : "border-b-[3px] border-transparent"
                }`}
              >
                <Link
                  href="/domains/surface"
                  prefetch={false}
                  aria-current={activeRouteTab === "surface" ? "true" : undefined}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("surface");
                    }
                  }}
                  className={`inline-flex items-center type-small font-medium transition-colors outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] py-2 ${
                    isTabHighlighted("surface") ? "text-white" : "text-[#f5f6f6] hover:text-white"
                  }`}
                >
                  <span>Surface</span>
                </Link>
                <button
                  type="button"
                  aria-expanded={activeMegaTab === "surface"}
                  aria-controls="rayonix-mega-menu-panel"
                  aria-haspopup="true"
                  aria-label="Toggle Surface navigation menu"
                  onClick={() =>
                    activeMegaTab === "surface"
                      ? setActiveMegaTab(null)
                      : handleTabEnter("surface")
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("surface");
                    }
                  }}
                  className="ml-1 p-1 inline-flex items-center justify-center text-[#f5f6f6]/70 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] rounded-[2px]"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeMegaTab === "surface"
                        ? "rotate-180 text-[#e22328]"
                        : "text-[#f5f6f6]/70"
                    }`}
                  />
                </button>
              </div>

              {/* Aerial */}
              <div
                onMouseEnter={() => handleTabEnter("aerial")}
                onMouseLeave={handleCloseMegaMenu}
                className={`relative flex items-center h-full transition-colors duration-200 ${
                  isTabHighlighted("aerial")
                    ? "border-b-[3px] border-[#e22328]"
                    : "border-b-[3px] border-transparent"
                }`}
              >
                <Link
                  href="/domains/aerial"
                  prefetch={false}
                  aria-current={activeRouteTab === "aerial" ? "true" : undefined}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("aerial");
                    }
                  }}
                  className={`inline-flex items-center type-small font-medium transition-colors outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] py-2 ${
                    isTabHighlighted("aerial") ? "text-white" : "text-[#f5f6f6] hover:text-white"
                  }`}
                >
                  <span>Aerial</span>
                </Link>
                <button
                  type="button"
                  aria-expanded={activeMegaTab === "aerial"}
                  aria-controls="rayonix-mega-menu-panel"
                  aria-haspopup="true"
                  aria-label="Toggle Aerial navigation menu"
                  onClick={() =>
                    activeMegaTab === "aerial"
                      ? setActiveMegaTab(null)
                      : handleTabEnter("aerial")
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("aerial");
                    }
                  }}
                  className="ml-1 p-1 inline-flex items-center justify-center text-[#f5f6f6]/70 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] rounded-[2px]"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeMegaTab === "aerial"
                        ? "rotate-180 text-[#e22328]"
                        : "text-[#f5f6f6]/70"
                    }`}
                  />
                </button>
              </div>
            </nav>

            {/* 3. Right Section: Solutions & Company */}
            <div className="hidden md:flex items-center justify-end gap-8 lg:gap-10 min-w-[160px] lg:w-[220px] h-[80px]">
              {/* Solutions */}
              <div
                onMouseEnter={() => handleTabEnter("solutions")}
                onMouseLeave={handleCloseMegaMenu}
                className={`relative flex items-center h-full transition-colors duration-200 ${
                  isTabHighlighted("solutions")
                    ? "border-b-[3px] border-[#e22328]"
                    : "border-b-[3px] border-transparent"
                }`}
              >
                <Link
                  href="/solutions"
                  prefetch={false}
                  aria-current={activeRouteTab === "solutions" ? "true" : undefined}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("solutions");
                    }
                  }}
                  className={`inline-flex items-center type-small font-medium transition-colors outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] py-2 ${
                    isTabHighlighted("solutions") ? "text-white" : "text-[#f5f6f6] hover:text-white"
                  }`}
                >
                  <span>Solutions</span>
                </Link>
                <button
                  type="button"
                  aria-expanded={activeMegaTab === "solutions"}
                  aria-controls="rayonix-mega-menu-panel"
                  aria-haspopup="true"
                  aria-label="Toggle Solutions navigation menu"
                  onClick={() =>
                    activeMegaTab === "solutions"
                      ? setActiveMegaTab(null)
                      : handleTabEnter("solutions")
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("solutions");
                    }
                  }}
                  className="ml-1 p-1 inline-flex items-center justify-center text-[#f5f6f6]/70 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] rounded-[2px]"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeMegaTab === "solutions"
                        ? "rotate-180 text-[#e22328]"
                        : "text-[#f5f6f6]/70"
                    }`}
                  />
                </button>
              </div>

              {/* Company */}
              <div
                onMouseEnter={() => handleTabEnter("company")}
                onMouseLeave={handleCloseMegaMenu}
                className={`relative flex items-center h-full transition-colors duration-200 ${
                  isTabHighlighted("company")
                    ? "border-b-[3px] border-[#e22328]"
                    : "border-b-[3px] border-transparent"
                }`}
              >
                <Link
                  href="/about"
                  prefetch={false}
                  aria-current={activeRouteTab === "company" ? "true" : undefined}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("company");
                    }
                  }}
                  className={`inline-flex items-center type-small font-medium transition-colors outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] py-2 ${
                    isTabHighlighted("company") ? "text-white" : "text-[#f5f6f6] hover:text-white"
                  }`}
                >
                  <span>Company</span>
                </Link>
                <button
                  type="button"
                  aria-expanded={activeMegaTab === "company"}
                  aria-controls="rayonix-mega-menu-panel"
                  aria-haspopup="true"
                  aria-label="Toggle Company navigation menu"
                  onClick={() =>
                    activeMegaTab === "company"
                      ? setActiveMegaTab(null)
                      : handleTabEnter("company")
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                      e.preventDefault();
                      handleTabEnter("company");
                    }
                  }}
                  className="ml-1 p-1 inline-flex items-center justify-center text-[#f5f6f6]/70 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] rounded-[2px]"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      activeMegaTab === "company"
                        ? "rotate-180 text-[#e22328]"
                        : "text-[#f5f6f6]/70"
                    }`}
                  />
                </button>
              </div>

              {/* Search (far right) */}
              <button
                type="button"
                onClick={(e) => openSearch(e.currentTarget)}
                aria-haspopup="dialog"
                aria-expanded={searchOpen}
                aria-label="Search the site"
                title="Search (Ctrl+K)"
                className="-mr-2 p-2 inline-flex items-center justify-center text-[#f5f6f6] hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e22328] rounded-[2px] transition-colors"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>
            </div>

            {/* Mobile: Search + Menu Trigger */}
            <div className="md:hidden flex items-center gap-1">
              <button
                type="button"
                onClick={(e) => openSearch(e.currentTarget)}
                aria-haspopup="dialog"
                aria-expanded={searchOpen}
                className="p-2 text-white hover:text-rayonix-accent focus:outline-none"
                aria-label="Search the site"
              >
                <Search className="w-[22px] h-[22px]" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-white hover:text-rayonix-accent focus:outline-none"
                aria-label="Open Mobile Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </header>

        {/* Sigmoid Curtain Dropdown: Outer clipped container (overflow-hidden) */}
        <div
          onMouseEnter={handleCancelClose}
          className={`absolute top-full left-0 right-0 overflow-hidden transition-[opacity,visibility] duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isMenuOpen
              ? "opacity-100 visible pointer-events-auto"
              : "opacity-0 invisible pointer-events-none"
          }`}
          style={{ zIndex: 2100 }}
        >
          {/* Inner sliding container */}
          <div
            className={`w-full transform transition-transform motion-reduce:transition-none duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform ${
              isMenuOpen ? "translate-y-0" : "-translate-y-full"
            }`}
          >
            <MegaMenu
              activeTab={displayTab}
              onClose={() => setActiveMegaTab(null)}
            />
          </div>
        </div>
      </div>

      {/* Site search (rendered outside the transformed header so it covers the viewport) */}
      <SearchOverlay isOpen={searchOpen} onClose={closeSearch} />

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
