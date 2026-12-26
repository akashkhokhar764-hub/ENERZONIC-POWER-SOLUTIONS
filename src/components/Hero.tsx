import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onScrollToInquiry: () => void;
}

const PROOF_METRICS = [
  {
    value: '12.8V – 51.2V',
    label: '100Ah, 200Ah, 300Ah, and 600Ah LiFePO4 batteries',
  },
  {
    value: 'From PKR 72k',
    label: '12.8V 100Ah through 51.2V 600Ah LiFePO4 packs',
  },
  {
    value: '0308-4373829',
    label: 'Direct WhatsApp for quotes, AC repair & support',
  },
  {
    value: 'Faisalabad HQ',
    label: 'Owned by Sharjeel Akash · Nationwide delivery',
  },
];

export const Hero: React.FC<HeroProps> = ({ onScrollToInquiry }) => {
  return (
    <section id="top" className="bg-white border-b border-[#DCE1DE]">
      <div className="max-w-[1280px] mx-auto px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-[13px] font-medium text-[#43504B] mb-5">
              Faisalabad, Pakistan · Powering a Better Tomorrow
            </p>

            <h1 className="font-display font-bold text-[#0F1916] tracking-tight leading-[1.06] text-balance text-[clamp(2.25rem,3.8vw,3.5rem)]">
              Reliable lithium power engineered for Pakistan.
            </h1>

            <p className="mt-6 text-[16px] leading-[1.65] text-[#43504B] max-w-[46ch]">
              Enerzonic Power Solutions offers Grade-A LiFePO4 lithium batteries (12.8V, 25.6V, 51.2V), complete solar system installations, and expert AC repair & installation across Faisalabad and Pakistan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onScrollToInquiry}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F6A4A]"
              >
                Request Custom Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#batteries"
                className="text-sm font-semibold text-[#0F1916] hover:text-[#0F6A4A] underline underline-offset-4 decoration-[#C3CBC7] hover:decoration-[#0F6A4A] transition-colors whitespace-nowrap shrink-0"
              >
                View Revised Rates
              </a>
            </div>
          </div>

          {/* Right column: Dominant 16:9 focal image */}
          <div className="lg:col-span-7 flex">
            <div className="w-full overflow-hidden rounded-lg border border-[#DCE1DE] bg-[#EEF1EF] aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              <SafeImage
                src={IMAGES.hero}
                alt="Modern residential house in Pakistan fitted with sleek rooftop monocrystalline solar panels at golden hour"
                fallbackTitle="Solar & Lithium Power Solutions"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column hairline Proof Strip */}
        <div className="mt-12 pt-8 border-t border-[#DCE1DE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROOF_METRICS.map((item) => (
            <div key={item.value} className="space-y-1.5">
              <p className="font-mono text-lg font-semibold text-[#0F1916] tracking-tight tabular-nums">
                {item.value}
              </p>
              <p className="text-sm leading-relaxed text-[#43504B]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
