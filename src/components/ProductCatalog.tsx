import React, { useMemo, useState } from 'react';
import { Check, LayoutGrid, Plus, Table2 } from 'lucide-react';
import {
  BATTERY_PRODUCTS,
  BUSINESS_INFO,
  BatteryProduct,
  CapacityRating,
  REVISED_RATE_CARD,
  VoltageSeries,
  formatPkr,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductCatalogProps {
  onInspect: (product: BatteryProduct) => void;
  onAddToQuote: (product: BatteryProduct) => void;
  quoteQuantities: Record<string, number>;
  compareIds: string[];
  onToggleCompare: (productId: string) => void;
}

const VOLTAGE_TABS: { value: 'all' | VoltageSeries; label: string }[] = [
  { value: 'all', label: 'All Voltages' },
  { value: '12.8V', label: '12.8V Series' },
  { value: '25.6V', label: '25.6V Series' },
  { value: '51.2V', label: '51.2V Series' },
];

const CAPACITY_TABS: { value: 'all' | CapacityRating; label: string }[] = [
  { value: 'all', label: 'All Ah' },
  { value: 100, label: '100Ah' },
  { value: 200, label: '200Ah' },
  { value: 300, label: '300Ah' },
  { value: 600, label: '600Ah' },
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onInspect,
  onAddToQuote,
  quoteQuantities,
  compareIds,
  onToggleCompare,
}) => {
  const [voltageSeries, setVoltageSeries] = useState<'all' | VoltageSeries>('all');
  const [capacity, setCapacity] = useState<'all' | CapacityRating>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const filteredProducts = useMemo(() => {
    return BATTERY_PRODUCTS.filter((p) => {
      const voltMatch = voltageSeries === 'all' || p.voltageSeries === voltageSeries;
      const capMatch = capacity === 'all' || p.capacityAh === capacity;
      return voltMatch && capMatch;
    });
  }, [voltageSeries, capacity]);

  return (
    <section id="batteries" className="py-16 lg:py-24 border-b border-[#DCE1DE]">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0F6A4A] mb-2">
              Lithium battery catalog · Revised rates
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1916] text-balance">
              12.8V, 25.6V, and 51.2V LiFePO4 batteries with updated PKR rates
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#43504B]">
              Filter by voltage rating and amp-hour capacity (100Ah to 600Ah). Compare technical specifications, warranty coverage, and latest rates directly from Enerzonic Power Solutions, Faisalabad.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#66736E] shrink-0">
            <span className="tabular-nums font-mono">{filteredProducts.length} models</span>
            <span aria-hidden="true">·</span>
            <span>WhatsApp {BUSINESS_INFO.phoneDisplay}</span>
          </div>
        </div>

        {/* Official Rate Sheet Strip */}
        <div className="mb-10 bg-white border border-[#DCE1DE] rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 bg-[#0F1916] text-white flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-semibold">
              Lithium Battery Rate Sheet (PKR)
            </h3>
            <span className="text-xs text-white/75">
              Faisalabad HQ · Owner: {BUSINESS_INFO.owner}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#EEF1EF]">
            {REVISED_RATE_CARD.map((tier) => (
              <div key={tier.capacity} className="p-4 flex flex-col justify-between gap-1.5">
                <span className="font-mono text-xs font-medium text-[#66736E] tabular-nums">
                  {tier.capacity} Rate
                </span>
                <span className="font-mono text-lg font-bold text-[#0F6A4A] tabular-nums">
                  {formatPkr(tier.pricePkr)}
                </span>
                <span className="text-[11px] leading-snug text-[#43504B]">
                  {tier.typicalConfig}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Filter & View Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#DCE1DE]">
          <div className="flex flex-wrap items-center gap-3">
            {/* Voltage Series Segmented Control */}
            <div
              role="tablist"
              aria-label="Filter batteries by voltage series"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF1EF] rounded-md"
            >
              {VOLTAGE_TABS.map((tab) => {
                const active = voltageSeries === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setVoltageSeries(tab.value)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                      active
                        ? 'bg-white text-[#0F1916] shadow-xs'
                        : 'text-[#43504B] hover:text-[#0F1916]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Capacity Ah Segmented Control */}
            <div
              role="tablist"
              aria-label="Filter batteries by amp-hour capacity"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF1EF] rounded-md"
            >
              {CAPACITY_TABS.map((tab) => {
                const active = capacity === tab.value;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCapacity(tab.value)}
                    className={`px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                      active
                        ? 'bg-white text-[#0F1916] shadow-xs'
                        : 'text-[#43504B] hover:text-[#0F1916]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* View Switcher */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#EEF1EF] rounded-md self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                viewMode === 'cards'
                  ? 'bg-white text-[#0F1916] shadow-xs'
                  : 'text-[#43504B] hover:text-[#0F1916]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              Card View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                viewMode === 'table'
                  ? 'bg-white text-[#0F1916] shadow-xs'
                  : 'text-[#43504B] hover:text-[#0F1916]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              Spec Table
            </button>
          </div>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#DCE1DE] rounded-lg">
            <p className="text-base font-medium text-[#0F1916]">
              No battery model combines {voltageSeries} with {capacity}Ah.
            </p>
            <p className="mt-1 text-sm text-[#43504B]">
              12.8V is available in 100Ah, 200Ah, and 300Ah. 25.6V and 51.2V include 100Ah, 200Ah, 300Ah, and 600Ah.
            </p>
            <button
              type="button"
              onClick={() => {
                setVoltageSeries('all');
                setCapacity('all');
              }}
              className="mt-5 px-4 py-2 text-sm font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md cursor-pointer"
            >
              Show All 11 Models
            </button>
          </div>
        ) : viewMode === 'cards' ? (
          /* Uniform 3-Column Card Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => {
              const inQuote = quoteQuantities[product.id] ?? 0;
              const isCompared = compareIds.includes(product.id);
              const compareFull = compareIds.length >= 3 && !isCompared;

              return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#DCE1DE] rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Product Visual */}
                  <button
                    type="button"
                    onClick={() => onInspect(product)}
                    className="block w-full aspect-[4/3] bg-[#EEF1EF] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F6A4A]"
                    aria-label={`View full specifications for ${product.name}`}
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.modelCode}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Card Body — Identical Field Order */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#66736E] font-mono">
                      <span>{product.modelCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.powerTierLabel}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0F1916]">
                      <button
                        type="button"
                        onClick={() => onInspect(product)}
                        className="text-left hover:text-[#0F6A4A] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#43504B] line-clamp-2">
                      {product.summary}
                    </p>

                    {/* Clean Key Specs Hairline Grid */}
                    <dl className="mt-5 pt-4 border-t border-[#EEF1EF] grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                      <div>
                        <dt className="text-[#66736E]">Voltage</dt>
                        <dd className="font-mono font-medium text-[#0F1916] mt-0.5 tabular-nums">
                          {product.nominalVoltage}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#66736E]">Capacity</dt>
                        <dd className="font-mono font-medium text-[#0F1916] mt-0.5 tabular-nums">
                          {product.capacityAh}Ah · {product.energyKwh} kWh
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#66736E]">Inverter Match</dt>
                        <dd className="font-mono font-medium text-[#0F1916] mt-0.5 tabular-nums truncate" title={product.recommendedInverterKw}>
                          {product.recommendedInverterKw}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#66736E]">Warranty</dt>
                        <dd className="font-mono font-medium text-[#0F1916] mt-0.5 tabular-nums">
                          {product.warrantyYears} Years
                        </dd>
                      </div>
                    </dl>

                    {/* Baseline Price & Actions */}
                    <div className="mt-auto pt-5">
                      <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#EEF1EF]">
                        <div>
                          <span className="font-mono text-lg font-bold text-[#0F1916] tabular-nums">
                            {formatPkr(product.indicativePricePkr)}
                          </span>
                          <p className="text-[11px] text-[#0F6A4A] font-medium mt-0.5">
                            {product.priceNote}
                          </p>
                        </div>

                        <label
                          className={`inline-flex items-center gap-1.5 text-xs select-none shrink-0 ${
                            compareFull ? 'text-[#9BA5A0] cursor-not-allowed' : 'text-[#43504B] cursor-pointer hover:text-[#0F1916]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isCompared}
                            disabled={compareFull}
                            onChange={() => onToggleCompare(product.id)}
                            className="w-3.5 h-3.5 accent-[#0F6A4A] rounded cursor-pointer disabled:cursor-not-allowed"
                          />
                          Compare
                        </label>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onAddToQuote(product)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A]"
                        >
                          {inQuote > 0 ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              In Quote ({inQuote})
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              Add to Quote
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onInspect(product)}
                          className="py-2.5 px-3.5 text-xs font-semibold text-[#0F1916] bg-[#EEF1EF] hover:bg-[#DCE1DE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A]"
                        >
                          Full Specs
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Technical Specification Matrix Table */
          <div className="bg-white border border-[#DCE1DE] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[980px]">
                <thead>
                  <tr className="border-b border-[#DCE1DE] bg-[#F7F8F7] text-[12px] font-semibold text-[#43504B]">
                    <th className="py-3.5 px-4">Model</th>
                    <th className="py-3.5 px-4">Voltage</th>
                    <th className="py-3.5 px-4">Capacity / Energy</th>
                    <th className="py-3.5 px-4">Rate Tier</th>
                    <th className="py-3.5 px-4">Recommended Inverter</th>
                    <th className="py-3.5 px-4">Warranty</th>
                    <th className="py-3.5 px-4 text-right">Revised Rate</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF1EF] text-[13px]">
                  {filteredProducts.map((product) => {
                    const inQuote = quoteQuantities[product.id] ?? 0;
                    return (
                      <tr
                        key={product.id}
                        className="hover:bg-[#F7F8F7]/80 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <button
                            type="button"
                            onClick={() => onInspect(product)}
                            className="text-left group cursor-pointer"
                          >
                            <span className="block font-display font-semibold text-[#0F1916] group-hover:text-[#0F6A4A]">
                              {product.name}
                            </span>
                            <span className="block font-mono text-xs text-[#66736E] mt-0.5">
                              {product.modelCode}
                            </span>
                          </button>
                        </td>
                        <td className="py-4 px-4 font-mono tabular-nums text-[#0F1916]">
                          <span className="block font-medium">{product.nominalVoltage}</span>
                          <span className="block text-[11px] text-[#66736E]">{product.voltageRange}</span>
                        </td>
                        <td className="py-4 px-4 font-mono tabular-nums text-[#0F1916]">
                          <span className="block font-medium">{product.capacityAh}Ah</span>
                          <span className="block text-[11px] text-[#66736E]">{product.energyKwh} kWh total</span>
                        </td>
                        <td className="py-4 px-4 text-xs text-[#43504B]">
                          {product.powerTierLabel}
                        </td>
                        <td className="py-4 px-4 text-xs text-[#43504B]">
                          {product.recommendedInverterKw}
                        </td>
                        <td className="py-4 px-4 font-mono tabular-nums text-[#0F1916]">
                          {product.warrantyYears} Years
                        </td>
                        <td className="py-4 px-4 text-right font-mono font-bold tabular-nums text-[#0F6A4A]">
                          {formatPkr(product.indicativePricePkr)}
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onInspect(product)}
                              className="px-2.5 py-1.5 text-xs font-medium text-[#43504B] hover:text-[#0F1916] cursor-pointer"
                            >
                              Specs
                            </button>
                            <button
                              type="button"
                              onClick={() => onAddToQuote(product)}
                              className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded transition-colors whitespace-nowrap cursor-pointer"
                            >
                              {inQuote > 0 ? `Added (${inQuote})` : 'Add'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
