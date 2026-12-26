import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BATTERY_PRODUCTS, BatteryProduct, formatPkr } from '../data/catalog';

interface CompareBarProps {
  compareIds: string[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onAddToQuote: (product: BatteryProduct) => void;
}

export const CompareBar: React.FC<CompareBarProps> = ({
  compareIds,
  onRemove,
  onClear,
  onAddToQuote,
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  const items = compareIds
    .map((id) => BATTERY_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is BatteryProduct => Boolean(p));

  useEffect(() => {
    if (!modalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [modalOpen]);

  if (items.length === 0) return null;

  const compareRows: { label: string; get: (p: BatteryProduct) => string }[] = [
    { label: 'Model Code', get: (p) => p.modelCode },
    { label: 'Series', get: (p) => p.categoryLabel },
    { label: 'Nominal Voltage', get: (p) => p.nominalVoltage },
    { label: 'Voltage Range', get: (p) => p.voltageRange },
    { label: 'Rated Capacity', get: (p) => `${p.capacityAh} Ah` },
    { label: 'Energy (Total / Usable)', get: (p) => `${p.energyKwh} / ${p.usableEnergyKwh} kWh` },
    { label: 'Max Discharge', get: (p) => p.maxDischargeCurrent },
    { label: 'Recommended Inverter', get: (p) => p.recommendedInverterKw },
    { label: 'Cycle Life', get: (p) => p.cycleLife },
    { label: 'Enclosure Rating', get: (p) => p.ipRating },
    { label: 'Weight', get: (p) => `${p.weightKg} kg` },
    { label: 'Warranty', get: (p) => `${p.warrantyYears} Years` },
    { label: 'Indicative Price', get: (p) => formatPkr(p.indicativePricePkr) },
  ];

  return (
    <>
      <div className="fixed bottom-0 inset-x-0 z-30 bg-[#0F1916] text-white border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold text-white/80 whitespace-nowrap">
              Compare ({items.length}/3):
            </span>
            {items.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 font-mono text-white"
              >
                {item.modelCode}
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.name} from comparison`}
                  className="text-white/60 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onClear}
              className="text-xs font-medium text-white/70 hover:text-white cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              disabled={items.length < 2}
              className="px-4 py-2 text-xs font-semibold bg-[#0F6A4A] hover:bg-[#14845C] disabled:bg-white/20 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Compare Side-by-Side
            </button>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1916]/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-side battery comparison"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-[920px] max-h-[88vh] bg-white rounded-lg border border-[#DCE1DE] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCE1DE]">
              <h2 className="font-display text-lg font-bold text-[#0F1916]">
                Battery Model Comparison
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close comparison"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#43504B] hover:bg-[#EEF1EF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto p-6">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-[#DCE1DE]">
                    <th className="py-3 pr-4 text-xs font-semibold text-[#66736E] w-44">
                      Specification
                    </th>
                    {items.map((item) => (
                      <th key={item.id} className="py-3 px-4 font-display text-sm font-bold text-[#0F1916]">
                        {item.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF1EF] text-xs">
                  {compareRows.map((row) => (
                    <tr key={row.label}>
                      <td className="py-2.5 pr-4 text-[#66736E]">{row.label}</td>
                      {items.map((item) => (
                        <td key={item.id} className="py-2.5 px-4 font-mono tabular-nums text-[#0F1916]">
                          {row.get(item)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="pt-4 pr-4 text-[#66736E]">Quote</td>
                    {items.map((item) => (
                      <td key={item.id} className="pt-4 px-4">
                        <button
                          type="button"
                          onClick={() => {
                            onAddToQuote(item);
                            setModalOpen(false);
                          }}
                          className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md cursor-pointer"
                        >
                          Add to Quote
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
