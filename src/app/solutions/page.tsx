import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BreadcrumbSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import DefenceSolutionsCarousel from "@/components/solution/DefenceSolutionsCarousel";
import CTAButton from "@/components/ui/CTAButton";
import Reveal from "@/components/ui/Reveal";
import TransformingHeading from "@/components/ui/TransformingHeading";
import { megaMenuData } from "@/content/mega-menu";
import { solutionGroupId } from "@/content/solutions/groups";
import { contactHref } from "@/content/site";

const HERO = {
  eyebrow: "MISSION SOLUTIONS · ARCHITECTURE",
  title: "Integrated Defence Solutions.",
  intro:
    "Tailored operational capabilities for asymmetric warfare, tactical reconnaissance, and critical asset defence.",
};

const SOLUTION_IMAGES: Record<string, string> = {
  "/solutions/iccs": "/assets/banners/solution-iccs.webp",
  "/solutions/gmts": "/assets/banners/solution-gmts.webp",
  "/solutions/srop": "/assets/banners/solution-srop.webp",
  "/solutions/sdrr": "/assets/banners/solution-sdrr.webp",
  "/solutions/ied-detection": "/assets/banners/solution-ied-detection.webp",
  "/solutions/foliage-penetration": "/assets/banners/solution-foliage-penetration.webp",
  "/solutions/warrior-drone-buddy": "/assets/banners/solution-warrior-drone-buddy.webp",
  "/solutions/critical-infrastructure-protection":
    "/assets/solutions/critical-infrastructure-protection/hero.webp",
  "/solutions/forest-surveillance": "/assets/solutions/forest-surveillance/hero.webp",
  "/solutions/pollution-monitoring": "/assets/solutions/pollution-monitoring/hero.webp",
  "/solutions/facial-recognition": "/assets/banners/solution-facial-recognition.webp",
  "/solutions/video-analytics": "/assets/banners/solution-video-analytics.webp",
};

const GROUP_DESCRIPTIONS: Record<string, string> = {
  defence:
    "Integrated command, tactical robotics, reconnaissance, and counter-IED systems engineered for frontline defence and homeland security operations.",
  "critical-infra":
    "Multi-sensor perimeter defence, autonomous surveillance, and rapid threat assessment protecting strategic national and industrial assets.",
  enterprise:
    "AI-driven forest surveillance, environmental and pollution monitoring, facial recognition and intelligent video analytics for civil and industrial operations.",
};

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description: HERO.intro,
  path: "/solutions",
});

