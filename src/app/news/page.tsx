import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { Breadcrumb, CompanySection } from "@/components/company/ui";
import NewsList from "@/components/company/NewsList";
import CTAButton from "@/components/ui/CTAButton";
import TransformingHeading from "@/components/ui/TransformingHeading";
import { NEWSROOM_INTRO, NEWS_SEO } from "@/content/news";
import { getPublishedNews } from "@/lib/cms";
import { contactHref } from "@/content/site";

export const runtime = "edge";

export const metadata: Metadata = pageMetadata({
  title: NEWS_SEO.title,
  description: NEWS_SEO.description,
  path: "/news",
});

export default async function NewsPage() {
  const stories = await getPublishedNews();
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Company", href: "/about" },
          { name: "Newsroom", href: "/news" },
        ]}
      />
      <div className="relative w-full min-h-screen bg-[#080f12]">
        <section
          aria-label="Newsroom"
          className="relative w-full bg-[#080f12] text-[#f5f6f6] pt-28 sm:pt-32 pb-12 lg:pb-16"
        >
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col">
            <div className="flex flex-col gap-8 lg:gap-10">
              <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Company", href: "/about" }, { label: "Newsroom" }]} />
              <TransformingHeading as="h1" text={NEWSROOM_INTRO.heading} className="type-hero text-[#f5f6f6]" />
            </div>
            <div className="mt-[4.5rem] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
              <p className="type-body-lg text-[#bdc4c8] max-w-[780px]">{NEWSROOM_INTRO.body}</p>
              <div className="shrink-0">
                <CTAButton href={contactHref("media")} variant="secondary">
                  {NEWSROOM_INTRO.mediaEnquiries}
                </CTAButton>
              </div>
            </div>
          </div>
        </section>

        <CompanySection tone="light" ariaLabel="Announcements and media coverage">
          <NewsList stories={stories} />
        </CompanySection>
      </div>
    </>
  );
}
