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
import { megaMenuData } from "@/content/mega-menu";
import { contactHref } from "@/content/site";
import { solutionGroupId } from "@/content/solutions/groups";

const HERO = {
  title: "Integrated Defence Solutions.",
  intro: "Tailored operational capabilities for asymmetric warfare, tactical reconnaissance, and critical asset defence.",
};

const GROUP_IMAGES: Record<string, string> = {
  "defence-homeland": "/assets/banners/solution-iccs.webp",
  "critical-infrastructure-protection": "/assets/banners/solution-critical-infrastructure-protection.webp",
  enterprise: "/assets/banners/solution-video-analytics.webp",
};

const GROUP_DESCRIPTIONS: Record<string, string> = {
  "defence-homeland":
    "Integrated command, tactical robotics, reconnaissance, and counter-IED systems engineered for frontline defence and homeland security operations.",
  "critical-infrastructure-protection":
    "Multi-sensor perimeter defence, autonomous surveillance, and rapid threat assessment protecting strategic national and industrial assets.",
  enterprise:
    "AI-driven facial recognition and intelligent video analytics delivering real-time situational awareness across large-scale enterprise environments.",
};

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description: HERO.intro,
  path: "/solutions",
});

export default function SolutionsPage() {
  const groups = megaMenuData.solutions.modes;
  const anchorItems = groups.map((g, i) => ({
    id: solutionGroupId(g.label),
    number: String(i + 1).padStart(2, "0"),
    name: g.label,
  }));

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Solutions", href: "/solutions" },
        ]}
      />
      <div className="relative w-full min-h-screen bg-[#080f12] text-[#f5f6f6]">
        {/* Hero */}
        <section
          aria-label="Solutions"
          className="relative w-full bg-[#080f12] text-[#f5f6f6] pt-28 sm:pt-32 pb-10 lg:pb-12"
        >
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col">
            <div className="flex flex-col gap-6">
              <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />
              <TransformingHeading as="h1" text={HERO.title} className="type-hero text-[#f5f6f6]" />
            </div>
            <p className="mt-10 lg:mt-14 max-w-[780px] type-body-lg text-[#bdc4c8]">
              {HERO.intro}
            </p>
          </div>
        </section>

        {/* Sticky centered airport-split-flap dropdown */}
        <CapabilitiesAnchorNav items={anchorItems} />

        {/* Solution Group Split Blocks */}
        {groups.map((g, i) => {
          const id = solutionGroupId(g.label);
          const num = String(i + 1).padStart(2, "0");
          const isLight = i % 2 === 0;
          const sectionBg = isLight ? "bg-white text-[#080f12]" : "bg-[#080f12] text-[#f5f6f6]";
          const borderCol = isLight ? "border-[#e5e7eb]" : "border-[#253035]";
          const headingInk = isLight ? "text-[#080f12]" : "text-[#f5f6f6]";
          const bodyInk = isLight ? "text-[#374151]" : "text-[#bdc4c8]";
          const mutedInk = isLight ? "text-[#6b7280]" : "text-[#7f8a91]";
          const cellHover = isLight ? "hover:bg-[#f9fafb]" : "hover:bg-[#10181c]";
          const imageSrc = GROUP_IMAGES[id] ?? "/assets/command-centre.webp";
          const description = GROUP_DESCRIPTIONS[id] ?? "";

          return (
            <section
              key={g.id}
              id={id}
              aria-label={g.label}
              className={`relative w-full scroll-mt-24 border-t ${borderCol} ${sectionBg}`}
            >
              <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8">
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left: Visual */}
                    <div className={`lg:col-span-6 py-10 lg:py-12 lg:pr-10 lg:border-r ${borderCol} flex items-center`}>
                      <div className={`relative w-full aspect-[16/11] overflow-hidden border ${borderCol}`}>
                        <Image
                          src={imageSrc}
                          alt={g.label}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Right: Top overview + Solution links grid */}
                    <div className="lg:col-span-6 flex flex-col">
                      <div className="pt-10 lg:pt-12 pb-6 px-6 sm:px-8 flex flex-col gap-4">
                        <p className="type-eyebrow text-[#e22328]">
                          {num} · {g.label}
                        </p>
                        <h2 className={`type-h2 ${headingInk}`}>{g.label}</h2>
                        {description && <p className={`type-body-lg ${bodyInk}`}>{description}</p>}
                      </div>

                      <div className="pl-6 sm:pl-8 pr-0 py-3.5">
                        <h3 className={`type-eyebrow ${mutedInk}`}>Solutions</h3>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 flex-1 pb-10 lg:pb-12">
                        {g.items.map((item) => (
                          <li
                            key={item.href}
                            className={`pl-6 sm:pl-8 pr-0 py-4 sm:py-5 flex flex-col justify-between gap-4 transition-colors ${cellHover}`}
                          >
                            <div className="flex flex-col gap-2">
                              <p className={`text-[12px] leading-[1.45] font-medium ${headingInk}`}>{item.title}</p>
                              <Link
                                href={item.href}
                                prefetch={false}
                                className="type-caption text-[#e22328] hover:underline underline-offset-4"
                              >
                                View →
                              </Link>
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
