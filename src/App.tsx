import { useEffect, useState } from 'react';
import { BatteryProduct } from './data/catalog';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductModal } from './components/ProductModal';
import { CompareBar } from './components/CompareBar';
import { ServicesSection } from './components/ServicesSection';
import { SizingCalculator } from './components/SizingCalculator';
import { ProjectsSection } from './components/ProjectsSection';
import { InquirySection, SavedInquiry } from './components/InquirySection';
import { QuoteDrawer } from './components/QuoteDrawer';
import { Footer } from './components/Footer';

const QUOTE_STORAGE_KEY = 'enerzonic_quote_items_v2';
const INQUIRIES_STORAGE_KEY = 'enerzonic_saved_inquiries_v1';

function readStoredQuote(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(QUOTE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function readStoredInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [quoteQuantities, setQuoteQuantities] = useState<Record<string, number>>(readStoredQuote);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(readStoredInquiries);
  const [activeProduct, setActiveProduct] = useState<BatteryProduct | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quoteQuantities));
    } catch {
      // ignore storage errors in restricted environments
    }
  }, [quoteQuantities]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(savedInquiries));
    } catch {
      // ignore storage errors in restricted environments
    }
  }, [savedInquiries]);

  const quoteCount = Object.values(quoteQuantities).reduce((sum, qty) => sum + qty, 0);

  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToQuote = (product: BatteryProduct) => {
    setQuoteQuantities((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] ?? 0) + 1,
    }));
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setQuoteQuantities((prev) => {
      const next = (prev[productId] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: Math.min(50, next) };
    });
  };

  const handleRemoveQuoteItem = (productId: string) => {
    setQuoteQuantities((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const handleClearQuoteItems = () => {
    setQuoteQuantities({});
  };

  const handleToggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId);
      if (prev.length >= 3) return prev;
      return [...prev, productId];
    });
  };

  const handleInquireNow = (product: BatteryProduct) => {
    setQuoteQuantities((prev) => ({
      ...prev,
      [product.id]: Math.max(1, prev[product.id] ?? 0),
    }));
    setActiveProduct(null);
    scrollToInquiry();
  };

  const handleAddRecommended = (product: BatteryProduct) => {
    setQuoteQuantities((prev) => ({
      ...prev,
      [product.id]: Math.max(1, prev[product.id] ?? 0),
    }));
    setDrawerOpen(true);
  };

  const handleSaveInquiry = (inquiry: SavedInquiry) => {
    setSavedInquiries((prev) => [inquiry, ...prev].slice(0, 10));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F7] text-[#0F1916]">
      <Header
        quoteCount={quoteCount}
        onOpenQuote={() => (quoteCount > 0 ? setDrawerOpen(true) : scrollToInquiry())}
      />

      <main className="flex-1">
        <Hero onScrollToInquiry={scrollToInquiry} />

        <ProductCatalog
          onInspect={(product) => setActiveProduct(product)}
          onAddToQuote={handleAddToQuote}
          quoteQuantities={quoteQuantities}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
        />

        <ServicesSection />

        <SizingCalculator
          onAddRecommended={handleAddRecommended}
          onInspectProduct={(product) => setActiveProduct(product)}
        />

        <ProjectsSection />

        <InquirySection
          quoteQuantities={quoteQuantities}
          onRemoveQuoteItem={handleRemoveQuoteItem}
          onClearQuoteItems={handleClearQuoteItems}
          savedInquiries={savedInquiries}
          onSaveInquiry={handleSaveInquiry}
        />
      </main>

      <Footer />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToQuote={handleAddToQuote}
        onInquireNow={handleInquireNow}
        qtyInQuote={activeProduct ? quoteQuantities[activeProduct.id] ?? 0 : 0}
      />

      <CompareBar
        compareIds={compareIds}
        onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onClear={() => setCompareIds([])}
        onAddToQuote={(product) => {
          handleAddToQuote(product);
          setDrawerOpen(true);
        }}
      />

      <QuoteDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        quoteQuantities={quoteQuantities}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveQuoteItem}
        onProceedToInquiry={scrollToInquiry}
      />
    </div>
  );
}
