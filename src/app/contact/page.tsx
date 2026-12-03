import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { BreadcrumbSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { CompanyHero } from "@/components/company/ui";
import ContactForm from "@/components/contact/ContactForm";
import GlobalPresence from "@/components/contact/GlobalPresence";
import { CONTACT_PAGE } from "@/content/contact";
import { CONTACT, OFFICES } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: CONTACT_PAGE.seo.title,
  description: CONTACT_PAGE.seo.description,
  path: "/contact",
});

function ContactDetails() {
  const india = OFFICES.find((o) => o.id === "india");
  const directionsUrl =
    "https://www.google.com/maps/search/?api=1&query=Plot+89+4th+Floor+Sector+44+Gurugram+122003+India";

  return (
    <aside aria-label="Contact details" className="flex flex-col gap-6 bg-[#10181c] border border-[#253035] rounded-[4px] p-6 sm:p-8">
      <h2 className="type-h3 text-[#f5f6f6]">Get in Touch</h2>

      <div className="flex flex-col gap-4 type-body">
        <a
          href={`mailto:${CONTACT.email}`}
          className="inline-flex items-center gap-3 text-[#bdc4c8] hover:text-[#f5f6f6] transition-colors"
        >
          <Mail className="size-4 shrink-0 text-[#e22328]" aria-hidden="true" />
          <span>{CONTACT.email}</span>
        </a>
        <a
          href={CONTACT.phoneHref}
          className="inline-flex items-center gap-3 text-[#bdc4c8] hover:text-[#f5f6f6] transition-colors"
        >
          <Phone className="size-4 shrink-0 text-[#e22328]" aria-hidden="true" />
          <span>{CONTACT.phoneDisplay}</span>
        </a>
      </div>

      {india && (
        <div className="flex flex-col gap-4 border-t border-[#253035] pt-6">
          <div className="inline-flex items-center gap-3">
            <MapPin className="size-4 shrink-0 text-[#e22328]" aria-hidden="true" />
            <h3 className="type-body font-semibold text-[#f5f6f6]">Headquarters</h3>
          </div>
          <div className="flex flex-col gap-1 type-body text-[#bdc4c8]">
            <p className="font-semibold text-[#f5f6f6]">{india.entity}</p>
            <p>{india.address}</p>
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 type-cta text-[#e22328] underline-offset-4 hover:underline"
          >
            Get Directions <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
    </aside>
  );
}

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Company", href: "/about" },
          { name: "Contact Us", href: "/contact" },
        ]}
      />
      <div className="relative w-full min-h-screen bg-[#080f12]">
        <CompanyHero
          ariaLabel="Contact us"
          crumbs={[{ label: "Home", href: "/" }, { label: "Company", href: "/about" }, { label: "Contact Us" }]}
          title={CONTACT_PAGE.title}
          intro={CONTACT_PAGE.intro}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-8">
              {/* useSearchParams needs a Suspense boundary so the page stays statically rendered. */}
              <Suspense fallback={<div className="min-h-[640px] bg-[#10181c] border border-[#253035] rounded-[4px]" />}>
                <ContactForm />
              </Suspense>
            </div>
            <div className="lg:col-span-4">
              <ContactDetails />
            </div>
          </div>
        </CompanyHero>

        <GlobalPresence />

        <section aria-labelledby="closing-heading" className="w-full bg-[#080f12] border-t border-[#253035] py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-4">
            <h2 id="closing-heading" className="type-hero text-[#f5f6f6]">
              {CONTACT_PAGE.closing.heading.replace(/\.+$/, "")}
              <span className="text-[#e22328]">.</span>
            </h2>
            <p className="type-statement text-[#bdc4c8]">{CONTACT_PAGE.closing.line}</p>
          </div>
        </section>
      </div>
    </>
  );
}
