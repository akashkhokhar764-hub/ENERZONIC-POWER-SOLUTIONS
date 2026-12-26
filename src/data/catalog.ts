export type VoltageSeries = '12.8V' | '25.6V' | '51.2V';
export type CapacityRating = 100 | 200 | 300 | 600;

export interface BatteryProduct {
  id: string;
  modelCode: string;
  name: string;
  series: string;
  voltageSeries: VoltageSeries;
  categoryLabel: string;
  nominalVoltage: string;
  voltageRange: string;
  capacityAh: CapacityRating;
  energyKwh: number;
  usableEnergyKwh: number;
  dodPercent: number;
  powerTierLabel: string;
  maxChargeCurrent: string;
  maxDischargeCurrent: string;
  peakDischarge: string;
  recommendedInverterKw: string;
  chemistry: string;
  cycleLife: string;
  communication: string;
  parallelSupport: string;
  ipRating: string;
  operatingTemp: string;
  dimensionsMm: string;
  weightKg: number;
  warrantyYears: number;
  warrantyTerms: string;
  indicativePricePkr: number;
  priceNote: string;
  availability: 'In Stock — Faisalabad HQ' | 'In Stock — Nationwide' | 'Made to Order (7–10 Days)';
  image: string;
  imageAlt: string;
  summary: string;
  bestFor: string;
  certifications: string[];
  compatibleInverters: string[];
  protections: string[];
}

export interface RateCardTier {
  capacity: string;
  pricePkr: number;
  typicalConfig: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
}

export interface ProjectCase {
  id: string;
  title: string;
  location: string;
  province: string;
  utility: string;
  systemSize: string;
  storageSize: string;
  primaryMetric: string;
  metricLabel: string;
  timeframe: string;
  challenge: string;
  outcome: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
}

export interface ApplianceItem {
  id: string;
  name: string;
  watts: number;
  defaultQty: number;
  category: string;
}

export const BUSINESS_INFO = {
  name: 'Enerzonic Power Solutions',
  owner: 'Sharjeel Akash',
  ownerTitle: 'Owner',
  tagline: 'Powering a Better Tomorrow',
  subTagline: 'Go Green, Save Energy',
  phoneDisplay: '0308-4373829',
  whatsappDigits: '923084373829',
  whatsappUrl: 'https://wa.me/923084373829',
  address: 'Faisalabad, Punjab, Pakistan',
  bannerImage: '/assets/aistudio/file_00000000d9648211ac33f0826769ab70_7fd3d8bc.png',
  bannerAlt:
    'Enerzonic Power Solutions official banner showing Sharjeel Akash (Owner), WhatsApp 0308-4373829, AC repair and installation, solar system installation, and lithium batteries dealer',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_solar_pakistan_1798238360834.jpg',
  wallBattery: '/src/assets/images/battery_wall_5kwh_1798238361675.jpg',
  rackBattery: '/src/assets/images/battery_rack_10kwh_1798238360984.jpg',
  commercialBattery: '/src/assets/images/battery_commercial_30kwh_1798238362396.jpg',
  engineering: '/src/assets/images/service_solar_engineering_1798238361839.jpg',
  rooftopProject: '/src/assets/images/project_commercial_rooftop_1798238362422.jpg',
};

export const REVISED_RATE_CARD: RateCardTier[] = [
  { capacity: '3 kW', pricePkr: 145000, typicalConfig: '12.8V 200Ah · 25.6V 100Ah' },
  { capacity: '5 kW', pricePkr: 230000, typicalConfig: '25.6V 200Ah · 51.2V 100Ah' },
  { capacity: '7 kW', pricePkr: 295000, typicalConfig: '25.6V 300Ah (7.68 kWh class)' },
  { capacity: '8 kW', pricePkr: 345000, typicalConfig: '8 kW hybrid pack configuration' },
  { capacity: '10.24 kW', pricePkr: 425000, typicalConfig: '51.2V 200Ah LiFePO4' },
  { capacity: '16 kW', pricePkr: 560000, typicalConfig: '51.2V 300Ah · 25.6V 600Ah' },
];

