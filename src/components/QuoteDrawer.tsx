import React, { useEffect } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { BATTERY_PRODUCTS, formatPkr } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface QuoteDrawerProps {
  open: boolean;
  onClose: () => void;
  quoteQuantities: Record<string, number>;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onProceedToInquiry: () => void;
}

export const QuoteDrawer: React.FC<QuoteDrawerProps> = ({
  open,
  onClose,
  quoteQuantities,
  onUpdateQty,
  onRemove,
  onProceedToInquiry,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const selectedItems = Object.entries(quoteQuantities)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const product = BATTERY_PRODUCTS.find((p) => p.id === id);
      return product ? { product, qty } : null;
    })
    .filter((item): item is { product: typeof BATTERY_PRODUCTS[number]; qty: number } => Boolean(item));

  const subtotalPkr = selectedItems.reduce(
    (sum, item) => sum + item.product.indicativePricePkr * item.qty,
    0
  );
  const totalKwh = selectedItems.reduce(
    (sum, item) => sum + item.product.energyKwh * item.qty,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F1916]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Quote request list"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] h-full bg-white border-l border-[#DCE1DE] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCE1DE]">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F1916]">
              Quote Request List
            </h2>
            <p className="text-xs text-[#66736E] tabular-nums">
              {selectedItems.length} model{selectedItems.length === 1 ? '' : 's'} selected · {totalKwh.toFixed(2)} kWh total
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote list"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#43504B] hover:bg-[#EEF1EF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {selectedItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-semibold text-[#0F1916]">
                No battery models added yet.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#43504B] max-w-[28ch] mx-auto">
                Add lithium batteries from the catalog or ROI calculator to attach them automatically to your inquiry.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToInquiry();
                }}
                className="mt-6 px-4 py-2.5 text-xs font-semibold text-[#0F6A4A] bg-[#E8F2EE] hover:bg-[#DCECE5] rounded-md cursor-pointer"
              >
                Go Directly to Inquiry Form
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#EEF1EF]">
              {selectedItems.map(({ product, qty }) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                  <div className="w-20 h-16 rounded overflow-hidden border border-[#DCE1DE] bg-[#EEF1EF] shrink-0">
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.modelCode}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-[#0F1916] truncate">
                          {product.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#66736E] tabular-nums">
                          {product.modelCode} · {product.nominalVoltage}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#66736E] hover:text-[#B91C1C] cursor-pointer p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-[#C3CBC7] rounded bg-[#F7F8F7]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#EEF1EF] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-semibold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#EEF1EF] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono text-xs font-semibold text-[#0F1916] tabular-nums">
                        {formatPkr(product.indicativePricePkr * qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-6 border-t border-[#DCE1DE] bg-[#F7F8F7] space-y-4">
          {selectedItems.length > 0 && (
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#43504B]">Indicative Hardware Total</span>
                <span className="font-mono font-bold text-[#0F1916] tabular-nums">
                  {formatPkr(subtotalPkr)}
                </span>
              </div>
              <p className="text-[11px] text-[#66736E]">
                Excludes city delivery, cabling, inverter hardware, and installation. Final quotation issued by our Faisalabad sales team.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onProceedToInquiry();
            }}
            className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md transition-colors cursor-pointer"
          >
            {selectedItems.length > 0 ? 'Continue to Inquiry Form' : 'Open Inquiry Form'}
          </button>
        </div>
      </div>
    </div>
  );
};
