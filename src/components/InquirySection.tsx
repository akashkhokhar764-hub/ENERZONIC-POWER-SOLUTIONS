import React, { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Trash2, User } from 'lucide-react';
import {
  BATTERY_PRODUCTS,
  BUSINESS_INFO,
  PAKISTAN_CITIES,
  PAKISTAN_UTILITIES,
  formatPkr,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

export interface SavedInquiry {
  refCode: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  utility: string;
  customerType: string;
  itemsSummary: string;
  indicativeTotalPkr: number;
  notes: string;
}

interface InquirySectionProps {
  quoteQuantities: Record<string, number>;
  onRemoveQuoteItem: (productId: string) => void;
  onClearQuoteItems: () => void;
  savedInquiries: SavedInquiry[];
  onSaveInquiry: (inquiry: SavedInquiry) => void;
}

export const InquirySection: React.FC<InquirySectionProps> = ({
  quoteQuantities,
  onRemoveQuoteItem,
  onClearQuoteItems,
  savedInquiries,
  onSaveInquiry,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Faisalabad');
  const [utility, setUtility] = useState('FESCO (Faisalabad)');
  const [customerType, setCustomerType] = useState('Residential Homeowner');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<SavedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedItems = Object.entries(quoteQuantities)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const product = BATTERY_PRODUCTS.find((p) => p.id === id);
      return product ? { product, qty } : null;
    })
    .filter((item): item is { product: typeof BATTERY_PRODUCTS[number]; qty: number } => Boolean(item));

  const indicativeTotalPkr = selectedItems.reduce(
    (sum, item) => sum + item.product.indicativePricePkr * item.qty,
    0
  );

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^(\+92|0092|0)?3\d{9}$/.test(cleanPhone) && cleanPhone.length < 10) {
      nextErrors.phone = 'Enter a valid Pakistan mobile number (e.g., 0308 4373829).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const itemsSummary =
      selectedItems.length > 0
        ? selectedItems.map((i) => `${i.qty}× ${i.product.modelCode} (${i.product.name})`).join(', ')
        : 'General solar, AC service, or lithium battery inquiry';

    const record: SavedInquiry = {
      refCode: `EPS-2026-${randomDigits}`,
      createdAt: new Date().toLocaleDateString('en-PK', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      utility,
      customerType,
      itemsSummary,
      indicativeTotalPkr,
      notes: notes.trim(),
    };

    onSaveInquiry(record);
    setSubmittedRef(record);
    onClearQuoteItems();
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setErrors({});
  };

  const buildSummaryText = (record: SavedInquiry): string =>
    [
      `Enerzonic Power Solutions — Inquiry ${record.refCode}`,
      `Name: ${record.fullName}`,
      `Phone: ${record.phone}`,
      record.email ? `Email: ${record.email}` : null,
      `City / Utility: ${record.city} · ${record.utility}`,
      `Customer Type: ${record.customerType}`,
      `Requested Models: ${record.itemsSummary}`,
      record.indicativeTotalPkr > 0
        ? `Indicative Hardware Value: ${formatPkr(record.indicativeTotalPkr)}`
        : null,
      record.notes ? `Notes: ${record.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopySummary = async (record: SavedInquiry) => {
    try {
      await navigator.clipboard.writeText(buildSummaryText(record));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="inquiry" className="py-16 lg:py-24 bg-[#F7F8F7]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Official Banner, Owner, WhatsApp & Address */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[13px] font-medium text-[#0F6A4A] mb-2">
                Customer inquiry and quotations
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1916] text-balance">
                Request pricing, bulk supply, or a site survey
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#43504B]">
                Share your battery models, inverter setup, or AC installation needs. Our Faisalabad office prepares clear quotations across Pakistan.
              </p>
            </div>

            {/* Official Business Banner Attachment */}
            <div className="overflow-hidden rounded-lg border border-[#DCE1DE] bg-[#0F1916]">
              <SafeImage
                src={BUSINESS_INFO.bannerImage}
                alt={BUSINESS_INFO.bannerAlt}
                fallbackTitle={BUSINESS_INFO.name}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="pt-5 border-t border-[#DCE1DE] space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-[#0F6A4A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0F1916]">{BUSINESS_INFO.owner}</p>
                  <p className="text-[#43504B] text-xs mt-0.5">
                    {BUSINESS_INFO.ownerTitle} · {BUSINESS_INFO.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#0F6A4A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0F1916]">WhatsApp & Phone Support</p>
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-mono font-semibold text-[#0F6A4A] hover:underline mt-0.5 tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-[#66736E]">
                    Inquiries, revised rates, and after-sales support
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0F6A4A] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0F1916]">Head Office & Dispatch</p>
                  <p className="text-[#43504B] mt-0.5">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Saved Inquiries History */}
            {savedInquiries.length > 0 && (
              <div className="pt-6 border-t border-[#DCE1DE]">
                <p className="text-xs font-semibold text-[#0F1916] mb-3">
                  Your Recent Inquiries (Saved in Browser)
                </p>
                <div className="space-y-3">
                  {savedInquiries.slice(0, 3).map((inq) => (
                    <div
                      key={inq.refCode}
                      className="p-3.5 bg-white border border-[#DCE1DE] rounded-md text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-[#0F6A4A]">
                          {inq.refCode}
                        </span>
                        <span className="text-[#66736E]">{inq.createdAt}</span>
                      </div>
                      <p className="text-[#0F1916] font-medium mt-1 truncate">
                        {inq.itemsSummary}
                      </p>
                      <p className="text-[#66736E] mt-0.5">
                        {inq.city} · {inq.customerType}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#DCE1DE] rounded-lg p-6 lg:p-8">
            {submittedRef ? (
              <div className="py-6 space-y-6">
                <div className="space-y-2">
                  <p className="font-mono text-xs font-semibold text-[#0F6A4A]">
                    Inquiry Recorded · {submittedRef.refCode}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#0F1916]">
                    Thank you, {submittedRef.fullName}.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#43504B]">
                    Your quotation summary has been prepared and saved on this device. Copy the summary below to send directly to Enerzonic Power Solutions in Faisalabad via WhatsApp or email, or submit another request.
                  </p>
                </div>

                <dl className="divide-y divide-[#EEF1EF] border-y border-[#DCE1DE] text-xs">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#66736E]">Phone</dt>
                    <dd className="font-mono text-[#0F1916]">{submittedRef.phone}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#66736E]">City & Utility</dt>
                    <dd className="text-[#0F1916] text-right">
                      {submittedRef.city} · {submittedRef.utility}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#66736E]">Models Requested</dt>
                    <dd className="font-mono text-[#0F1916] text-right max-w-[65%]">
                      {submittedRef.itemsSummary}
                    </dd>
                  </div>
                  {submittedRef.indicativeTotalPkr > 0 && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#66736E]">Indicative Hardware Total</dt>
                      <dd className="font-mono font-semibold text-[#0F1916] tabular-nums">
                        {formatPkr(submittedRef.indicativeTotalPkr)}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(buildSummaryText(submittedRef))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp ({BUSINESS_INFO.phoneDisplay})
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopySummary(submittedRef)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F1916] bg-[#EEF1EF] hover:bg-[#DCE1DE] rounded-md transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#0F6A4A]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Summary
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-3 py-2.5 text-sm font-medium text-[#43504B] hover:text-[#0F1916] cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Attached Battery Models */}
                {selectedItems.length > 0 && (
                  <div className="p-4 rounded-md bg-[#E8F2EE] border border-[#C7DFD5] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#0F6A4A]">
                        Attached Battery Models ({selectedItems.length})
                      </p>
                      <span className="font-mono text-xs font-semibold text-[#0F1916] tabular-nums">
                        Est. {formatPkr(indicativeTotalPkr)}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs">
                      {selectedItems.map(({ product, qty }) => (
                        <li
                          key={product.id}
                          className="flex items-center justify-between gap-2 text-[#1D352C]"
                        >
                          <span className="font-mono">
                            {qty}× {product.modelCode} — {product.name} ({product.nominalVoltage})
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveQuoteItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#43504B] hover:text-[#B91C1C] cursor-pointer p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold text-[#0F1916] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                      }}
                      placeholder="e.g., Bilal Ahmed"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F7F8F7] border rounded-md text-[#0F1916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                        errors.fullName ? 'border-[#B91C1C]' : 'border-[#C3CBC7]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold text-[#0F1916] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                      }}
                      placeholder="0300 1234567"
                      className={`w-full px-3.5 py-2.5 text-sm font-mono bg-[#F7F8F7] border rounded-md text-[#0F1916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                        errors.phone ? 'border-[#B91C1C]' : 'border-[#C3CBC7]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold text-[#0F1916] mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder="name@company.pk"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F7F8F7] border rounded-md text-[#0F1916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A] ${
                        errors.email ? 'border-[#B91C1C]' : 'border-[#C3CBC7]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-type"
                      className="block text-xs font-semibold text-[#0F1916] mb-1.5"
                    >
                      Customer Type
                    </label>
                    <select
                      id="inq-type"
                      value={customerType}
                      onChange={(e) => setCustomerType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F7] border border-[#C3CBC7] rounded-md text-[#0F1916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A]"
                    >
                      <option>Residential Homeowner</option>
                      <option>Commercial Business / Office</option>
                      <option>Industrial / Textile Facility</option>
                      <option>Solar Installer / Dealer (Bulk)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-city"
                      className="block text-xs font-semibold text-[#0F1916] mb-1.5"
                    >
                      City
                    </label>
                    <select
                      id="inq-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F7] border border-[#C3CBC7] rounded-md text-[#0F1916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A]"
                    >
                      {PAKISTAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-utility"
                      className="block text-xs font-semibold text-[#0F1916] mb-1.5"
                    >
                      Electric Supply Company (DISCO)
                    </label>
                    <select
                      id="inq-utility"
                      value={utility}
                      onChange={(e) => setUtility(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F7] border border-[#C3CBC7] rounded-md text-[#0F1916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A]"
                    >
                      {PAKISTAN_UTILITIES.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-notes"
                    className="block text-xs font-semibold text-[#0F1916] mb-1.5"
                  >
                    Inverter Brand, Backup Load, or Project Details
                  </label>
                  <textarea
                    id="inq-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention your existing inverter model (e.g., Deye 8kW, Inverex Nitrox, Solis), monthly electricity bill, or delivery timeline..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F7] border border-[#C3CBC7] rounded-md text-[#0F1916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6A4A]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-[11px] text-[#66736E]">
                    Submissions save locally for instant summary copy. No payment is collected online.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#0F6A4A] hover:bg-[#0B5239] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F6A4A]"
                  >
                    Submit Quotation Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
