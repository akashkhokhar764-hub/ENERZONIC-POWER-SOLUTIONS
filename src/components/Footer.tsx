import React from 'react';
import { BUSINESS_INFO } from '../data/catalog';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-[#DCE1DE] py-12">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#EEF1EF]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-[#0F1916]"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-2 text-xs font-medium text-[#0F6A4A]">
              {BUSINESS_INFO.tagline} · {BUSINESS_INFO.subTagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#43504B] max-w-[38ch]">
              Lithium batteries dealer, solar system installation, and AC repair & installation serving Faisalabad and customers nationwide.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-[#0F1916]">Explore</p>
            <ul className="space-y-2 text-[#43504B]">
              <li><a href="#batteries" className="hover:text-[#0F1916]">Battery Catalog & Rates</a></li>
              <li><a href="#services" className="hover:text-[#0F1916]">Solar & AC Services</a></li>
              <li><a href="#calculator" className="hover:text-[#0F1916]">ROI Calculator</a></li>
              <li><a href="#projects" className="hover:text-[#0F1916]">Completed Projects</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="font-semibold text-[#0F1916]">Contact & Office</p>
            <p className="text-[#43504B]">
              {BUSINESS_INFO.owner} ({BUSINESS_INFO.ownerTitle})
            </p>
            <p className="text-[#43504B]">
              WhatsApp:{' '}
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-[#0F6A4A] hover:underline tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
            <p className="text-[#66736E] text-xs leading-relaxed">
              {BUSINESS_INFO.address} · Nationwide supply across Punjab, Sindh, KPK, Balochistan, and ICT.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#66736E]">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Revised PKR rates subject to stock availability and order confirmation.</p>
        </div>
      </div>
    </footer>
  );
};
