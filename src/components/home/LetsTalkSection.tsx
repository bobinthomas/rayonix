"use client";

import Image from "next/image";
import CTAButton from "@/components/ui/CTAButton";
import { useRequestModal } from "@/components/ui/RequestModal";
import TransformingHeading from "@/components/ui/TransformingHeading";

export default function LetsTalkSection() {
  const modal = useRequestModal();
  return (
    <section
      className="relative w-full bg-[#080f12] text-[#f5f6f6] pt-[64px] pb-[80px] rounded-none"
      aria-label="Contact and Collaboration"
      data-node-id="354:2993"
    >
      <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-[29px]">
        {/* Section Heading with Decrypt Animation matching Figma node 354:2994 */}
        <div>
          <TransformingHeading
            as="h2"
            segments={[
              {
                text: "Mission Starts Here",
                className: "text-[#f5f6f6]",
              },
              {
                text: ".",
                className: "text-[#e22328] font-bold",
              },
            ]}
            accentDot={false}
            className="type-hero"
          />
        </div>

        {/* 3 Pillars matching Figma node 354:2995 */}
        <div
          className="border-t border-[#262626] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#262626]"
          data-node-id="354:2995"
        >
          {/* Pillar 01: Operational Requirement */}
          <div
            className="px-6 sm:px-8 py-10 sm:py-[48px] flex flex-col justify-between min-h-[380px] lg:h-[401px]"
            data-node-id="354:2996"
          >
            <div className="flex flex-col gap-6">
              <div className="relative w-[40px] h-[45px]">
                <Image
                  src="/assets/talk-shield.svg"
                  alt="Operational Requirement"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="type-h3 text-[#f5f6f6] ">
                Have an Operational Requirement?
              </h3>
              <p className="type-body text-[#5c6e75] ">
                We assess mission-specific requirements and engineer integrated defence solutions tailored to operational needs.
              </p>
            </div>

            <div className="pt-6">
              <CTAButton
                onClick={() => modal?.openRequest({ kind: "demo", product: "Discuss Your Requirement" })}
                variant="secondary"
              >
                Discuss Your Requirement
              </CTAButton>
            </div>
          </div>

          {/* Pillar 02: Technology Partnership */}
          <div
            className="px-6 sm:px-8 py-10 sm:py-[48px] flex flex-col justify-between min-h-[380px] lg:h-[401px]"
            data-node-id="354:2997"
          >
            <div className="flex flex-col gap-6">
              <div className="relative w-[40px] h-[45px]">
                <Image
                  src="/assets/talk-partner.svg"
                  alt="Technology Partnership"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="type-h3 text-[#f5f6f6] ">
                Exploring a Technology Partnership?
              </h3>
              <p className="type-body text-[#5c6e75] ">
                We collaborate with global technology companies on system integration, manufacturing and market opportunities.
              </p>
            </div>

            <div className="pt-6">
              <CTAButton
                onClick={() => modal?.openRequest({ kind: "demo", product: "Partner With Us" })}
                variant="secondary"
              >
                Partner With Us
              </CTAButton>
            </div>
          </div>

          {/* Pillar 03: Connect With Team */}
          <div
            className="px-6 sm:px-8 py-10 sm:py-[48px] flex flex-col justify-between min-h-[380px] lg:h-[401px]"
            data-node-id="354:2998"
          >
            <div className="flex flex-col gap-6">
              <div className="relative w-[40px] h-[45px]">
                <Image
                  src="/assets/talk-connect.svg"
                  alt="Connect With Our Team"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="type-h3 text-[#f5f6f6] ">
                Want to Connect With Our Team?
              </h3>
              <p className="type-body text-[#5c6e75] ">
                Reach out to discuss business enquiries, technology capabilities and potential collaborations.
              </p>
            </div>

            <div className="pt-6">
              <CTAButton
                onClick={() => modal?.openRequest({ kind: "demo", product: "Get in Touch" })}
                variant="secondary"
              >
                Get in Touch
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
