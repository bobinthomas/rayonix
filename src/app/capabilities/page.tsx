import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BreadcrumbSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { Breadcrumb } from "@/components/company/ui";
import CapabilitiesAnchorNav from "@/components/capabilities/CapabilitiesAnchorNav";
import ContactTeaser from "@/components/company/ContactTeaser";
import Reveal from "@/components/ui/Reveal";
import TransformingHeading from "@/components/ui/TransformingHeading";
import { CAPABILITIES_INTRO, CAPABILITIES_SEO, CAPABILITY_AREAS } from "@/content/capabilities";
import { contactHref } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: CAPABILITIES_SEO.title,
  description: CAPABILITIES_SEO.description,
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  const anchorItems = CAPABILITY_AREAS.map(({ id, number, name }) => ({ id, number, name }));

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Capabilities", href: "/capabilities" },
        ]}
      />
      <div className="relative w-full min-h-screen bg-[#080f12] text-[#f5f6f6]">
        {/* Hero */}
        <section
          aria-label="Capabilities"
          className="relative w-full bg-[#080f12] text-[#f5f6f6] pt-28 sm:pt-32 pb-10 lg:pb-12"
        >
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col">
            <div className="flex flex-col gap-6">
              <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Capabilities" }]} />
              <TransformingHeading as="h1" text={CAPABILITIES_INTRO.heading} className="type-hero text-[#f5f6f6]" />
            </div>
            <p className="mt-10 lg:mt-14 max-w-[780px] type-body-lg text-[#bdc4c8]">
              {CAPABILITIES_INTRO.body}
            </p>
          </div>
        </section>

        {/* Sticky floating dropdown anchor nav */}
        <CapabilitiesAnchorNav items={anchorItems} />

        {/* 7 Capability Blocks — split image left + description & spec grid right */}
        {CAPABILITY_AREAS.map((area, i) => {
          const isLight = i % 2 === 0;
          const sectionBg = isLight ? "bg-white text-[#080f12]" : "bg-[#080f12] text-[#f5f6f6]";
          const borderCol = isLight ? "border-[#e5e7eb]" : "border-[#253035]";
          const headingInk = isLight ? "text-[#080f12]" : "text-[#f5f6f6]";
          const bodyInk = isLight ? "text-[#374151]" : "text-[#bdc4c8]";
          const mutedInk = isLight ? "text-[#6b7280]" : "text-[#7f8a91]";
          const cellHover = isLight ? "hover:bg-[#f9fafb]" : "hover:bg-[#10181c]";

          return (
            <section
              key={area.id}
              id={area.id}
              aria-label={area.name}
              className={`relative w-full scroll-mt-24 border-t ${borderCol} ${sectionBg}`}
            >
              <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8">
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left: Visual */}
                    <div className={`lg:col-span-6 py-10 lg:py-12 lg:pr-10 lg:border-r ${borderCol} flex items-center`}>
                      <div className={`relative w-full aspect-[16/11] overflow-hidden border ${borderCol}`}>
                        <Image
                          src={`/assets/ecosystem-tab${i + 1}.webp`}
                          alt={`${area.name} — ${area.headline}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Right: Top overview + Bottom capability grid */}
                    <div className="lg:col-span-6 flex flex-col">
                      <div className="pt-10 lg:pt-12 pb-6 px-6 sm:px-8 flex flex-col gap-4">
                        <p className="type-eyebrow text-[#e22328]">
                          {area.number} · {area.name}
                        </p>
                        <h2 className={`type-h2 ${headingInk}`}>{area.headline}</h2>
                        <p className={`type-body-lg ${bodyInk}`}>{area.description}</p>
                        {area.areaLinks && area.areaLinks.length > 0 && (
                          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                            {area.areaLinks.map((l) => (
                              <li key={l.href}>
                                <Link
                                  href={l.href}
                                  prefetch={false}
                                  className="type-cta text-[#e22328] underline-offset-4 hover:underline"
                                >
                                  {l.label} <span aria-hidden="true">→</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="pl-6 sm:pl-8 pr-0 py-3.5">
                        <h3 className={`type-eyebrow ${mutedInk}`}>Key Capabilities</h3>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 flex-1 pb-10 lg:pb-12">
                        {area.capabilities.map((cap, idx) => (
                          <li
                            key={cap.label}
                            className={`pl-6 sm:pl-8 pr-0 py-4 sm:py-5 flex flex-col justify-between gap-4 transition-colors ${cellHover}`}
                            data-idx={idx}
                          >
                            <div className="flex flex-col gap-2">
                              <p className={`text-[12px] leading-[1.45] font-medium ${headingInk}`}>{cap.label}</p>
                              {cap.links.length > 0 && (
                                <div className="flex flex-wrap gap-x-3 gap-y-1">
                                  {cap.links.map((l) => (
                                    <Link
                                      key={l.href}
                                      href={l.href}
                                      prefetch={false}
                                      className="type-caption text-[#e22328] hover:underline underline-offset-4"
                                    >
                                      {l.label} →
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}

        <ContactTeaser href={contactHref("defence-solutions")} />
      </div>
    </>
  );
}
