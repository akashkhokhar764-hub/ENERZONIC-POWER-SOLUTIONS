import React, { useMemo, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import {
  BATTERY_PRODUCTS,
  BatteryProduct,
  PAKISTAN_APPLIANCES,
  formatPkr,
} from '../data/catalog';

interface SizingCalculatorProps {
  onAddRecommended: (product: BatteryProduct) => void;
  onInspectProduct: (product: BatteryProduct) => void;
}

const CITY_SUN_HOURS: Record<string, number> = {
  Faisalabad: 5.4,
  Lahore: 5.2,
  Karachi: 5.6,
  Islamabad: 5.0,
  Multan: 5.7,
  Peshawar: 5.1,
  Quetta: 6.0,
};

const BACKUP_PRESETS = [
  { id: '2h', label: '2 hrs', desc: 'Essential loads', hours: 2 },
  { id: '4h', label: '4 hrs', desc: 'Standard outage', hours: 4 },
  { id: '6h', label: '6 hrs', desc: 'Extended outage', hours: 6 },
  { id: '8h', label: '8 hrs', desc: 'Overnight backup', hours: 8 },
];

export const SizingCalculator: React.FC<SizingCalculatorProps> = ({
  onAddRecommended,
  onInspectProduct,
}) => {
  const [mode, setMode] = useState<'roi' | 'load'>('roi');

  // ROI Calculator State
  const [monthlyBillPkr, setMonthlyBillPkr] = useState<number>(85000);
  const [city, setCity] = useState<string>('Faisalabad');
  const [tariffType, setTariffType] = useState<'residential' | 'commercial'>('residential');
  const [backupHours, setBackupHours] = useState<number>(4);
  const [tariffEscalationPct, setTariffEscalationPct] = useState<number>(8);

  // Appliance Load Sizer State
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    PAKISTAN_APPLIANCES.forEach((a) => {
      initial[a.id] = a.defaultQty;
    });
    return initial;
  });
  const [loadBackupHours, setLoadBackupHours] = useState<number>(4);

  const roiResult = useMemo(() => {
    const effectiveRatePkr = tariffType === 'residential' ? 52 : 66;
    const sunHours = CITY_SUN_HOURS[city] ?? 5.3;
    const monthlyUnitsKwh = monthlyBillPkr / effectiveRatePkr;
    // Performance ratio 0.80 yields monthly generation per kW = sunHours * 30 * 0.80
    const genPerKwMonth = sunHours * 30 * 0.8;
    const rawSolarKw = monthlyUnitsKwh / genPerKwMonth;
    const recommendedSolarKw = Math.max(3, Math.ceil(rawSolarKw * 2) / 2);

    // Backup sizing derived from estimated average load & outage window
    const avgHourlyLoadKw = monthlyUnitsKwh / (30 * 24);
    const peakBackupLoadKw = Math.max(1.2, avgHourlyLoadKw * (tariffType === 'commercial' ? 1.75 : 1.55));
    const requiredEnergyKwh = (peakBackupLoadKw * backupHours) / (0.9 * 0.92);

    // Pick closest Enerzonic battery that comfortably meets required energy
    const sorted = [...BATTERY_PRODUCTS].sort((a, b) => a.energyKwh - b.energyKwh);
    const recommendedBattery =
      sorted.find((b) => b.energyKwh >= requiredEnergyKwh) ?? sorted[sorted.length - 1];

    const batteryUnitsNeeded =
      recommendedBattery.energyKwh < requiredEnergyKwh
        ? Math.ceil(requiredEnergyKwh / recommendedBattery.energyKwh)
        : 1;

    // Indicative turnkey solar (panels + hybrid inverter + mounting + net metering, excl. battery)
    const solarCostPerKw = tariffType === 'commercial' ? 145000 : 165000;
    const solarHardwareCost = recommendedSolarKw * solarCostPerKw;
    const batteryCost = recommendedBattery.indicativePricePkr * batteryUnitsNeeded;
    const totalSystemCost = solarHardwareCost + batteryCost;

    // Realistic savings offset (88% for residential net-metering, 82% commercial peak offset)
    const offsetRatio = tariffType === 'residential' ? 0.88 : 0.82;
    const estMonthlyGenKwh = recommendedSolarKw * genPerKwMonth;
    const offsetKwh = Math.min(monthlyUnitsKwh * offsetRatio, estMonthlyGenKwh * 0.95);
    const monthlySavingsPkr = Math.round((offsetKwh * effectiveRatePkr) / 500) * 500;
    const annualSavingsYr1 = monthlySavingsPkr * 12;

    // 10-year cumulative grid bill vs solar investment with annual tariff escalation
    let tenYearGridBill = 0;
    let tenYearSavings = 0;
    let paybackYears = 0;
    let cumulativeSavings = 0;

    for (let y = 1; y <= 10; y++) {
      const escalationFactor = Math.pow(1 + tariffEscalationPct / 100, y - 1);
      const yearBill = monthlyBillPkr * 12 * escalationFactor;
      const yearSaving = annualSavingsYr1 * escalationFactor * (y === 1 ? 1 : Math.pow(0.995, y - 1));
      tenYearGridBill += yearBill;
      if (paybackYears === 0 && cumulativeSavings + yearSaving >= totalSystemCost) {
        const remaining = totalSystemCost - cumulativeSavings;
        paybackYears = y - 1 + remaining / yearSaving;
      }
      cumulativeSavings += yearSaving;
      tenYearSavings += yearSaving;
    }

    if (paybackYears === 0) {
      paybackYears = totalSystemCost / Math.max(annualSavingsYr1, 1);
    }

    const tenYearResidualBill = Math.max(0, tenYearGridBill - tenYearSavings);
    const tenYearTotalWithSolar = totalSystemCost + tenYearResidualBill;
    const netTenYearSavings = Math.max(0, tenYearGridBill - tenYearTotalWithSolar);

    return {
      monthlyUnitsKwh: Math.round(monthlyUnitsKwh),
      recommendedSolarKw,
      requiredEnergyKwh: Number(requiredEnergyKwh.toFixed(1)),
      recommendedBattery,
      batteryUnitsNeeded,
      solarHardwareCost,
      batteryCost,
      totalSystemCost,
      monthlySavingsPkr,
      annualSavingsYr1,
      paybackYears: Number(paybackYears.toFixed(1)),
      tenYearGridBill,
      tenYearTotalWithSolar,
      netTenYearSavings,
      offsetPercent: Math.round(offsetRatio * 100),
      sunHours,
    };
  }, [monthlyBillPkr, city, tariffType, backupHours, tariffEscalationPct]);

  const loadResult = useMemo(() => {
    const totalWatts = PAKISTAN_APPLIANCES.reduce(
      (sum, item) => sum + item.watts * (quantities[item.id] ?? 0),
      0
    );
    const peakKw = totalWatts / 1000;
    const rawKwh = peakKw * loadBackupHours;
    // Account for 90% DoD and 92% inverter conversion efficiency
    const requiredStorageKwh = rawKwh / (0.9 * 0.92);

    const sorted = [...BATTERY_PRODUCTS].sort((a, b) => a.energyKwh - b.energyKwh);
    const recommendedBattery =
      sorted.find((b) => b.energyKwh >= requiredStorageKwh) ?? sorted[sorted.length - 1];
    const minSolarKw = Math.max(3, Math.ceil((peakKw * 1.6 + 1.5) * 2) / 2);

    return {
      totalWatts,
      peakKw: Number(peakKw.toFixed(2)),
      requiredStorageKwh: Number(requiredStorageKwh.toFixed(1)),
      recommendedBattery,
      minSolarKw,
    };
  }, [quantities, loadBackupHours]);

  const adjustQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(20, (prev[id] ?? 0) + delta)),
    }));
  };

  const gridBarMax = Math.max(roiResult.tenYearGridBill, roiResult.tenYearTotalWithSolar, 1);
  const solarCostBarPct = Math.round((roiResult.tenYearTotalWithSolar / gridBarMax) * 100);

  return (
    <section id="calculator" className="py-16 lg:py-24 border-b border-[#DCE1DE]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0F6A4A] mb-2">
              Solar savings and ROI calculator
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1916] text-balance">
              Estimate monthly bill savings, payback, and battery size
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#43504B]">
              Enter your current electricity bill and outage backup needs to see realistic savings with Enerzonic solar and LiFePO4 storage, or switch to appliance-level load sizing.
            </p>
          </div>

          {/* Mode Toggle */}
          <div
            role="tablist"
            aria-label="Calculator mode"
            className="inline-flex items-center gap-1 p-1 bg-[#EEF1EF] rounded-md self-start lg:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'roi'}
              onClick={() => setMode('roi')}
              className={`px-4 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                mode === 'roi' ? 'bg-white text-[#0F1916] shadow-xs' : 'text-[#43504B] hover:text-[#0F1916]'
              }`}
            >
              Bill & ROI Estimator
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'load'}
              onClick={() => setMode('load')}
              className={`px-4 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                mode === 'load' ? 'bg-white text-[#0F1916] shadow-xs' : 'text-[#43504B] hover:text-[#0F1916]'
              }`}
            >
              Appliance Backup Sizer
            </button>
          </div>
        </div>

        {mode === 'roi' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Inputs Panel */}
            <div className="lg:col-span-5 bg-white border border-[#DCE1DE] rounded-lg p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-6">
                {/* Monthly Electricity Bill */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <label
                      htmlFor="monthly-bill-input"
                      className="text-sm font-semibold text-[#0F1916]"
                    >
                      Average Monthly Electricity Bill
                    </label>
                    <span className="font-mono text-base font-bold text-[#0F6A4A] tabular-nums">
                      {formatPkr(monthlyBillPkr)}
                    </span>
                  </div>
                  <input
                    id="monthly-bill-input"
                    type="range"
                    min={20000}
                    max={600000}
                    step={5000}
                    value={Math.min(600000, monthlyBillPkr)}
                    onChange={(e) => setMonthlyBillPkr(Number(e.target.value))}
                    className="w-full accent-[#0F6A4A] cursor-pointer"
                  />
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-[#66736E] tabular-nums">
                      PKR 20k
                    </span>
                    <input
                      type="number"
                      min={10000}
                      max={3000000}
                      step={5000}
                      value={monthlyBillPkr}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (!Number.isNaN(val)) setMonthlyBillPkr(Math.max(10000, val));
                      }}
                      aria-label="Enter exact monthly electricity bill in PKR"
                      className="w-36 px-3 py-1.5 text-right font-mono text-xs text-[#0F1916] bg-[#F7F8F7] border border-[#C3CBC7] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] tabular-nums"
                    />
                    <span className="text-[11px] font-mono text-[#66736E] tabular-nums">
                      PKR 600k+
                    </span>
                  </div>
                </div>

                {/* City & Tariff Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="roi-city"
                      className="block text-xs font-semibold text-[#0F1916] mb-1.5"
                    >
                      City (Sun Hours)
                    </label>
                    <select
                      id="roi-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#F7F8F7] border border-[#C3CBC7] rounded-md text-[#0F1916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A]"
                    >
                      {Object.keys(CITY_SUN_HOURS).map((c) => (
                        <option key={c} value={c}>
                          {c} ({CITY_SUN_HOURS[c]} hrs/day)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="roi-tariff"
                      className="block text-xs font-semibold text-[#0F1916] mb-1.5"
                    >
                      Connection Type
                    </label>
                    <select
                      id="roi-tariff"
                      value={tariffType}
                      onChange={(e) =>
                        setTariffType(e.target.value as 'residential' | 'commercial')
                      }
                      className="w-full px-3 py-2.5 text-sm bg-[#F7F8F7] border border-[#C3CBC7] rounded-md text-[#0F1916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A]"
                    >
                      <option value="residential">Residential Net-Metering</option>
                      <option value="commercial">Commercial / 3-Phase</option>
                    </select>
                  </div>
                </div>

                {/* Daily Backup Requirement */}
                <div>
                  <span className="block text-sm font-semibold text-[#0F1916] mb-2">
                    Power Backup Requirement
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {BACKUP_PRESETS.map((preset) => {
                      const active = backupHours === preset.hours;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setBackupHours(preset.hours)}
                          className={`py-2.5 px-2 rounded-md border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                            active
                              ? 'bg-[#E8F2EE] border-[#0F6A4A] text-[#0F1916]'
                              : 'bg-[#F7F8F7] border-[#DCE1DE] text-[#43504B] hover:border-[#C3CBC7]'
                          }`}
                        >
                          <span className="block font-mono text-xs font-semibold tabular-nums">
                            {preset.label}
                          </span>
                          <span className="block text-[10px] mt-0.5 text-[#66736E]">
                            {preset.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Grid Tariff Escalation */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-1.5">
                    <label
                      htmlFor="tariff-escalation"
                      className="text-xs font-semibold text-[#0F1916]"
                    >
                      Expected Annual Grid Tariff Increase
                    </label>
                    <span className="font-mono text-xs font-semibold text-[#0F1916] tabular-nums">
                      {tariffEscalationPct}% / year
                    </span>
                  </div>
                  <input
                    id="tariff-escalation"
                    type="range"
                    min={0}
                    max={16}
                    step={1}
                    value={tariffEscalationPct}
                    onChange={(e) => setTariffEscalationPct(Number(e.target.value))}
                    className="w-full accent-[#0F6A4A] cursor-pointer"
                  />
                </div>
              </div>

              <p className="pt-4 border-t border-[#EEF1EF] text-[11px] leading-relaxed text-[#66736E]">
                Calculations use indicative {city} peak irradiance ({roiResult.sunHours} hrs/day), ~{roiResult.monthlyUnitsKwh.toLocaleString('en-PK')} kWh/mo consumption, and 90% LiFePO4 DoD. Actual savings depend on roof shading and DISCO billing slabs.
              </p>
            </div>

            {/* Right Results Panel */}
            <div className="lg:col-span-7 bg-[#0F1916] text-white rounded-lg p-6 lg:p-8 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-medium text-white/70">
                  Estimated savings and return · {city} ({tariffType === 'residential' ? 'Residential' : 'Commercial'})
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 border-b border-white/15">
                  <div>
                    <p className="text-xs text-white/70">Estimated Monthly Savings</p>
                    <p className="mt-1 font-mono text-2xl lg:text-3xl font-semibold tabular-nums text-white">
                      {formatPkr(roiResult.monthlySavingsPkr)}
                    </p>
                    <p className="mt-1 text-xs text-white/60 tabular-nums">
                      ~{roiResult.offsetPercent}% utility bill offset
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-white/70">Estimated Payback</p>
                    <p className="mt-1 font-mono text-2xl lg:text-3xl font-semibold tabular-nums text-[#6EE7B7]">
                      {roiResult.paybackYears} yrs
                    </p>
                    <p className="mt-1 text-xs text-white/60 tabular-nums">
                      {formatPkr(roiResult.annualSavingsYr1)} / yr (Year 1)
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-white/70">10-Year Net Savings</p>
                    <p className="mt-1 font-mono text-2xl lg:text-3xl font-semibold tabular-nums text-white">
                      {formatPkr(Math.round(roiResult.netTenYearSavings / 1000) * 1000)}
                    </p>
                    <p className="mt-1 text-xs text-white/60">
                      After system cost recovery
                    </p>
                  </div>
                </div>

                {/* 10-Year Comparison Bars */}
                <div className="mt-6 space-y-4">
                  <h3 className="text-xs font-semibold text-white/80">
                    10-Year Electricity Spend Comparison
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-white/75">Staying on Grid Only ({tariffEscalationPct}%/yr escalation)</span>
                        <span className="font-mono font-semibold tabular-nums">
                          {formatPkr(Math.round(roiResult.tenYearGridBill / 1000) * 1000)}
                        </span>
                      </div>
                      <div className="h-3 w-full bg-white/10 rounded-sm overflow-hidden">
                        <div className="h-full bg-white/40 rounded-sm" style={{ width: '100%' }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-white">With Enerzonic Solar + Lithium Storage</span>
                        <span className="font-mono font-semibold tabular-nums text-[#6EE7B7]">
                          {formatPkr(Math.round(roiResult.tenYearTotalWithSolar / 1000) * 1000)}
                        </span>
                      </div>
                      <div className="h-3 w-full bg-white/10 rounded-sm overflow-hidden">
                        <div
                          className="h-full bg-[#10B981] rounded-sm transition-transform duration-300 origin-left"
                          style={{ width: `${Math.max(8, solarCostBarPct)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommended Configuration Box */}
              <div className="p-5 rounded-md bg-white/[0.06] border border-white/15 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-white/70">Recommended Enerzonic Configuration</p>
                    <h4 className="mt-1 font-display text-lg font-bold text-white">
                      {roiResult.recommendedSolarKw} kW Solar + {roiResult.batteryUnitsNeeded}×{' '}
                      {roiResult.recommendedBattery.name}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-white/70 tabular-nums">
                      {roiResult.recommendedBattery.nominalVoltage} · Required backup {roiResult.requiredEnergyKwh} kWh · {roiResult.recommendedBattery.warrantyYears}-yr battery warranty
                    </p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <p className="text-[11px] text-white/60">Est. Turnkey Investment</p>
                    <p className="font-mono text-lg font-semibold text-white tabular-nums">
                      {formatPkr(roiResult.totalSystemCost)}
                    </p>
                    <p className="font-mono text-[11px] text-white/60 tabular-nums">
                      Battery: {formatPkr(roiResult.batteryCost)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onAddRecommended(roiResult.recommendedBattery)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F1916] bg-white hover:bg-[#E8F2EE] rounded-md transition-colors cursor-pointer"
                  >
                    Add Recommended Battery to Quote
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectProduct(roiResult.recommendedBattery)}
                    className="text-xs font-medium text-white/80 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Inspect {roiResult.recommendedBattery.modelCode} Specs
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Appliance-by-Appliance Backup Load Sizer */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white border border-[#DCE1DE] rounded-lg p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#DCE1DE]">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F1916]">
                    Select Active Backup Appliances
                  </h3>
                  <p className="text-xs text-[#66736E] mt-0.5">
                    Typical wattage ratings for Pakistani homes and offices
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <label htmlFor="load-hours" className="text-xs font-semibold text-[#0F1916]">
                    Backup Hours:
                  </label>
                  <span className="font-mono text-sm font-bold text-[#0F6A4A] tabular-nums w-8">
                    {loadBackupHours}h
                  </span>
                  <input
                    id="load-hours"
                    type="range"
                    min={1}
                    max={12}
                    step={1}
                    value={loadBackupHours}
                    onChange={(e) => setLoadBackupHours(Number(e.target.value))}
                    className="w-24 accent-[#0F6A4A] cursor-pointer"
                  />
                </div>
              </div>

              <div className="divide-y divide-[#EEF1EF]">
                {PAKISTAN_APPLIANCES.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#0F1916]">{item.name}</p>
                        <p className="text-xs text-[#66736E] font-mono tabular-nums">
                          {item.watts}W each · {item.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline font-mono text-xs text-[#43504B] w-16 text-right tabular-nums">
                          {item.watts * qty}W
                        </span>
                        <div className="inline-flex items-center border border-[#C3CBC7] rounded-md bg-[#F7F8F7]">
                          <button
                            type="button"
                            onClick={() => adjustQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#0F1916] hover:bg-[#EEF1EF] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#0F1916] hover:bg-[#EEF1EF] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0F1916] text-white rounded-lg p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-white/70">Calculated Backup Demand</p>
                <div className="mt-4 grid grid-cols-2 gap-6 pb-6 border-b border-white/15">
                  <div>
                    <p className="text-xs text-white/70">Connected Load</p>
                    <p className="mt-1 font-mono text-3xl font-semibold tabular-nums">
                      {loadResult.peakKw} kW
                    </p>
                    <p className="text-[11px] font-mono text-white/60 tabular-nums mt-0.5">
                      {loadResult.totalWatts.toLocaleString()} W total
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Required Storage</p>
                    <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-[#6EE7B7]">
                      {loadResult.requiredStorageKwh} kWh
                    </p>
                    <p className="text-[11px] text-white/60 mt-0.5">
                      For {loadBackupHours} hrs · 90% DoD
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <p className="text-xs text-white/70">Recommended LiFePO4 Battery Pack</p>
                  <h4 className="font-display text-2xl font-bold">
                    {loadResult.recommendedBattery.name}
                  </h4>
                  <p className="font-mono text-xs text-white/75 tabular-nums">
                    {loadResult.recommendedBattery.modelCode} · {loadResult.recommendedBattery.nominalVoltage} · {loadResult.recommendedBattery.energyKwh} kWh
                  </p>
                  <p className="text-sm text-white/70 pt-2">
                    Pair with at least a{' '}
                    <span className="font-mono font-semibold text-white">
                      {loadResult.minSolarKw} kW
                    </span>{' '}
                    hybrid solar array to recharge fully during daylight hours.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onAddRecommended(loadResult.recommendedBattery)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#0F1916] bg-white hover:bg-[#E8F2EE] rounded-md transition-colors cursor-pointer"
                >
                  Add {loadResult.recommendedBattery.modelCode} to Quote
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onInspectProduct(loadResult.recommendedBattery)}
                  className="px-4 py-3 text-xs font-medium text-white border border-white/25 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                >
                  View Specs
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
