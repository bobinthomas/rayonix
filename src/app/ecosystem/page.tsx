import type { Metadata } from "next";
import Image from "next/image";
import { BreadcrumbSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { Breadcrumb } from "@/components/company/ui";
import ContactTeaser from "@/components/company/ContactTeaser";
import Reveal from "@/components/ui/Reveal";
import TransformingHeading from "@/components/ui/TransformingHeading";
import { ECOSYSTEM_COMPANIES, ECOSYSTEM_HUB } from "@/content/ecosystem";
import { contactHref } from "@/content/site";

const ECOSYSTEM_IMAGES: Record<(typeof ECOSYSTEM_COMPANIES)[number]["slug"], string> = {
  "x-labs": "/assets/ecosystem-x-labs.webp",
  "nexr-optronics": "/assets/ecosystem-nexr.webp",
  "mcray-xtend": "/assets/ecosystem-mcray-xtend.webp",
};

export const metadata: Metadata = pageMetadata({
  title: ECOSYSTEM_HUB.seo.title,
  description: ECOSYSTEM_HUB.seo.description,
  path: "/ecosystem",
});

export default function EcosystemPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Ecosystem", href: "/ecosystem" },
        ]}
      />
      <div className="relative w-full min-h-screen bg-[#080f12] text-[#f5f6f6]">
        <section aria-label="Ecosystem Header" className="bg-[#080f12] text-[#f5f6f6] pt-28 sm:pt-32 pb-14 lg:pb-20">
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-8">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Ecosystem" }]} />
            <TransformingHeading as="h1" text={ECOSYSTEM_HUB.heading} className="type-hero text-[#f5f6f6]" />
          </div>
        </section>

        {ECOSYSTEM_COMPANIES.map((c, index) => {
          const isDark = index % 2 === 1;
          const isReversed = index % 2 === 1;
          const imageSrc = ECOSYSTEM_IMAGES[c.slug];

          return (
            <section
              key={c.slug}
              aria-label={c.name}
              className={`w-full py-14 lg:py-24 ${
                isDark ? "bg-[#080f12] text-[#f5f6f6]" : "bg-white text-[#080f12]"
              }`}
            >
              <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8">
                <Reveal delay={index * 0.08}>
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div
                      className={`lg:col-span-6 flex flex-col gap-5 ${
                        isReversed ? "lg:order-2 lg:pl-6" : "lg:order-1 lg:pr-6"
                      }`}
                    >
                      <span className="type-h3 text-[#e22328]">{c.number}</span>
                      <h2 className={`type-h2 ${isDark ? "text-[#f5f6f6]" : "text-[#080f12]"}`}>{c.name}</h2>
                      <p className={`type-statement ${isDark ? "text-[#bdc4c8]" : "text-[#374151]"}`}>{c.headline}</p>
                      <p className={`type-body max-w-[54ch] ${isDark ? "text-[#7f8a91]" : "text-[#4b5563]"}`}>
                        {c.intro}
                      </p>
                    </div>

                    <div className={`lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                      <div
                        className={`relative w-full aspect-[16/10] overflow-hidden border ${
                          isDark ? "border-[#253035] bg-[#10181c]" : "border-[#e5e7eb] bg-[#f9fafb]"
                        }`}
                      >
                        <Image
                          src={imageSrc}
                          alt={`${c.name} — ${c.headline}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            </section>
          );
        })}

        <ContactTeaser href={contactHref("partnerships")} />
      </div>
    </>
  );
}
