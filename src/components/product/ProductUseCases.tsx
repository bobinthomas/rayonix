import React from "react";
import type { ProductPageContent } from "@/content/products/types";

interface ProductUseCasesProps {
  useCases: ProductPageContent["useCases"];
}

export default function ProductUseCases({ useCases }: ProductUseCasesProps) {
  return (
    <section
      className="relative w-full bg-[#080f12] border-t border-[#253035] text-[#f5f6f6] py-16 lg:py-28"
      aria-label="Use Cases"
      data-node-id="527:2475"
    >
      <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-8 flex flex-col gap-8 lg:gap-10">
        {/* Header Row */}
        <div className="flex flex-col gap-2" data-node-id="527:2477">
          <h2 className="type-h2 text-[#f5f6f6]">{useCases.heading}</h2>
          {useCases.description && (
            <p className="type-body text-[#7f8a91] max-w-[60%]">{useCases.description}</p>
          )}
        </div>

        {/* Compact Stacked Use Case Boxes (2 in a row) */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {useCases.items.map((item, idx) => (
            <li
              key={item.id ?? item.title}
              className="bg-[#10181c] border border-[#253035] rounded-[4px] p-6 sm:p-7 flex flex-col gap-4 transition-colors hover:border-[#e22328]/50"
            >
              <div className="flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-[#10b981]" aria-hidden="true" />
                <span className="type-caption font-mono text-[#7f8a91] tracking-[0.08em]">
                  USECASE/{String(idx + 1).padStart(3, "0")}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="type-h3 text-[#f5f6f6]">{item.title}</h3>
                <p className="text-[15px] font-normal leading-[1.55] text-[#bdc4c8]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
