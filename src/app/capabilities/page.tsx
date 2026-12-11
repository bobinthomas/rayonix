import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BreadcrumbSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import DefenceSolutionsCarousel from "@/components/solution/DefenceSolutionsCarousel";
import CTAButton from "@/components/ui/CTAButton";
import Reveal from "@/components/ui/Reveal";
import TransformingHeading from "@/components/ui/TransformingHeading";
import { CAPABILITIES_INTRO, CAPABILITIES_SEO, CAPABILITY_AREAS } from "@/content/capabilities";
import { contactHref } from "@/content/site";

const BENTO_SPANS = [
  "md:col-span-4 min-h-[300px] sm:min-h-[360px]",
  "md:col-span-2 min-h-[300px] sm:min-h-[360px]",
  "md:col-span-2 min-h-[280px] sm:min-h-[320px]",
  "md:col-span-2 min-h-[280px] sm:min-h-[320px]",
  "md:col-span-2 min-h-[280px] sm:min-h-[320px]",
  "md:col-span-3 min-h-[300px] sm:min-h-[340px]",
  "md:col-span-3 min-h-[300px] sm:min-h-[340px]",
];

export const metadata: Metadata = pageMetadata({
  title: CAPABILITIES_SEO.title,
  description: CAPABILITIES_SEO.description,
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  const carouselItems = CAPABILITY_AREAS.map((area, i) => ({
    title: area.name,
    description: area.headline,
    href: `#${area.id}`,
    imageSrc: `/assets/ecosystem-tab${i + 1}.webp`,
  }));

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Capabilities", href: "/capabilities" },
        ]}
      />
      <div className="relative w-full min-h-screen bg-[#080f12] text-[#f5f6f6]">
        {/* 01 · Light Hero with dark top header strip */}
        <section
          aria-label="Capabilities"
          className="relative w-full bg-[#f5f6f6] text-[#080f12] pt-28 sm:pt-32 pb-16 lg:pb-20"
        >
          <div
            className="absolute inset-x-0 top-0 h-[80px] min-[700px]:h-[96px] bg-[#10181c]"
            aria-hidden="true"
          />
          <div className="relative max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-10 lg:gap-12">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 type-small font-medium">
              <Link href="/" className="p-1 text-[#64748b] hover:text-[#080f12] transition-colors">
                Home
              </Link>
              <span className="text-[#64748b]" aria-hidden="true">
                /
              </span>
              <span className="p-1 text-[#e22328]" aria-current="page">
                Capabilities
              </span>
            </nav>

            <div className="flex flex-col gap-6">
              <p className="type-eyebrow text-[#e22328]">CAPABILITIES · ARCHITECTURE</p>
              <TransformingHeading
                as="h1"
                text={CAPABILITIES_INTRO.heading}
                className="type-hero max-w-[820px] text-[#080f12]"
              />
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 pt-2">
                <p className="type-body-lg max-w-[520px] text-[#374151]">{CAPABILITIES_INTRO.body}</p>
                <div className="shrink-0">
                  <CTAButton href={contactHref("defence-solutions")} variant="secondary">
                    Contact Us
                  </CTAButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 · Capability Areas (Dark Carousel) */}
        <DefenceSolutionsCarousel
          id="capability-areas"
          title="Capability Domains"
          description="Seven integrated capability pillars spanning multi-modal sensing, autonomous platforms, unified command, and counter-UAS response."
          categoryLabel="Capability"
          items={carouselItems}
        />

        {/* 03 · Explore Each Domain (Light Bento Grid with hover reveal) */}
        <section
          aria-label="Explore each domain"
          className="relative w-full bg-[#f5f6f6] text-[#080f12] py-16 lg:py-24"
        >
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-3 max-w-[680px]">
                <h2 className="type-h2 text-[#080f12]">Explore Each Domain</h2>
                <p className="type-body text-[#4b5563]">
                  Hover over any domain to reveal its integrated capabilities and system links.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
              {CAPABILITY_AREAS.map((area, i) => (
                <article
                  key={area.id}
                  id={area.id}
                  tabIndex={0}
                  className={`group relative scroll-mt-24 rounded-[4px] overflow-hidden border border-[#d5dadc] bg-[#10181c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e22328] ${
                    BENTO_SPANS[i] ?? "md:col-span-3 min-h-[300px]"
                  }`}
                >
                  <Image
                    src={`/assets/ecosystem-tab${i + 1}.webp`}
                    alt={`${area.name} — ${area.headline}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 transition-colors duration-300 group-hover:via-black/70 group-hover:to-black/35 group-focus-within:via-black/70"
                    aria-hidden="true"
                  />

                  {/* Top-left number badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-block bg-[#080f12]/80 backdrop-blur-sm border border-white/15 px-2.5 py-1 type-caption font-mono text-[#e22328]">
                      {area.number}
                    </span>
                  </div>

                  {/* Bottom content: Title at rest, capabilities revealed on hover */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col gap-3">
                    <div className="flex flex-col gap-1 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                      <h3 className="type-h3 text-white">{area.name}</h3>
                      <p className="type-small text-[#bdc4c8] line-clamp-1 group-hover:opacity-0 transition-opacity duration-200">
                        {area.headline}
                      </p>
                    </div>

                    <div className="max-h-0 overflow-hidden opacity-0 translate-y-2 transition-[max-height,opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-[220px] group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:max-h-[220px] group-focus-within:opacity-100 group-focus-within:translate-y-0">
                      <ul className="flex flex-wrap gap-2 pt-2 border-t border-white/15">
                        {area.capabilities.map((cap) => {
                          const primaryLink = cap.links[0];
                          return primaryLink ? (
                            <li key={cap.label}>
                              <Link
                                href={primaryLink.href}
                                prefetch={false}
                                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-[#e22328] border border-white/20 px-2.5 py-1 text-[11px] font-medium text-white transition-colors"
                              >
                                <span>{cap.label}</span>
                                <span aria-hidden="true">→</span>
                              </Link>
                            </li>
                          ) : (
                            <li key={cap.label}>
                              <span className="inline-block bg-white/5 border border-white/15 px-2.5 py-1 text-[11px] text-[#bdc4c8]">
                                {cap.label}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 · Bottom CTA Panel */}
        <section className="relative w-full bg-[#080f12] text-[#f5f6f6] py-16 lg:py-24" aria-label="Connect with Rayonix">
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8">
            <Reveal>
              <div className="bg-[#10181c] border border-[#253035] border-l-2 border-l-[#e22328] rounded-[4px] p-8 sm:p-12 lg:p-14 flex flex-col items-start gap-6">
                <h2 className="type-hero text-[#f5f6f6]">
                  An Integrated Approach to Defence Capabilities<span className="text-[#e22328]">.</span>
                </h2>
                <p className="type-body-lg text-[#bdc4c8]">
                  Connect with our team to discuss your operational requirements
                </p>
                <CTAButton href={contactHref("defence-solutions")} variant="primary">
                  Connect With Us
                </CTAButton>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </>
  );
}
