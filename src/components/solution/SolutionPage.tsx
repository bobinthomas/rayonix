import React from "react";
import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/ui/CTAButton";
import { solutionGroupId } from "@/content/solutions/groups";
import TransformingHeading from "@/components/ui/TransformingHeading";
import type { SolutionItem, SolutionPageContent } from "@/content/solutions/types";
import { buildSolutionJsonLd } from "./solutionSeo";
import Reveal from "@/components/ui/Reveal";

/**
 * Solutions page template (Figma 838:703 "Rayonix / Solutions / Template · ICCS").
 * Hero → Key Capabilities (light) → Applications (dark) → [Value Proposition] → CTA panel.
 * layout "v2" (ICCS revision): Hero (2 CTAs, frameless visual) → Overview statement →
 * Stat rows (white) → Capabilities (dark cards) → CTA panel.
 */

const pad = (n: number) => String(n).padStart(2, "0");

/** Figma rule: 4 = 2+2, 5 = 3+2, 6 = 3+3, 7 = 4+3; otherwise rows of 3. */
function capabilityRows(n: number): number[] {
  if (n === 4) return [2, 2];
  if (n === 7) return [4, 3];
  const rows: number[] = [];
  for (let left = n; left > 0; left -= 3) rows.push(Math.min(3, left));
  return rows;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="type-eyebrow text-[#e22328]">
      {children}
    </p>
  );
}

function CapabilityCard({ item, index }: { item: SolutionItem; index: number }) {
  return (
    <div
      className={`bg-white border border-[#dde2e8] rounded-[4px] p-6 sm:p-8 flex flex-col gap-8 lg:gap-14 lg:flex-1 lg:min-w-0`}
      data-name="Solution / Capability card"
    >
      <div className="flex items-center gap-4">
        <span className="type-small font-medium text-[#e22328]">{pad(index)}</span>
        <span className="flex-1 h-px bg-[#dde2e8]" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="type-h3 text-[#080f12]">
          {item.title}
        </h3>
        <p className="type-body text-[#475569]">{item.body}</p>
      </div>
    </div>
  );
}

/** Template visual for the Applications section (Figma "GPR 1", 851:1025) until a solution sets its own. */
const DEFAULT_APPLICATIONS_IMAGE = {
  src: "/assets/gpr-hero-drone.webp",
  alt: "Rayonix multirotor drone with a ground penetrating radar payload in the field",
};

/** Figma component "Solution / Application item": grey index, title, description, top hairline. */
function ApplicationItem({ item, index }: { item: SolutionItem; index: number }) {
  return (
    <li
      className="flex gap-5 border-t border-[#253035] py-6 lg:py-8"
      data-name="Solution / Application item"
    >
      <span
        className="w-8 shrink-0 type-body-lg font-medium tabular-nums text-[#7f8a91]"
        aria-hidden="true"
      >
        {pad(index)}
      </span>
      <div className="flex min-w-0 flex-col gap-2">
        <h3 className="type-body-lg font-medium text-[#f5f6f6]">{item.title}</h3>
        <p className="type-body text-[#7f8a91]">{item.body}</p>
      </div>
    </li>
  );
}

