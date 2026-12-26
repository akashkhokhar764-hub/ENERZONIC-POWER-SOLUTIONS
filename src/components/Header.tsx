import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  quoteCount: number;
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Batteries', href: '#batteries' },
  { label: 'Services', href: '#services' },
  { label: 'ROI Calculator', href: '#calculator' },
  { label: 'Projects', href: '#projects' },
];

export const Header: React.FC<HeaderProps> = ({ quoteCount, onOpenQuote }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#DCE1DE]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-[17px] font-bold tracking-tight text-[#0F1916] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] rounded-sm"
        >
          Enerzonic Power Solutions
        </a>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#43504B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#0F1916] underline-offset-4 hover:underline decoration-[#0F6A4A] decoration-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F6A4A] tabular-nums"
          >
            {quoteCount > 0 ? `Request Quote (${quoteCount})` : 'Request Quote'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#0F1916] rounded-md hover:bg-[#EEF1EF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCE1DE] bg-white px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-medium text-[#0F1916] border-b border-[#EEF1EF] last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            className="mt-3 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md transition-colors tabular-nums"
          >
            {quoteCount > 0 ? `Request Quote (${quoteCount})` : 'Request Quote'}
          </button>
        </div>
      )}
    </header>
  );
};
