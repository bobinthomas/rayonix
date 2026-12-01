import type { Metadata } from "next";
import Image from "next/image";
import { BreadcrumbSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { CompanyHero, CompanySection } from "@/components/company/ui";
import ContactTeaser from "@/components/company/ContactTeaser";
import {
  ABOUT_HERO,
  ABOUT_SEO,
  LEADERS,
  LEADERSHIP_HEADING,
  MISSION,
  OUR_TECHNOLOGY,
  VISION,
  type Leader,
} from "@/content/about";
import { contactHref } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: ABOUT_SEO.title,
  description: ABOUT_SEO.description,
  path: "/about",
});

function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <li className="flex flex-col bg-white border border-[#e5e7eb] overflow-hidden">
      <div className="relative w-full aspect-[4/3] bg-[#f9fafb] border-b border-[#e5e7eb] overflow-hidden">
        <Image
          src={leader.photo.src}
          alt={leader.photo.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-col gap-4 p-6 sm:p-10 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="type-h3 text-[#080f12]">{leader.name}</h3>
            <p className="type-small text-[#e22328] font-medium">{leader.title}</p>
          </div>
          {leader.linkedin && (
            <a
              href={leader.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${leader.name} on LinkedIn`}
              className="text-[#080f12] hover:text-[#e22328]"
            >
              in
            </a>
          )}
        </div>
        <p className="type-body text-[#4b5563]">{leader.bio}</p>
      </div>
    </li>
  );
}

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Company", href: "/about" },
          { name: "About Us", href: "/about" },
        ]}
      />
      <div className="relative w-full min-h-screen bg-[#080f12]">
        {/* 1. About Us Hero */}
        <CompanyHero
          id="about"
          ariaLabel="About Us"
          crumbs={[{ label: "Home", href: "/" }, { label: "Company", href: "/about" }, { label: "About Us" }]}
          title={ABOUT_HERO.title}
        >
          <div className="flex flex-col gap-5 max-w-[920px]">
            {ABOUT_HERO.paragraphs.map((p) => (
              <p key={p} className="type-body-lg text-[#bdc4c8]">
                {p}
              </p>
            ))}
          </div>
        </CompanyHero>

        {/* 2. Vision */}
        <CompanySection tone="light" id="vision" ariaLabel="Vision">
          <div className="flex flex-col gap-6 lg:gap-8">
            <p className="type-eyebrow text-[#e22328]">{VISION.heading}</p>
            <h2 className="max-w-[1100px] type-statement text-[#080f12]">{VISION.statement}</h2>
          </div>
        </CompanySection>

        {/* 3. Mission */}
        <CompanySection tone="dark" id="mission" ariaLabel="Mission">
          <div className="flex flex-col gap-6 lg:gap-8">
            <p className="type-eyebrow text-[#e22328]">{MISSION.heading}</p>
            <h2 className="max-w-[1100px] type-statement text-[#f5f6f6]">{MISSION.statement}</h2>
          </div>
        </CompanySection>

        {/* 4. Leadership */}
        <CompanySection tone="light" id="leadership" ariaLabel="Leadership">
          <div className="flex flex-col gap-10 lg:gap-14">
            <h2 className="type-h2 text-[#080f12]">{LEADERSHIP_HEADING}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {LEADERS.map((l) => (
                <LeaderCard key={l.name} leader={l} />
              ))}
            </ul>
          </div>
        </CompanySection>

        {/* 5. Our Technology */}
        <CompanySection tone="dark" id="technology" ariaLabel="Our Technology">
          <div className="flex flex-col gap-6 lg:gap-8 max-w-[1100px]">
            <p className="type-eyebrow text-[#e22328]">{OUR_TECHNOLOGY.heading}</p>
            <div className="flex flex-col gap-5">
              {OUR_TECHNOLOGY.paragraphs.map((p) => (
                <p key={p} className="type-statement text-[#f5f6f6]">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </CompanySection>

        <ContactTeaser href={contactHref("partnerships")} />
      </div>
    </>
  );
}