export const BATTERY_PRODUCTS: BatteryProduct[] = [
  // ── 12.8V Series (100Ah, 200Ah, 300Ah) ──
  {
    id: 'ez-12-100',
    modelCode: 'EZ-12-100',
    name: 'Enerzonic 12.8V 100Ah LiFePO4',
    series: '12.8V UPS & Solar Series',
    voltageSeries: '12.8V',
    categoryLabel: '12.8V Series',
    nominalVoltage: '12.8V DC',
    voltageRange: '11.2V – 14.6V',
    capacityAh: 100,
    energyKwh: 1.28,
    usableEnergyKwh: 1.15,
    dodPercent: 90,
    powerTierLabel: 'Compact 12V Pack',
    maxChargeCurrent: '50A (0.5C)',
    maxDischargeCurrent: '100A (1C)',
    peakDischarge: '150A for 5s',
    recommendedInverterKw: '1 kW – 1.5 kW 12V UPS',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,000+ cycles @ 80% DoD, 25°C',
    communication: 'LED SOC / Bluetooth BMS option',
    parallelSupport: 'Up to 4 units parallel',
    ipRating: 'IP65 Sealed Case',
    operatingTemp: 'Charge 0–55°C · Discharge -10–60°C',
    dimensionsMm: '330 × 218 × 172 mm',
    weightKg: 12.5,
    warrantyYears: 5,
    warrantyTerms: '5-year warranty covering BMS protection and cell integrity with local support in Faisalabad.',
    indicativePricePkr: 72000,
    priceNote: '12.8V 100Ah · 1.28 kWh',
    availability: 'In Stock — Faisalabad HQ',
    image: IMAGES.wallBattery,
    imageAlt: 'Enerzonic 12.8V 100Ah LiFePO4 lithium battery pack',
    summary: 'Drop-in replacement for single 12V lead-acid UPS batteries powering lights, fans, routers, and home electronics.',
    bestFor: 'Small UPS backups, CCTV systems, shop lighting, and RV/camping power.',
    certifications: ['IEC 62619', 'UN38.3', 'CE', 'RoHS'],
    compatibleInverters: ['Homage', 'Inverex 12V', 'APC', 'Ziewnic 12V', 'Standard MPPT 12V'],
    protections: ['Over-Voltage', 'Under-Voltage', 'Over-Current', 'Short Circuit', 'Thermal Cutoff'],
  },
  {
    id: 'ez-12-200',
    modelCode: 'EZ-12-200',
    name: 'Enerzonic 12.8V 200Ah LiFePO4',
    series: '12.8V UPS & Solar Series',
    voltageSeries: '12.8V',
    categoryLabel: '12.8V Series',
    nominalVoltage: '12.8V DC',
    voltageRange: '11.2V – 14.6V',
    capacityAh: 200,
    energyKwh: 2.56,
    usableEnergyKwh: 2.3,
    dodPercent: 90,
    powerTierLabel: '3 kW Rate Tier',
    maxChargeCurrent: '100A (0.5C)',
    maxDischargeCurrent: '150A (0.75C)',
    peakDischarge: '200A for 5s',
    recommendedInverterKw: '1.5 kW – 3 kW 12V Inverter',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,000+ cycles @ 80% DoD, 25°C',
    communication: 'LCD Voltage/SOC Display · RS485 option',
    parallelSupport: 'Up to 4 units parallel',
    ipRating: 'IP65 Sealed Case',
    operatingTemp: 'Charge 0–55°C · Discharge -10–60°C',
    dimensionsMm: '485 × 240 × 175 mm',
    weightKg: 23,
    warrantyYears: 5,
    warrantyTerms: '5-year warranty backed by Enerzonic Power Solutions in Faisalabad.',
    indicativePricePkr: 135000,
    priceNote: '12.8V 200Ah · 2.56 kWh',
    availability: 'In Stock — Nationwide',
    image: IMAGES.wallBattery,
    imageAlt: 'Enerzonic 12.8V 200Ah LiFePO4 lithium battery pack',
    summary: 'High-capacity 12V lithium pack delivering more than double the usable backup of a 200Ah tubular battery at a fraction of the weight.',
    bestFor: 'Full-night fans, LEDs, TV, Wi-Fi, and refrigerator on 12V solar/UPS setups.',
    certifications: ['IEC 62619', 'UN38.3', 'CE', 'RoHS'],
    compatibleInverters: ['Homage', 'Inverex 12V', 'Crown', 'Tesla 12V', 'Ziewnic 12V'],
    protections: ['Over-Voltage', 'Under-Voltage', 'Over-Current', 'Short Circuit', 'Active Cell Balancing'],
  },
  {
    id: 'ez-12-300',
    modelCode: 'EZ-12-300',
    name: 'Enerzonic 12.8V 300Ah LiFePO4',
    series: '12.8V UPS & Solar Series',
    voltageSeries: '12.8V',
    categoryLabel: '12.8V Series',
    nominalVoltage: '12.8V DC',
    voltageRange: '11.2V – 14.6V',
    capacityAh: 300,
    energyKwh: 3.84,
    usableEnergyKwh: 3.46,
    dodPercent: 90,
    powerTierLabel: '3–5 kW Bridge Pack',
    maxChargeCurrent: '120A',
    maxDischargeCurrent: '200A',
    peakDischarge: '260A for 5s',
    recommendedInverterKw: '2 kW – 3 kW 12V Inverter',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,000+ cycles @ 80% DoD, 25°C',
    communication: 'LCD Display / RS485 BMS',
    parallelSupport: 'Up to 4 units parallel',
    ipRating: 'IP54 Steel Enclosure',
    operatingTemp: 'Charge 0–55°C · Discharge -10–60°C',
    dimensionsMm: '520 × 270 × 220 mm',
    weightKg: 32,
    warrantyYears: 5,
    warrantyTerms: '5-year warranty with local cell diagnostics and BMS service in Faisalabad.',
    indicativePricePkr: 175000,
    priceNote: '12.8V 300Ah · 3.84 kWh',
    availability: 'In Stock — Faisalabad HQ',
    image: IMAGES.wallBattery,
    imageAlt: 'Enerzonic 12.8V 300Ah LiFePO4 lithium battery pack',
    summary: 'Heavy-duty 300Ah 12V storage engineered for extended rural outages without needing to replace an existing 12V inverter.',
    bestFor: 'Long 8–10 hour essential backups, farmhouses, and telecom DC equipment.',
    certifications: ['IEC 62619', 'UN38.3', 'CE'],
    compatibleInverters: ['Homage', 'Inverex 12V', 'Fronus 12V', 'Knox 12V', 'Victron 12V'],
    protections: ['Over-Voltage', 'Under-Voltage', 'Over-Current', 'Short Circuit', 'Thermal Cutoff'],
  },

  // ── 25.6V Series (100Ah, 200Ah, 300Ah, 600Ah) ──
  {
    id: 'ez-25-100',
    modelCode: 'EZ-25-100',
    name: 'Enerzonic 25.6V 100Ah LiFePO4',
    series: '25.6V Hybrid Series',
    voltageSeries: '25.6V',
    categoryLabel: '25.6V Series',
    nominalVoltage: '25.6V DC',
    voltageRange: '22.4V – 29.2V',
    capacityAh: 100,
    energyKwh: 2.56,
    usableEnergyKwh: 2.3,
    dodPercent: 90,
    powerTierLabel: '3 kW Rate Tier',
    maxChargeCurrent: '80A',
    maxDischargeCurrent: '100A (1C)',
    peakDischarge: '150A for 10s',
    recommendedInverterKw: '3 kW – 3.6 kW 24V Hybrid',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,000+ cycles @ 80% DoD, 25°C',
    communication: 'CAN / RS485 / LCD SOC',
    parallelSupport: 'Up to 8 units parallel',
    ipRating: 'IP65 Wall/Floor Enclosure',
    operatingTemp: 'Charge 0–55°C · Discharge -10–60°C',
    dimensionsMm: '420 × 490 × 150 mm',
    weightKg: 25,
    warrantyYears: 7,
    warrantyTerms: '7-year warranty with local BMS servicing and replacement support in Pakistan.',
    indicativePricePkr: 135000,
    priceNote: '25.6V 100Ah · 2.56 kWh',
    availability: 'In Stock — Nationwide',
    image: IMAGES.wallBattery,
    imageAlt: 'Enerzonic 25.6V 100Ah LiFePO4 lithium battery pack',
    summary: 'Compact 24V/25.6V lithium pack replacing two bulky 12V lead-acid batteries in series with faster solar charging and zero water maintenance.',
    bestFor: '3 kW 24V hybrid solar inverters powering homes, offices, and shops.',
    certifications: ['IEC 62619', 'UN38.3', 'CE', 'RoHS'],
    compatibleInverters: ['Inverex 24V', 'Fronus 24V', 'Crown 24V', 'Ziewnic 24V', 'Knox 24V'],
    protections: ['Over-Voltage', 'Under-Voltage', 'Over-Current', 'Short Circuit', 'Active Cell Balancing'],
  },
  {
    id: 'ez-25-200',
    modelCode: 'EZ-25-200',
    name: 'Enerzonic 25.6V 200Ah LiFePO4',
    series: '25.6V Hybrid Series',
    voltageSeries: '25.6V',
    categoryLabel: '25.6V Series',
    nominalVoltage: '25.6V DC',
    voltageRange: '22.4V – 29.2V',
    capacityAh: 200,
    energyKwh: 5.12,
    usableEnergyKwh: 4.61,
    dodPercent: 90,
    powerTierLabel: '5 kW Rate Tier',
    maxChargeCurrent: '120A',
    maxDischargeCurrent: '150A',
    peakDischarge: '200A for 10s',
    recommendedInverterKw: '3.2 kW – 5 kW 24V Hybrid',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,000+ cycles @ 80% DoD, 25°C',
    communication: 'CAN / RS485 / LCD SOC',
    parallelSupport: 'Up to 8 units parallel',
    ipRating: 'IP65 Wall/Floor Enclosure',
    operatingTemp: 'Charge 0–55°C · Discharge -10–60°C',
    dimensionsMm: '480 × 600 × 165 mm',
    weightKg: 46,
    warrantyYears: 7,
    warrantyTerms: '7-year local warranty covering cell balance and smart BMS protection.',
    indicativePricePkr: 220000,
    priceNote: '25.6V 200Ah · 5.12 kWh',
    availability: 'In Stock — Nationwide',
    image: IMAGES.wallBattery,
    imageAlt: 'Enerzonic 25.6V 200Ah 5.12 kWh LiFePO4 battery pack',
    summary: '5.12 kWh energy in a single 25.6V pack — ideal for upgrading existing 24V solar setups to run heavier household loads and inverter ACs.',
    bestFor: '5 kW class backup for 5–10 Marla homes, clinics, and retail outlets.',
    certifications: ['IEC 62619', 'UN38.3', 'CE', 'RoHS'],
    compatibleInverters: ['Inverex 24V', 'Fronus 24V', 'Growatt 24V', 'Knox 24V', 'Ziewnic 24V'],
    protections: ['Integrated DC Breaker', 'Over-Voltage', 'Under-Voltage', 'Over-Current', 'Thermal Cutoff'],
  },
  {
    id: 'ez-25-300',
    modelCode: 'EZ-25-300',
    name: 'Enerzonic 25.6V 300Ah LiFePO4',
    series: '25.6V Hybrid Series',
    voltageSeries: '25.6V',
    categoryLabel: '25.6V Series',
    nominalVoltage: '25.6V DC',
    voltageRange: '22.4V – 29.2V',
    capacityAh: 300,
    energyKwh: 7.68,
    usableEnergyKwh: 6.91,
    dodPercent: 90,
    powerTierLabel: '7 kW / 8 kW Rate Tier',
    maxChargeCurrent: '150A',
    maxDischargeCurrent: '200A',
    peakDischarge: '250A for 10s',
    recommendedInverterKw: '3.6 kW – 6 kW 24V Inverter',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,500+ cycles @ 80% DoD, 25°C',
    communication: 'CAN / RS485 / LCD SOC',
    parallelSupport: 'Up to 6 units parallel',
    ipRating: 'IP54 Heavy-Duty Cabinet',
    operatingTemp: 'Charge 0–55°C · Discharge -10–60°C',
    dimensionsMm: '520 × 680 × 195 mm',
    weightKg: 66,
    warrantyYears: 7,
    warrantyTerms: '7-year warranty backed by Enerzonic Power Solutions, Faisalabad.',
    indicativePricePkr: 295000,
    priceNote: '25.6V 300Ah · 7.68 kWh',
    availability: 'In Stock — Faisalabad HQ',
    image: IMAGES.rackBattery,
    imageAlt: 'Enerzonic 25.6V 300Ah 7.68 kWh LiFePO4 battery module',
    summary: 'High-reserve 25.6V bank offering 7.68 kWh total storage for overnight cooling, refrigerators, and uninterrupted office power.',
    bestFor: 'Extended evening load-shedding and 1× 1.5 Ton inverter AC overnight.',
    certifications: ['IEC 62619', 'UN38.3', 'CE'],
    compatibleInverters: ['Inverex 24V', 'Fronus 24V', 'Growatt 24V', 'Victron 24V', 'Knox 24V'],
    protections: ['Over-Voltage', 'Under-Voltage', 'Over-Current', 'Short Circuit', 'Active Cell Balancing'],
  },
  {
    id: 'ez-25-600',
    modelCode: 'EZ-25-600',
    name: 'Enerzonic 25.6V 600Ah LiFePO4',
    series: '25.6V Hybrid Series',
    voltageSeries: '25.6V',
    categoryLabel: '25.6V Series',
    nominalVoltage: '25.6V DC',
    voltageRange: '22.4V – 29.2V',
    capacityAh: 600,
    energyKwh: 15.36,
    usableEnergyKwh: 13.82,
    dodPercent: 90,
    powerTierLabel: '16 kW Rate Tier',
    maxChargeCurrent: '250A',
    maxDischargeCurrent: '300A',
    peakDischarge: '350A for 10s',
    recommendedInverterKw: '5 kW – 10 kW 24V Parallel',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,500+ cycles @ 80% DoD, 25°C',
    communication: 'CAN / RS485 / Dual BMS LCD',
    parallelSupport: 'Scalable floor cabinet',
    ipRating: 'IP54 Steel Enclosure',
    operatingTemp: 'Charge 0–50°C · Discharge -10–55°C',
    dimensionsMm: '600 × 860 × 260 mm',
    weightKg: 132,
    warrantyYears: 10,
    warrantyTerms: '10-year limited warranty with local BMS servicing and pre-dispatch testing.',
    indicativePricePkr: 550000,
    priceNote: '25.6V 600Ah · 15.36 kWh',
    availability: 'In Stock — Faisalabad HQ',
    image: IMAGES.commercialBattery,
    imageAlt: 'Enerzonic 25.6V 600Ah 15.36 kWh floor-standing LiFePO4 storage cabinet',
    summary: 'Massive 15.36 kWh capacity in a 25.6V architecture built for heavy residential estates, telecom shelters, and off-grid sites.',
    bestFor: 'Full-home 24V systems with AC loads, tube-well backup, and rural farms.',
    certifications: ['IEC 62619', 'UN38.3', 'CE'],
    compatibleInverters: ['Victron 24V', 'Inverex 24V', 'Fronus 24V', 'Off-Grid 24V Parallel'],
    protections: ['Heavy-Duty Busbar', 'Dual Thermal Sensors', 'Short Circuit Cutoff', 'Auto-Precharge'],
  },

  // ── 51.2V Series (100Ah, 200Ah, 300Ah, 600Ah) ──
  {
    id: 'ez-51-100',
    modelCode: 'EZ-51-100',
    name: 'Enerzonic 51.2V 100Ah LiFePO4',
    series: '51.2V Solar Hybrid Series',
    voltageSeries: '51.2V',
    categoryLabel: '51.2V Series',
    nominalVoltage: '51.2V DC',
    voltageRange: '44.8V – 57.6V',
    capacityAh: 100,
    energyKwh: 5.12,
    usableEnergyKwh: 4.61,
    dodPercent: 90,
    powerTierLabel: '5 kW Rate Tier',
    maxChargeCurrent: '100A (1C)',
    maxDischargeCurrent: '100A (1C)',
    peakDischarge: '150A for 10s',
    recommendedInverterKw: '3.6 kW – 6 kW 48V Hybrid',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,000+ cycles @ 80% DoD, 25°C',
    communication: 'CAN / RS485 / RS232',
    parallelSupport: 'Up to 15 units (76.8 kWh)',
    ipRating: 'IP65 Wall/Rack Options',
    operatingTemp: 'Charge 0–55°C · Discharge -10–60°C',
    dimensionsMm: '480 × 620 × 158 mm',
    weightKg: 48,
    warrantyYears: 10,
    warrantyTerms: '10-year manufacturer warranty covering ≥70% residual capacity at 25°C with local Faisalabad support.',
    indicativePricePkr: 230000,
    priceNote: '51.2V 100Ah · 5.12 kWh',
    availability: 'In Stock — Nationwide',
    image: IMAGES.wallBattery,
    imageAlt: 'Enerzonic 51.2V 100Ah 5.12 kWh wall-mounted LiFePO4 battery',
    summary: 'Best-selling 48V/51.2V 5.12 kWh lithium pack with native CAN/RS485 communication for modern Pakistani hybrid solar inverters.',
    bestFor: '5–10 Marla homes, essential backup plus daytime inverter AC support.',
    certifications: ['IEC 62619', 'UN38.3', 'CE', 'RoHS'],
    compatibleInverters: ['Deye', 'Solis', 'Growatt', 'Inverex Nitrox', 'Knox', 'GoodWe'],
    protections: ['Over-Voltage', 'Under-Voltage', 'Over-Current', 'Short Circuit', 'Thermal Cutoff', 'Active Balancing'],
  },
  {
    id: 'ez-51-200',
    modelCode: 'EZ-51-200',
    name: 'Enerzonic 51.2V 200Ah LiFePO4',
    series: '51.2V Solar Hybrid Series',
    voltageSeries: '51.2V',
    categoryLabel: '51.2V Series',
    nominalVoltage: '51.2V DC',
    voltageRange: '44.8V – 57.6V',
    capacityAh: 200,
    energyKwh: 10.24,
    usableEnergyKwh: 9.22,
    dodPercent: 90,
    powerTierLabel: '10.24 kW Rate Tier',
    maxChargeCurrent: '150A (0.75C)',
    maxDischargeCurrent: '150A (0.75C)',
    peakDischarge: '200A for 10s',
    recommendedInverterKw: '6 kW – 12 kW 48V Hybrid',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,500+ cycles @ 80% DoD, 25°C',
    communication: 'CAN / RS485 / LCD Status',
    parallelSupport: 'Up to 15 units (153.6 kWh)',
    ipRating: 'IP65 Weather-Sealed',
    operatingTemp: 'Charge 0–55°C · Discharge -10–60°C',
    dimensionsMm: '580 × 840 × 175 mm',
    weightKg: 89,
    warrantyYears: 10,
    warrantyTerms: '10-year warranty (or 6,500 cycles) validated for Pakistani summer temperatures.',
    indicativePricePkr: 425000,
    priceNote: '51.2V 200Ah · 10.24 kWh',
    availability: 'In Stock — Nationwide',
    image: IMAGES.rackBattery,
    imageAlt: 'Enerzonic 51.2V 200Ah 10.24 kWh LiFePO4 lithium battery bank',
    summary: 'Flagship 10.24 kWh pack engineered to run multiple inverter air conditioners, refrigerators, and home loads silently overnight.',
    bestFor: '1 Kanal homes, upper/lower portions, clinics, and commercial offices.',
    certifications: ['IEC 62619', 'UN38.3', 'CE', 'MSDS'],
    compatibleInverters: ['Deye', 'Solis', 'Growatt', 'Inverex Nitrox', 'GoodWe', 'SMA'],
    protections: ['Integrated DC Breaker', 'Over-Voltage', 'Under-Voltage', 'Over-Current', 'Short Circuit', 'Thermal Cutoff'],
  },
  {
    id: 'ez-51-300',
    modelCode: 'EZ-51-300',
    name: 'Enerzonic 51.2V 300Ah LiFePO4',
    series: '51.2V Solar Hybrid Series',
    voltageSeries: '51.2V',
    categoryLabel: '51.2V Series',
    nominalVoltage: '51.2V DC',
    voltageRange: '44.8V – 57.6V',
    capacityAh: 300,
    energyKwh: 15.36,
    usableEnergyKwh: 13.82,
    dodPercent: 90,
    powerTierLabel: '16 kW Rate Tier',
    maxChargeCurrent: '200A',
    maxDischargeCurrent: '200A',
    peakDischarge: '300A for 10s',
    recommendedInverterKw: '10 kW – 16 kW 48V Hybrid',
    chemistry: 'LiFePO4 (Grade-A Prismatic)',
    cycleLife: '6,500+ cycles @ 80% DoD, 25°C',
    communication: 'CAN / RS485 / Master-Slave BMS',
    parallelSupport: 'Up to 15 units parallel',
    ipRating: 'IP54 Rolling Floor Pack',
    operatingTemp: 'Charge 0–50°C · Discharge -10–55°C',
    dimensionsMm: '520 × 760 × 260 mm',
    weightKg: 136,
    warrantyYears: 10,
    warrantyTerms: '10-year system warranty with pre-dispatch load certification and Faisalabad service backing.',
    indicativePricePkr: 560000,
    priceNote: '51.2V 300Ah · 15.36 kWh',
    availability: 'In Stock — Faisalabad HQ',
    image: IMAGES.rackBattery,
    imageAlt: 'Enerzonic 51.2V 300Ah 15.36 kWh LiFePO4 lithium battery bank',
    summary: 'Flagship 16 kW-class single-cabinet storage delivering 15.36 kWh of reliable backup for heavy solar homes and retail showrooms.',
    bestFor: '10–16 kW hybrid systems, multiple ACs, clinics, and commercial backup.',
    certifications: ['IEC 62619', 'UN38.3', 'CE', 'IEC 61000'],
    compatibleInverters: ['Deye 12kW–16kW', 'Solis', 'Growatt', 'Inverex Nitrox 12kW', 'GoodWe', 'Victron'],
    protections: ['Copper Busbar Distribution', 'Dual Thermal Sensors', 'Over-Current Trip', 'Auto-Precharge Circuit'],
  },
  {
    id: 'ez-51-600',
    modelCode: 'EZ-51-600',
    name: 'Enerzonic 51.2V 600Ah Commercial Bank',
    series: '51.2V Solar Hybrid Series',
    voltageSeries: '51.2V',
    categoryLabel: '51.2V Series',
    nominalVoltage: '51.2V DC',
    voltageRange: '44.8V – 57.6V',
    capacityAh: 600,
    energyKwh: 30.72,
    usableEnergyKwh: 27.65,
    dodPercent: 90,
    powerTierLabel: 'Commercial 2×16 kW Bank',
    maxChargeCurrent: '300A Continuous',
    maxDischargeCurrent: '350A Continuous',
    peakDischarge: '450A for 15s',
    recommendedInverterKw: '20 kW – 30 kW 3-Phase',
    chemistry: 'LiFePO4 (EV-Grade Cells)',
    cycleLife: '7,000+ cycles @ 80% DoD, 25°C',
    communication: 'CAN / Modbus TCP / RS485',
    parallelSupport: 'Scalable up to 122.88 kWh',
    ipRating: 'IP54 Filtered Steel Cabinet',
    operatingTemp: 'Charge 0–50°C · Discharge -10–55°C',
    dimensionsMm: '650 × 1,520 × 680 mm',
    weightKg: 280,
    warrantyYears: 10,
    warrantyTerms: '10-year commercial warranty with commissioning sign-off and local spare BMS support.',
    indicativePricePkr: 1090000,
    priceNote: '51.2V 600Ah · 30.72 kWh',
    availability: 'Made to Order (7–10 Days)',
    image: IMAGES.commercialBattery,
    imageAlt: 'Enerzonic 51.2V 600Ah 30.72 kWh commercial floor-standing lithium battery cabinet',
    summary: 'Heavy commercial 30.72 kWh 51.2V cabinet designed to displace diesel generators in factories, cold rooms, schools, and plazas.',
    bestFor: 'Textile units, cold storage, diagnostic centers, and corporate buildings.',
    certifications: ['IEC 62619', 'IEC 62477', 'UN38.3', 'CE'],
    compatibleInverters: ['Deye 20–30kW', 'Solis 3-Phase', 'Growatt', 'GoodWe', 'Victron MultiPlus'],
    protections: ['High-Current DC Breaker', 'Forced-Air Smart Cooling', 'Thermal Alarm', 'Emergency E-Stop'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Lithium Batteries Dealer & Supply',
    description:
      'Direct sales of Grade-A LiFePO4 batteries in 12.8V, 25.6V, and 51.2V configurations (100Ah to 600Ah). Every pack is tested for cell balance, capacity, and inverter BMS communication before leaving Faisalabad.',
    deliverables: 'Quality-tested cells · Serial warranty card · Affordable revised PKR rates',
    featured: true,
    image: IMAGES.engineering,
    imageAlt: 'Enerzonic engineer inspecting a hybrid solar inverter and lithium battery installation',
  },
  {
    number: '02',
    title: 'Solar System Installation',
    description:
      'Complete turnkey hybrid and on-grid solar installations for homes, plazas, and factories — including mounting structures, AC/DC protection, inverter setup, and net-metering file approvals.',
    deliverables: 'Site survey · Net-metering coordination · Complete installation',
  },
  {
    number: '03',
    title: 'AC Repair & Installation',
    description:
      'Expert inverter and split air conditioner installation, gas refilling, preventive servicing, PCB diagnostics, and fault repair to maximize cooling efficiency alongside your solar power system.',
    deliverables: 'New AC mounting · Fault repair · Energy-efficiency servicing',
  },
  {
    number: '04',
    title: 'After-Sales Support & Maintenance',
    description:
      'Fast and reliable technical support for battery BMS settings, firmware updates, solar generation checks, and warranty claims directly through our Faisalabad service desk and WhatsApp helpline.',
    deliverables: 'WhatsApp support 0308-4373829 · On-site troubleshooting · Spare parts',
  },
];

export const PROJECTS: ProjectCase[] = [
  {
    id: 'faisalabad-textile-unit',
    title: 'Commercial Solar & 51.2V Backup Bank',
    location: 'Sargodha Road Industrial Belt, Faisalabad',
    province: 'Punjab',
    utility: 'FESCO',
    systemSize: '40 kW Hybrid PV',
    storageSize: '30.72 kWh (EZ-51-600)',
    primaryMetric: '0 min',
    metricLabel: 'Unplanned downtime during scheduled feeder outages',
    timeframe: 'Commissioned March 2026',
    challenge: 'Daily grid cuts and voltage fluctuations halted office operations, stitch units, and inverter AC cooling across peak afternoon shifts.',
    outcome: 'Installed a 40 kW hybrid array paired with our 51.2V 600Ah commercial lithium bank for seamless automatic switchover.',
    featured: true,
    image: IMAGES.rooftopProject,
    imageAlt: 'Aerial view of a commercial industrial rooftop solar panel array in Punjab Pakistan',
  },
  {
    id: 'dha-lahore',
    title: '1 Kanal Residence Hybrid Retrofit',
    location: 'DHA Phase 6, Lahore',
    province: 'Punjab',
    utility: 'LESCO',
    systemSize: '15 kW Net-Metered PV',
    storageSize: '15.36 kWh (EZ-51-300)',
    primaryMetric: '91%',
    metricLabel: 'Reduction in peak-hour grid consumption over summer',
    timeframe: 'Commissioned May 2026',
    challenge: 'Tubular lead-acid batteries degraded within 18 months under Punjab heat and could not run 1.5-ton inverter air conditioners overnight.',
    outcome: 'Replaced with an EZ-51-300 lithium battery delivering silent overnight AC backup and seamless LESCO net-metering export.',
  },
  {
    id: 'f10-islamabad',
    title: 'Clinic Power & Inverter AC Optimization',
    location: 'F-10 Markaz, Islamabad',
    province: 'Islamabad Capital Territory',
    utility: 'IESCO',
    systemSize: '12 kW Hybrid PV',
    storageSize: '10.24 kWh (EZ-51-200)',
    primaryMetric: 'PKR 245k',
    metricLabel: 'Average monthly electricity bill offset after commissioning',
    timeframe: 'Commissioned January 2026',
    challenge: 'Vaccine refrigerators, diagnostic terminals, and waiting-room split ACs needed reliable power across both summer heat and winter load-shedding.',
    outcome: 'Paired EZ-51-200 LiFePO4 storage with professional inverter AC servicing for lower wattage draw and uninterrupted daily clinic hours.',
  },
];

export const PAKISTAN_APPLIANCES: ApplianceItem[] = [
  { id: 'fans', name: 'Ceiling Fans (DC/Inverter)', watts: 55, defaultQty: 4, category: 'Comfort' },
  { id: 'lights', name: 'LED Lights & Lamps', watts: 15, defaultQty: 8, category: 'Lighting' },
  { id: 'fridge', name: 'Inverter Refrigerator', watts: 180, defaultQty: 1, category: 'Kitchen' },
  { id: 'wifi', name: 'Wi-Fi Router & CCTV', watts: 40, defaultQty: 1, category: 'Office' },
  { id: 'laptop', name: 'Workstations / Desktops', watts: 120, defaultQty: 1, category: 'Office' },
  { id: 'ac15', name: '1.5 Ton Inverter AC (running avg)', watts: 1100, defaultQty: 1, category: 'Cooling' },
  { id: 'pump', name: '1 HP Water Pump (intermittent)', watts: 750, defaultQty: 0, category: 'Utility' },
];

export const PAKISTAN_CITIES = [
  'Faisalabad',
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Multan',
  'Gujranwala',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Hyderabad',
  'Bahawalpur',
  'Other City',
];

export const PAKISTAN_UTILITIES = [
  'FESCO (Faisalabad)',
  'LESCO (Lahore)',
  'K-Electric (Karachi)',
  'IESCO (Islamabad / Rawalpindi)',
  'MEPCO (Multan / South Punjab)',
  'GEPCO (Gujranwala)',
  'PESCO (Peshawar)',
  'HESCO (Hyderabad)',
  'QESCO (Quetta)',
  'Off-Grid / Rural',
];

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}
