"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface SolutionCardItem {
  title: string;
  description: string;
  href: string;
  imageSrc: string;
}

export default function DefenceSolutionsCarousel({
  id = "defence-homeland",
  title,
  description,
  categoryLabel,
  items,
}: {
  id?: string;
  title: string;
  description: string;
  categoryLabel: string;
  items: SolutionCardItem[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(360, el.clientWidth * 0.75);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id={id}
      aria-label={title}
      className="relative w-full scroll-mt-24 bg-[#080f12] text-[#f5f6f6] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[680px]">
            <h2 className="type-h2 text-[#f5f6f6]">{title}</h2>
            <p className="type-body text-[#bdc4c8]">{description}</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous Defence & Homeland solutions"
              className="size-10 inline-flex items-center justify-center bg-white text-[#080f12] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e22328]"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next Defence & Homeland solutions"
              className="size-10 inline-flex items-center justify-center bg-[#e22328] text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          role="region"
          aria-label={`${title} solutions`}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="group relative w-[280px] sm:w-[310px] lg:w-[325px] aspect-[3/4] shrink-0 snap-start rounded-[4px] overflow-hidden border border-[#253035] bg-[#10181c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e22328]"
            >
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 280px, 325px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col items-start gap-2.5">
                <span className="inline-block bg-white/15 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[11px] font-medium text-[#f5f6f6]">
                  {categoryLabel}
                </span>
                <h3 className="type-h3 text-white">{item.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
