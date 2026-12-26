import React, { useEffect } from 'react';
import { Check, Plus, ShieldCheck, X } from 'lucide-react';
import { BatteryProduct, formatPkr } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: BatteryProduct | null;
  onClose: () => void;
  onAddToQuote: (product: BatteryProduct) => void;
  onInquireNow: (product: BatteryProduct) => void;
  qtyInQuote: number;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToQuote,
  onInquireNow,
  qtyInQuote,
}) => {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const specRows: [string, string][] = [
    ['Model Code', product.modelCode],
    ['Cell Chemistry', product.chemistry],
    ['Nominal Voltage', product.nominalVoltage],
    ['Operating Voltage Range', product.voltageRange],
    ['Rated Capacity', `${product.capacityAh} Ah`],
    ['Total / Usable Energy', `${product.energyKwh} kWh / ${product.usableEnergyKwh} kWh (${product.dodPercent}% DoD)`],
    ['Max Continuous Charge', product.maxChargeCurrent],
    ['Max Continuous Discharge', product.maxDischargeCurrent],
    ['Peak Discharge Rating', product.peakDischarge],
    ['Recommended Inverter', product.recommendedInverterKw],
    ['Cycle Life', product.cycleLife],
    ['Communication Protocol', product.communication],
    ['Parallel Scalability', product.parallelSupport],
    ['Enclosure Protection', product.ipRating],
    ['Operating Temperature', product.operatingTemp],
    ['Dimensions (W × H × D)', product.dimensionsMm],
    ['Net Weight', `${product.weightKg} kg`],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F1916]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[960px] max-h-[90vh] bg-white border border-[#DCE1DE] rounded-lg overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DCE1DE] bg-white shrink-0">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#66736E]">
              {product.modelCode} · {product.series}
            </p>
            <h2
              id="product-modal-title"
              className="font-display text-xl font-bold text-[#0F1916] truncate"
            >
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification sheet"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#43504B] hover:text-[#0F1916] hover:bg-[#EEF1EF] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-4">
              <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#DCE1DE] bg-[#EEF1EF]">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackTitle={product.modelCode}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 rounded-md bg-[#F7F8F7] border border-[#DCE1DE] space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-[#66736E]">Indicative Unit Price</span>
                  <span className="font-mono text-lg font-bold text-[#0F1916] tabular-nums">
                    {formatPkr(product.indicativePricePkr)}
                  </span>
                </div>
                <p className="text-xs text-[#43504B]">{product.availability}</p>
                <p className="text-[11px] text-[#66736E]">
                  Final quotation adjusts for order quantity, city delivery, rack/cable kits, and inverter pairing.
                </p>
              </div>

              <div className="p-4 rounded-md bg-[#E8F2EE] border border-[#C7DFD5] space-y-1.5">
                <div className="flex items-center gap-2 text-[#0F6A4A] text-sm font-semibold">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {product.warrantyYears}-Year Local Warranty
                </div>
                <p className="text-xs leading-relaxed text-[#244137]">
                  {product.warrantyTerms}
                </p>
              </div>
            </div>

            <div className="md:col-span-7 space-y-6">
              <div>
                <p className="text-sm leading-relaxed text-[#43504B]">{product.summary}</p>
                <p className="mt-2 text-xs text-[#43504B]">
                  <span className="font-semibold text-[#0F1916]">Ideal application:</span>{' '}
                  {product.bestFor}
                </p>
              </div>

              {/* Technical Datasheet Table */}
              <div>
                <h3 className="font-display text-sm font-semibold text-[#0F1916] pb-2 border-b border-[#DCE1DE]">
                  Technical Specifications
                </h3>
                <dl className="divide-y divide-[#EEF1EF] text-xs">
                  {specRows.map(([label, value]) => (
                    <div
                      key={label}
                      className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <dt className="sm:col-span-5 text-[#66736E]">{label}</dt>
                      <dd className="sm:col-span-7 font-mono text-[#0F1916] tabular-nums">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Compatibility & Certifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="text-xs font-semibold text-[#0F1916] mb-2">
                    Verified Inverter Compatibility
                  </h4>
                  <p className="text-xs leading-relaxed text-[#43504B]">
                    {product.compatibleInverters.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#0F1916] mb-2">
                    Safety Certifications
                  </h4>
                  <p className="text-xs font-mono leading-relaxed text-[#43504B]">
                    {product.certifications.join(' · ')}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#0F1916] mb-2">
                  Built-In BMS Protections
                </h4>
                <p className="text-xs leading-relaxed text-[#43504B]">
                  {product.protections.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Modal Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 px-6 py-4 border-t border-[#DCE1DE] bg-[#F7F8F7] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-[#43504B] hover:text-[#0F1916] cursor-pointer text-left"
          >
            Back to Catalog
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onAddToQuote(product)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#0F1916] bg-white border border-[#C3CBC7] hover:bg-[#EEF1EF] rounded-md transition-colors cursor-pointer"
            >
              {qtyInQuote > 0 ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0F6A4A]" aria-hidden="true" />
                  Added to Quote ({qtyInQuote})
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add to Quote List
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onInquireNow(product)}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md transition-colors cursor-pointer"
            >
              Inquire About This Model
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
