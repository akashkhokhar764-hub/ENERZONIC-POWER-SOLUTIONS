import React from 'react';
import { SERVICES } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const ServicesSection: React.FC = () => {
  const featured = SERVICES[0];
  const rest = SERVICES.slice(1);

  return (
    <section id="services" className="py-16 lg:py-24 bg-white border-b border-[#DCE1DE]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-medium text-[#0F6A4A] mb-2">
            Capabilities and engineering
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1916] text-balance">
            End-to-end solar and lithium storage services
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#43504B]">
            Complete lithium battery sales, solar system installation, AC repair & installation, and after-sales support — all coordinated from Enerzonic Power Solutions in Faisalabad.
          </p>
        </div>

        {/* Asymmetric editorial bento layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Featured capability */}
          <article className="lg:col-span-7 bg-[#F7F8F7] border border-[#DCE1DE] rounded-lg overflow-hidden flex flex-col">
            {featured.image && (
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF1EF] border-b border-[#DCE1DE]">
                <SafeImage
                  src={featured.image}
                  alt={featured.imageAlt || featured.title}
                  fallbackTitle={featured.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-6 lg:p-8 flex-1 flex flex-col">
              <h3 className="font-display text-xl lg:text-2xl font-bold text-[#0F1916]">
                {featured.number}. {featured.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#43504B] max-w-[58ch]">
                {featured.description}
              </p>
              <p className="mt-auto pt-6 text-xs text-[#66736E] border-t border-[#DCE1DE]">
                {featured.deliverables}
              </p>
            </div>
          </article>

          {/* Secondary stacked numbered services */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#DCE1DE] border-y border-[#DCE1DE] lg:border-y-0 lg:border lg:border-[#DCE1DE] lg:rounded-lg lg:bg-white">
            {rest.map((service) => (
              <article
                key={service.number}
                className="py-6 lg:p-7 flex flex-col justify-between flex-1"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F1916]">
                    {service.number}. {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#43504B]">
                    {service.description}
                  </p>
                </div>
                <p className="mt-4 text-xs text-[#66736E]">
                  {service.deliverables}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