export default function SolutionsPage() {
  const groups = megaMenuData.solutions.modes;
  const defenceGroup = groups.find((g) => g.id === "defence");
  const criticalInfraGroup = groups.find((g) => g.id === "critical-infra");
  const enterpriseGroup = groups.find((g) => g.id === "enterprise");

  const defenceItems = (defenceGroup?.items ?? []).map((item) => ({
    ...item,
    imageSrc: SOLUTION_IMAGES[item.href] ?? "/assets/banners/solution-iccs.webp",
  }));

  const [criticalItem, ...criticalMoreItems] = criticalInfraGroup?.items ?? [];
  const enterpriseItems = enterpriseGroup?.items ?? [];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Solutions", href: "/solutions" },
        ]}
      />
      <div className="relative w-full min-h-screen bg-[#080f12] text-[#f5f6f6]">
        {/* 01 · Light Hero with dark top header strip */}
        <section
          aria-label="Solutions"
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
                Solutions
              </span>
            </nav>

            <div className="flex flex-col gap-6">
              <p className="type-eyebrow text-[#e22328]">{HERO.eyebrow}</p>
              <TransformingHeading
                as="h1"
                text={HERO.title}
                className="type-hero max-w-[780px] text-[#080f12]"
              />
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 pt-2">
                <p className="type-body-lg max-w-[440px] text-[#374151]">{HERO.intro}</p>
                <div className="shrink-0">
                  <CTAButton href={contactHref("defence-solutions")} variant="secondary">
                    Contact Us
                  </CTAButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 · Defence & Homeland (Dark Carousel) */}
        {defenceGroup && (
          <DefenceSolutionsCarousel
            title={defenceGroup.label}
            description={GROUP_DESCRIPTIONS.defence}
            categoryLabel={defenceGroup.label}
            items={defenceItems}
          />
        )}

        {/* 03 · Critical Infrastructure Protection (Light Full-Width Feature Card) */}
        {criticalInfraGroup && criticalItem && (
          <section
            id="critical-infrastructure-protection"
            aria-label={criticalInfraGroup.label}
            className="relative w-full scroll-mt-24 bg-[#f5f6f6] text-[#080f12] py-16 lg:py-24"
          >
            <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-10">
              <Reveal>
                <div className="flex flex-col gap-3 max-w-[680px]">
                  <h2 className="type-h2 text-[#080f12]">{criticalInfraGroup.label}</h2>
                  <p className="type-body text-[#4b5563]">{GROUP_DESCRIPTIONS["critical-infra"]}</p>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <Link
                  href={criticalItem.href}
                  prefetch={false}
                  className="group relative block w-full aspect-[16/7] min-h-[280px] sm:min-h-[380px] rounded-[4px] overflow-hidden border border-[#d5dadc] bg-[#10181c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e22328]"
                >
                  <Image
                    src={
                      SOLUTION_IMAGES[criticalItem.href] ??
                      "/assets/banners/solution-critical-infrastructure-protection.webp"
                    }
                    alt={criticalItem.title}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1280px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col items-start gap-2.5">
                    <span className="inline-block bg-white/15 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[11px] font-medium text-[#f5f6f6]">
                      {criticalInfraGroup.label}
                    </span>
                    <h3 className="type-h2 text-white">{criticalItem.title}</h3>
                  </div>
                </Link>
              </Reveal>

              {/* Further CIP solutions as 2-column cards */}
              {criticalMoreItems.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {criticalMoreItems.map((item, i) => (
                    <Reveal key={item.href} delay={0.12 + i * 0.08}>
                      <Link
                        href={item.href}
                        prefetch={false}
                        className="group relative block w-full aspect-[16/10] rounded-[4px] overflow-hidden border border-[#d5dadc] bg-[#10181c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e22328]"
                      >
                        <Image
                          src={SOLUTION_IMAGES[item.href] ?? "/assets/banners/solution-critical-infrastructure-protection.webp"}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col items-start gap-2.5">
                          <span className="inline-block bg-white/15 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[11px] font-medium text-[#f5f6f6]">
                            {criticalInfraGroup.label}
                          </span>
                          <h3 className="type-h3 text-white">{item.title}</h3>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 04 · Civil and Industrial Applications (Dark 2-Column Cards) */}
        {enterpriseGroup && enterpriseItems.length > 0 && (
          <section
            id={solutionGroupId(enterpriseGroup.label)}
            aria-label={enterpriseGroup.label}
            className="relative w-full scroll-mt-24 bg-[#080f12] text-[#f5f6f6] py-16 lg:py-24"
          >
            <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-10">
              <Reveal>
                <div className="flex flex-col gap-3 max-w-[680px]">
                  <h2 className="type-h2 text-[#f5f6f6]">{enterpriseGroup.label}</h2>
                  <p className="type-body text-[#bdc4c8]">{GROUP_DESCRIPTIONS.enterprise}</p>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {enterpriseItems.map((item, i) => (
                  <Reveal key={item.href} delay={i * 0.08}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      className="group relative block w-full aspect-[16/10] rounded-[4px] overflow-hidden border border-[#253035] bg-[#10181c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e22328]"
                    >
                      <Image
                        src={SOLUTION_IMAGES[item.href] ?? "/assets/banners/solution-video-analytics.webp"}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col items-start gap-2.5">
                        <span className="inline-block bg-white/15 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[11px] font-medium text-[#f5f6f6]">
                          {enterpriseGroup.label}
                        </span>
                        <h3 className="type-h3 text-white">{item.title}</h3>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 05 · Bottom CTA Panel */}
        <section className="relative w-full bg-[#080f12] text-[#f5f6f6] pb-16 lg:pb-24" aria-label="Connect with Rayonix">
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8">
            <Reveal>
              <div className="bg-[#10181c] border border-[#253035] border-l-2 border-l-[#e22328] rounded-[4px] p-8 sm:p-12 lg:p-14 flex flex-col items-start gap-6">
                <h2 className="type-hero text-[#f5f6f6]">
                  An Integrated Approach to Perimeter Security<span className="text-[#e22328]">.</span>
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