/** Numbered list beside a framed visual (Applications; v2 Core Capabilities, Figma 916:3998). */
function ListWithVisual({
  items,
  image,
  video,
  nodeId,
}: {
  items: SolutionItem[];
  image: { src: string; alt: string; fit?: "contain" };
  video?: { src: string; poster?: string };
  nodeId?: string;
}) {
  const contain = image.fit === "contain";
  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:gap-20" data-node-id={nodeId}>
      <ol className="flex-1 min-w-0 border-b border-[#253035]">
        {items.map((item, idx) => (
          <ApplicationItem key={item.title} item={item} index={idx + 1} />
        ))}
      </ol>
      <div className={`relative w-full aspect-[16/10] lg:aspect-auto lg:w-[560px] lg:shrink-0 rounded-[8px] overflow-hidden border border-[#253035] ${contain ? "bg-black" : "bg-[#10181c]"}`}>
        {video ? (
          <video
            src={video.src}
            poster={video.poster ?? image.src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className={`${contain ? "object-contain p-4" : "object-cover"} object-center`}
          />
        )}
        <div className="absolute bottom-4 left-4 size-4 border-b-2 border-l-2 border-[#e22328] pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-4 right-4 size-4 border-b-2 border-r-2 border-[#e22328] pointer-events-none" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Figma 914:3962: white hairline stat rows (figure + label | description). */
function StatRows({ stats }: { stats: NonNullable<SolutionPageContent["stats"]> }) {
  return (
    <section className="relative w-full bg-white text-[#0d1417] py-12 lg:py-[60px]" aria-label="Proven in the field" data-node-id="914:3962">
      <dl className="max-w-[1280px] mx-auto w-full px-6 sm:px-8">
        {stats.map((s) => (
          <div
            key={s.value}
            className="border-t last:border-b border-[#c5c7c7] py-6 lg:py-10 flex flex-col gap-4 lg:flex-row lg:justify-between lg:gap-12"
          >
            <dt className="flex flex-col gap-1 lg:w-1/2">
              <span className="type-h2 font-bold text-[#0d1417]">{s.value}</span>
              {s.label && <span className="type-small font-medium text-[#64748b]">{s.label}</span>}
            </dt>
            <dd className="type-body text-[#0d1417] lg:w-1/2 lg:max-w-[600px]">{s.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function SolutionPage({ content }: { content: SolutionPageContent }) {
  const { hero, capabilities, applications, valueProposition, cta } = content;
  const rows = capabilityRows(capabilities.items.length);
  const applicationsImage = applications.image ?? DEFAULT_APPLICATIONS_IMAGE;
  const v2 = true;
  // v2 hero sits on a light panel (Figma 838:708); the classic hero is dark.
  // v2 breadcrumb: toned-down slate (passes AA on the light hero) so it sits back from the headline.
  const crumb = v2 ? "text-[#64748b] hover:text-[#080f12]" : "text-[#bdc4c8] hover:text-white";
  const crumbSep = v2 ? "text-[#64748b]" : "text-[#7f8a91]";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSolutionJsonLd(content)).replace(/</g, "\\u003c") }}
      />
      <div className="relative w-full min-h-screen bg-[#080f12]">
        {/* 01 · Hero */}
        <section
          className={`relative w-full pt-28 sm:pt-32 ${v2 ? "pb-16 lg:pb-[89px]" : "pb-16 lg:pb-24"} ${v2 ? "bg-[#f5f6f6] text-[#080f12]" : "bg-[#080f12] text-[#f5f6f6]"}`}
          aria-label={`${content.name} overview`}
          data-node-id="838:708"
        >
          {/* v2: dark band behind the (transparent-at-top) site header, as in Figma 838:709. */}
          {v2 && <div className="absolute inset-x-0 top-0 h-[80px] min-[700px]:h-[96px] bg-[#10181c]" aria-hidden="true" />}
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-10 lg:gap-16">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 type-small font-medium" data-node-id="838:712">
              <Link href="/" className={`${crumb} transition-colors`}>
                Home
              </Link>
              <span className={crumbSep} aria-hidden="true">/</span>
              <Link href="/solutions" className={`${crumb} transition-colors`}>
                Solutions
              </Link>
              <span className={crumbSep} aria-hidden="true">/</span>
              <Link href={`/solutions#${solutionGroupId(content.category)}`} className={`${crumb} transition-colors`}>
                {content.category}
              </Link>
              <span className={crumbSep} aria-hidden="true">/</span>
              <span className="text-[#e22328]" aria-current="page">
                {content.name}
              </span>
            </nav>

            <div className="flex flex-col gap-6 pt-1" data-node-id="838:713">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <TransformingHeading
                as="h1"
                text={hero.headline.join("\n")}
                className={`type-hero ${
                  // headlineNoWrap: the headline array lines are the only breaks from sm up; phones still wrap.
                  hero.headlineNoWrap ? "sm:whitespace-nowrap" : ""
                } ${
                  v2
                    ? `${hero.headlineNoWrap ? "max-w-[1100px] sm:max-w-none" : "max-w-[1100px]"} text-[#080f12]`
                    : "max-w-[1100px] text-[#f5f6f6]"
                }`}
              />
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12">
                <p className={`type-body-lg ${v2 ? "max-w-[363px] text-[#080f12]" : "max-w-[820px] text-[#bdc4c8]"}`}>
                  {hero.intro}
                </p>
                <div className="shrink-0 lg:pt-4 flex flex-wrap gap-4">
                  <CTAButton href={hero.cta.href} variant="secondary">
                    {hero.cta.label}
                  </CTAButton>
                  {hero.secondaryCta && (
                    <CTAButton href={hero.secondaryCta.href} variant="secondary">
                      {hero.secondaryCta.label}
                    </CTAButton>
                  )}
                </div>
              </div>
            </div>

            {/* Hero visual (classic layout; v2 shows it full-bleed below the hero) */}
            {!v2 && (
            <div
              className="relative w-full h-[260px] sm:h-[420px] lg:h-[635px] rounded-[8px] overflow-hidden border border-[#253035] bg-[#10181c]"
              data-node-id="838:718"
            >
              {hero.image ? (
                <Image
                  src={hero.image.src}
                  alt={hero.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-center"
                />
              ) : (
                <div
                  className="absolute inset-0"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(189,196,200,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(189,196,200,0.06) 1px, transparent 1px), radial-gradient(ellipse at center, rgba(226,35,40,0.08), transparent 60%)",
                    backgroundSize: "48px 48px, 48px 48px, 100% 100%",
                  }}
                />
              )}
              <div className="absolute top-4 sm:top-5 right-4 z-10 backdrop-blur-[4px] bg-[#080f12]/90 border border-[#253035] px-3 py-1 select-none pointer-events-none max-w-[calc(100%-2rem)]">
                <span className="block truncate text-[#bdc4c8] text-[11px] font-mono tracking-[1.1px]">
                  {hero.badge}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 size-4 border-b-2 border-l-2 border-[#e22328] pointer-events-none" aria-hidden="true" />
              <div className="absolute bottom-4 right-4 size-4 border-b-2 border-r-2 border-[#e22328] pointer-events-none" aria-hidden="true" />
            </div>
            )}

          </div>
        </section>

        {/* v2 · Full-bleed visual (Figma 916:4068) */}
        {v2 && hero.image && (
          <section className="relative w-full mt-4 aspect-[1280/727] overflow-hidden bg-[#080f12]" aria-label={`${content.name} in the field`} data-node-id="916:4068">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-[#10181c]/[0.17]" aria-hidden="true" />
          </section>
        )}

        {/* v2 · Overview statement over a dimmed photo (Figma 916:4006) */}
        {content.overview && (
          <section
            id={`${content.slug}-overview`}
            className={`relative w-full overflow-hidden bg-[#080f12] scroll-mt-24 flex ${v2 ? "mt-4" : ""} items-center justify-center py-20 lg:py-24 lg:min-h-[478px]`}
            aria-label={content.overview.heading}
            data-node-id="916:4006"
          >
            {content.overview.image && (
              <Image src={content.overview.image} alt="" fill sizes="100vw" className="object-cover opacity-30" aria-hidden="true" />
            )}
            <div className="absolute inset-0 bg-black/[0.56]" aria-hidden="true" />
            <div className="relative max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col items-center gap-6 text-center">
              <TransformingHeading as="h2" accentDot text={content.overview.heading} className="type-hero text-[#f5f6f6]" />
              <div className="max-w-[1100px] flex flex-col gap-7">
                {content.overview.paragraphs.map((p) => (
                  <p key={p} className="type-body-lg text-[#bdc4c8]">{p}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        {content.stats && content.stats.length > 0 && (
          <Reveal className={v2 ? "mt-4" : ""}>
            <StatRows stats={content.stats} />
          </Reveal>
        )}

        {/* 02 · Key Capabilities */}
        <Reveal>
        <section
          id={`${content.slug}-capabilities`}
          className={`relative w-full scroll-mt-24 py-16 lg:py-24 ${v2 ? "bg-[#080f12] text-[#f5f6f6]" : "bg-[#f4f5f7] text-[#080f12]"}`}
          aria-label="Key capabilities"
          data-node-id="838:817"
        >
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-10 lg:gap-14">
            <div className="flex flex-col gap-3 pt-2">
              <Eyebrow>{content.capabilitiesEyebrow ?? "Key Capabilities"}</Eyebrow>
              {capabilities.heading && (
                <h2 className={`type-h2 ${v2 ? "text-[#f5f6f6]" : "text-[#080f12]"}`}>
                  {capabilities.heading}
                </h2>
              )}
            </div>
            {v2 ? (
              <ListWithVisual
                items={capabilities.items}
                image={capabilities.image ?? applications.image ?? hero.image ?? DEFAULT_APPLICATIONS_IMAGE}
                video={capabilities.video}
                nodeId="916:3998"
              />
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:flex lg:flex-col" data-node-id="840:775">
              {rows.map((count, rowIdx) => {
                const start = rows.slice(0, rowIdx).reduce((a, b) => a + b, 0);
                return (
                  <div key={rowIdx} className="contents lg:flex lg:gap-6 lg:items-stretch">
                    {capabilities.items.slice(start, start + count).map((item, i) => (
                      <CapabilityCard key={item.title} item={item} index={start + i + 1} />
                    ))}
                  </div>
                );
              })}
            </div>
            )}
          </div>
        </section>
        </Reveal>

        {/* 03 · Applications (dropped from the v2 layout) */}
        {!v2 && (
        <Reveal>
        <section
          className="relative w-full bg-[#080f12] border-t border-[#253035] text-[#f5f6f6] py-16 lg:py-24"
          aria-label="Applications"
          data-node-id="838:846"
        >
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-10 lg:gap-14">
            <div className="flex flex-col gap-3">
              <Eyebrow>Applications</Eyebrow>
              <h2 className="type-h2 text-[#f5f6f6]">
                {applications.heading}
              </h2>
            </div>
            {/* List + visual: the visual stretches to the list height on desktop. */}
            <ListWithVisual items={applications.items} image={applicationsImage} nodeId="838:860" />
          </div>
        </section>
        </Reveal>
        )}

        {/* Optional · Value Proposition (not in the Figma template; styled to match) */}
        {valueProposition && (
          <Reveal>
          <section
            className="relative w-full bg-[#080f12] border-t border-[#253035] text-[#f5f6f6] py-16 lg:py-24"
            aria-label="Value proposition"
          >
            <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-10 lg:gap-14">
              <div className="flex flex-col gap-3">
                <Eyebrow>Value Proposition</Eyebrow>
                <h2 className="type-h2 text-[#f5f6f6]">
                  {valueProposition.heading}
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                {valueProposition.items.map((item) => (
                  <li key={item.title} className="border-l-2 border-[#e22328] pl-5 flex flex-col gap-2">
                    <h3 className="type-h3 text-[#f5f6f6]">
                      {item.title}
                    </h3>
                    <p className="type-body-lg text-[#bdc4c8]">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          </Reveal>
        )}

        {/* 04 · Call to Action */}
        <Reveal>
        <section
          className="relative w-full bg-[#080f12] pt-8 pb-20 lg:pb-28"
          aria-label="Call to action"
          data-node-id="840:844"
        >
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8">
            <div
              className="relative overflow-hidden bg-[#10181c] border border-[#253035] rounded-[8px] p-6 sm:p-12 lg:p-[72px] flex flex-col gap-6"
              data-node-id="840:845"
            >
              <span className="absolute left-0 top-0 bottom-0 w-1 bg-[#e22328]" aria-hidden="true" />
              <h2 className="max-w-[1100px] type-h2 text-[#f5f6f6]">
                {cta.heading}
              </h2>
              <p className="max-w-[860px] type-body-lg text-[#bdc4c8]">
                {cta.text}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <CTAButton href={cta.primary.href} variant="primary">
                  {cta.primary.label}
                </CTAButton>
                {cta.secondary && (
                  <CTAButton href={cta.secondary.href} variant="secondary">
                    {cta.secondary.label}
                  </CTAButton>
                )}
              </div>
            </div>
          </div>
        </section>
        </Reveal>
      </div>
    </>
  );
}
