"use client";

import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/ui/CTAButton";

const subsidiaries: {
  name: string;
  description: string;
  href: string;
  logo: string;
  hoverLogo: string;
  logoBox?: string;
  logoSizes?: string;
}[] = [
  {
    name: "X Labs",
    description: "Inhouse - Research, innovation and technology development.",
    href: "/ecosystem/x-labs",
    logo: "/assets/logo-xlabs.webp",
    hoverLogo: "/assets/logo-xlabs-hover.webp",
  },
  {
    name: "neXr Optronics",
    description: "Electro-optical systems manufacturing.",
    href: "/ecosystem/nexr-optronics",
    logo: "/assets/logo-nexr.webp",
    hoverLogo: "/assets/logo-nexr-hover.webp",
  },
  {
    name: "Mcray Xtend",
    description: "Advanced UAV Manufacturing",
    href: "/ecosystem/mcray-xtend",
    logo: "/assets/logo-mcray-xtend-wide.webp",
    hoverLogo: "/assets/logo-mcray-xtend-hover-wide.webp",
    // Very wide wordmark: in the shared 160px box it rendered only ~31px tall.
    logoBox: "w-[150px] sm:w-[330px] h-[29px] sm:h-[64px]",
    logoSizes: "(min-width: 640px) 330px, 150px",
  },
];

export default function BeyondIntegrationSection() {
  return (
    <section
      className="relative w-full bg-[#f5f6f6] text-[#080f12] py-[80px]"
      aria-label="Beyond Integration Built for Defence"
      data-node-id="640:3938"
    >
      <div className="max-w-[1280px] mx-auto w-full">
        {/* Editorial Statement Header matching Figma node 640:3939 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 px-6 sm:px-8 pb-16">
          <div>
            <h2 className="type-hero text-[#080f12] ">
              Beyond Integration.
              <br />
              Built for <span className="text-[#7f8a91]">Defence</span>
              <span className="text-[#e22328]">.</span>
            </h2>
          </div>

          <div>
            <CTAButton href="/ecosystem" variant="primary">
              Discover our Xfactor
            </CTAButton>
          </div>
        </div>

        {/* 3 Full-Width Subsidiary Strips matching Figma node 640:3949 - No bottom line on last item */}
        <div className="border-t border-[#a3adb2]">
          {subsidiaries.map((item, index) => {
            const isLast = index === subsidiaries.length - 1;
            return (
              <Link
                key={item.name}
                href={item.href}
                prefetch={false}
                className={`subsidiary-strip group relative block h-[220px] sm:h-[250px] px-6 sm:px-8 py-[28px] overflow-hidden ${
                  !isLast ? "border-b border-[#a3adb2]" : ""
                }`}
              >
                {/* Black fill that grows from bottom on hover — GPU-only transform */}
                <span
                  className="subsidiary-fill absolute inset-0 bg-[#080f12] will-change-transform"
                  aria-hidden="true"
                />

                {/* Content layer above the fill */}
                <div className="relative z-10 h-full flex items-start justify-between gap-6 sm:gap-10">
                  <div className="h-full flex flex-col justify-between min-w-0">
                    <h3 className="subsidiary-title type-hero text-[#7f8a91] ">
                      {item.name}
                    </h3>
                    <p className="subsidiary-desc type-h3 text-[#080f12] ">
                      {item.description}
                    </p>
                  </div>
                  <div className="shrink-0 pt-1">
                    <div className={`relative ${item.logoBox ?? "w-[120px] sm:w-[160px] h-[44px] sm:h-[56px]"}`}>
                      <Image
                        src={item.logo}
                        alt={`${item.name} logo`}
                        fill
                        sizes={item.logoSizes ?? "160px"}
                        className="object-contain object-right grayscale opacity-75 transition-opacity duration-300 ease-out group-hover:opacity-0"
                      />
                      <Image
                        src={item.hoverLogo}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes={item.logoSizes ?? "160px"}
                        className="object-contain object-right opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
