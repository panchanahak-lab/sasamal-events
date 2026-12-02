import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Plus,
  Minus,
  Sparkles,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  SlidersHorizontal,
  IndianRupee,
  ListChecks,
} from 'lucide-react';
import { useStore } from '@/stores/useStore';
import { useSubmitEnquiry } from '@/hooks/useSupabase';
import { formatCurrency, generateReferenceNumber, getWhatsAppUrl, isValidIndianPhone } from '@/utils/format';
import type { DecorationPamphlet } from '@/data/decorCatalog';

interface PamphletDetailModalProps {
  pamphlet: DecorationPamphlet | null;
  onClose: () => void;
}

const ADDON_FILTERS = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'all', label: 'All Items' },
  { id: 'balloons', label: 'Balloons & Letters' },
  { id: 'flowers', label: 'Flowers & Garlands' },
  { id: 'props', label: 'Props & Seating' },
  { id: 'lighting', label: 'Lights & Effects' },
] as const;

export function PamphletDetailModal({ pamphlet, onClose }: PamphletDetailModalProps) {
  const { addons, settings } = useStore();
  const { submitEnquiry, loading } = useSubmitEnquiry();

  const [viewStep, setViewStep] = useState<'details' | 'booking' | 'confirmed'>('details');
  const [addonFilter, setAddonFilter] = useState<string>('recommended');
  const [selectedAddonQtys, setSelectedAddonQtys] = useState<Record<string, number>>({});

  // Booking step state
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [referenceId, setReferenceId] = useState<string | null>(null);

  // Reset modal internal state whenever a new pamphlet opens
  useEffect(() => {
    if (pamphlet) {
      setViewStep('details');
      setAddonFilter('recommended');
      setSelectedAddonQtys({});
      setErrors({});
      setReferenceId(null);
    }
  }, [pamphlet?.id]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (!pamphlet) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [pamphlet]);

  if (!pamphlet) return null;

  const visibleAddons = addons.filter((addon) => {
    if (!addon.is_active) return false;
    if (addonFilter === 'recommended') {
      return (
        pamphlet.recommendedAddonIds.includes(addon.id) ||
        addon.category === pamphlet.addonCategoryFocus
      );
    }
    if (addonFilter === 'all') return true;
    return addon.category === addonFilter;
  });

  const activeAddons = addons
    .filter((a) => selectedAddonQtys[a.id] > 0)
    .map((addon) => ({
      addon,
      quantity: selectedAddonQtys[addon.id],
    }));

  const addonsTotal = activeAddons.reduce((sum, item) => sum + item.addon.price * item.quantity, 0);
  const totalEstimatedCost = pamphlet.basePrice + addonsTotal;

  const handleToggleAddon = (addonId: string) => {
    setSelectedAddonQtys((prev) => {
      const next = { ...prev };
      if (next[addonId]) {
        delete next[addonId];
      } else {
        next[addonId] = 1;
      }
      return next;
    });
  };

  const handleQtyChange = (addonId: string, delta: number, maxQty: number) => {
    setSelectedAddonQtys((prev) => {
      const curr = prev[addonId] || 0;
      const updated = curr + delta;
      if (updated <= 0) {
        const next = { ...prev };
        delete next[addonId];
        return next;
      }
      return {
        ...prev,
        [addonId]: Math.min(updated, maxQty || 20),
      };
    });
  };

  const handleWhatsAppShare = () => {
    const lines = [
      `*SASAMAL EVENTS – DECORATION PAMPHLET ENQUIRY*`,
      `------------------------------------------`,
      `*Category:* ${pamphlet.categoryTitle}`,
      `*Design Setup:* ${pamphlet.title}`,
      `*Base Setup Cost:* ${formatCurrency(pamphlet.basePrice)}`,
      ``,
      `*Included Items:*`,
      ...pamphlet.includedItems.map((item) => `• ${item}`),
    ];

    if (activeAddons.length > 0) {
      lines.push(``);
      lines.push(`*Customise Add-ons:*`);
      activeAddons.forEach((item) => {
        lines.push(
          `• ${item.addon.name} (x${item.quantity}) — ${formatCurrency(item.addon.price * item.quantity)}`
        );
      });
      lines.push(`*Add-ons Subtotal:* ${formatCurrency(addonsTotal)}`);
    }

    lines.push(`------------------------------------------`);
    lines.push(`*Total Estimated Cost:* ${formatCurrency(totalEstimatedCost)}`);
    if (customerName) lines.push(`*Name:* ${customerName}`);
    if (eventDate) lines.push(`*Date:* ${eventDate}`);
    if (eventLocation) lines.push(`*Location:* ${eventLocation}`);
    lines.push(``);
    lines.push(`Please confirm availability and share further details for this decoration setup.`);

    const url = getWhatsAppUrl(settings.whatsapp, lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!customerName.trim()) errs.name = 'Please enter your full name';
    if (!phone.trim() || !isValidIndianPhone(phone)) {
      errs.phone = 'Please enter a valid 10-digit Indian mobile number';
    }
    if (!eventDate) errs.date = 'Please select your celebration date';
    if (!eventLocation.trim()) errs.location = 'Please enter venue or Navi Mumbai area';

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const ref = generateReferenceNumber();
    const res = await submitEnquiry({
      reference_number: ref,
      customer_name: customerName.trim(),
      phone: phone.trim(),
      event_category: pamphlet.categoryTitle,
      event_date: eventDate,
      event_location: eventLocation.trim(),
      package_id: pamphlet.id,
      package_name: pamphlet.title,
      package_price: pamphlet.basePrice,
      addons_total: addonsTotal,
      estimated_total: totalEstimatedCost,
      decoration_requirements: pamphlet.fullDescription,
      additional_notes: notes.trim() || undefined,
      enquiry_type: 'package',
      status: 'new',
      enquiry_addons: activeAddons.map((item) => ({
        id: '',
        enquiry_id: '',
        addon_id: item.addon.id,
        addon_name: item.addon.name,
        quantity: item.quantity,
        unit_price: item.addon.price,
        total_price: item.addon.price * item.quantity,
      })),
    });

    if (res.success) {
      setReferenceId(ref);
      setViewStep('confirmed');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#C5A46D]/30 my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-5 sm:px-8 py-4 bg-[#FAF7F2] border-b border-[#EBE7DF] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#6B1D2F]">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
              {pamphlet.categoryTitle} Pamphlet
            </span>
            <h2 className="font-heading text-lg sm:text-2xl font-bold text-[#292725] truncate">
              {pamphlet.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white border border-gray-200 hover:border-[#6B1D2F] text-[#77716B] hover:text-[#6B1D2F] flex items-center justify-center transition-colors shrink-0"
            aria-label="Close pamphlet details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {viewStep === 'confirmed' ? (
            <div className="p-8 sm:p-12 text-center max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#292725] mb-2">
                Decoration Booking Requested!
              </h3>
              <p className="text-sm text-[#77716B] mb-6">
                Thank you, <strong>{customerName}</strong>. Your customised enquiry for{' '}
                <strong>{pamphlet.title}</strong> has been received.
              </p>

              <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#C5A46D]/25 text-left mb-6 space-y-2">
                <div className="flex justify-between text-xs text-[#77716B] pb-2 border-b border-[#EBE7DF]">
                  <span>Reference ID</span>
                  <span className="font-bold text-[#292725]">{referenceId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Base Setup Cost:</span>
                  <span className="font-semibold text-[#292725]">{formatCurrency(pamphlet.basePrice)}</span>
                </div>
                {activeAddons.map((item) => (
                  <div key={item.addon.id} className="flex justify-between text-xs text-[#77716B]">
                    <span>
                      • {item.addon.name} (x{item.quantity})
                    </span>
                    <span>{formatCurrency(item.addon.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-base font-bold text-[#6B1D2F] pt-2 border-t border-[#EBE7DF]">
                  <span>Total Estimated Cost:</span>
                  <span>{formatCurrency(totalEstimatedCost)}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1fb655] text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirm on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#6B1D2F] hover:bg-[#521321] text-white font-semibold text-sm transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Image + Whole Item Description + Cost Card (6 cols) */}
              <div className="lg:col-span-6 p-5 sm:p-7 bg-[#FAF7F2]/60 border-b lg:border-b-0 lg:border-r border-[#EBE7DF] space-y-5">
                {/* High-Res Photo */}
                <div className="relative rounded-2xl overflow-hidden bg-black/5 border border-[#C5A46D]/20 shadow-sm aspect-[4/3]">
                  <img
                    src={pamphlet.image}
                    alt={pamphlet.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-[#6B1D2F] text-white text-xs sm:text-sm font-bold shadow-lg flex items-center gap-1">
                    <IndianRupee className="w-3.5 h-3.5 text-[#F6BD38]" />
                    <span>Setup Cost: {formatCurrency(pamphlet.basePrice)}</span>
                  </div>
                </div>

                {/* Full Whole-Item Description According to Image */}
                <div className="bg-white rounded-2xl p-5 border border-[#C5A46D]/20 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-base sm:text-lg font-bold text-[#292725]">
                      Complete Decoration Description
                    </h3>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF5EB] text-[#8E692C] border border-[#C5A46D]/30">
                      Image-Matched Items
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#544244] leading-relaxed">
                    {pamphlet.fullDescription}
                  </p>
                </div>

                {/* Whole Itemized Checklist */}
                <div className="bg-white rounded-2xl p-5 border border-[#C5A46D]/20 shadow-xs">
                  <div className="flex items-center gap-2 mb-3">
                    <ListChecks className="w-4 h-4 text-[#6B1D2F]" />
                    <h4 className="font-heading text-sm sm:text-base font-bold text-[#292725]">
                      Included Items Shown in This Image ({pamphlet.includedItems.length})
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {pamphlet.includedItems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3F3A36]">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Cost Breakdown & Live Customise Panel / Booking Form (6 cols) */}
              <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between space-y-6 bg-white">
                {viewStep === 'booking' ? (
                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setViewStep('details')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B1D2F] hover:underline mb-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back to Cost &amp; Customise
                    </button>

                    <div>
                      <h3 className="font-heading text-xl font-bold text-[#292725]">
                        Book This Customised Setup
                      </h3>
                      <p className="text-xs text-[#77716B] mt-0.5">
                        Total Estimated Cost: <strong className="text-[#6B1D2F]">{formatCurrency(totalEstimatedCost)}</strong>
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#292725] mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#C5A46D] outline-none text-sm"
                      />
                      {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#292725] mb-1">
                          Mobile / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit mobile number"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#C5A46D] outline-none text-sm"
                        />
                        {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#292725] mb-1">
                          Event Date *
                        </label>
                        <input
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#C5A46D] outline-none text-sm"
                        />
                        {errors.date && <p className="text-xs text-red-600 mt-1">{errors.date}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#292725] mb-1">
                        Venue / Area in Navi Mumbai *
                      </label>
                      <input
                        type="text"
                        value={eventLocation}
                        onChange={(e) => setEventLocation(e.target.value)}
                        placeholder="e.g. Vashi Sector 17, Banquet Hall or Home Address"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#C5A46D] outline-none text-sm"
                      />
                      {errors.location && <p className="text-xs text-red-600 mt-1">{errors.location}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#292725] mb-1">
                        Customisation Notes (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Preferred color shades, name lettering, timing or special requests..."
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#C5A46D] outline-none text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#6B1D2F] hover:bg-[#521321] text-white font-semibold text-sm transition-all shadow-md"
                    >
                      <span>{loading ? 'Submitting Booking...' : `Confirm Booking (${formatCurrency(totalEstimatedCost)})`}</span>
                      <ArrowRight className="w-4 h-4 text-[#F6BD38]" />
                    </button>
                  </form>
                ) : (
                  <>
                    {/* Cost Summary Banner */}
                    <div className="space-y-5">
                      <div className="bg-[#FFF8F3] rounded-2xl p-4 sm:p-5 border border-[#C5A46D]/35">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EBE7DF]">
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#77716B] block">
                              Base Setup Cost
                            </span>
                            <span className="font-heading text-2xl sm:text-3xl font-bold text-[#6B1D2F]">
                              {formatCurrency(pamphlet.basePrice)}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#77716B] block">
                              Customised Total
                            </span>
                            <span className="font-heading text-2xl sm:text-3xl font-bold text-[#292725]">
                              {formatCurrency(totalEstimatedCost)}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-[#544244] mt-2.5">
                          {pamphlet.priceNote}
                        </p>
                      </div>

                      {/* Customise Add-ons Controls */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            <SlidersHorizontal className="w-4 h-4 text-[#6B1D2F]" />
                            <h3 className="font-heading text-base sm:text-lg font-bold text-[#292725]">
                              Customise This Decoration
                            </h3>
                          </div>
                          {activeAddons.length > 0 && (
                            <span className="text-xs font-bold text-[#6B1D2F]">
                              +{formatCurrency(addonsTotal)} ({activeAddons.length} added)
                            </span>
                          )}
                        </div>

                        {/* Filter tabs */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 mb-3 no-scrollbar">
                          {ADDON_FILTERS.map((f) => {
                            const active = addonFilter === f.id;
                            return (
                              <button
                                key={f.id}
                                type="button"
                                onClick={() => setAddonFilter(f.id)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                                  active
                                    ? 'bg-[#6B1D2F] text-white'
                                    : 'bg-[#FAF7F2] text-[#77716B] hover:text-[#292725]'
                                }`}
                              >
                                {f.label}
                              </button>
                            );
                          })}
                        </div>

                        {/* Add-on Selection Cards */}
                        <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                          {visibleAddons.map((addon) => {
                            const qty = selectedAddonQtys[addon.id] || 0;
                            const isSelected = qty > 0;
                            return (
                              <div
                                key={addon.id}
                                className={`p-3 rounded-xl border transition-all ${
                                  isSelected
                                    ? 'border-[#6B1D2F] bg-[#FFF8F3]'
                                    : 'border-gray-200 hover:border-[#C5A46D]/60 bg-white'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <label className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
                                    <input
                                      type="checkbox"
                                      checked={isSelected}
                                      onChange={() => handleToggleAddon(addon.id)}
                                      className="w-4 h-4 text-[#6B1D2F] rounded border-gray-300 focus:ring-[#6B1D2F] shrink-0"
                                    />
                                    <span className="text-xs sm:text-sm font-semibold text-[#292725] truncate">
                                      {addon.name}
                                    </span>
                                  </label>

                                  <div className="flex items-center gap-2 shrink-0">
                                    <span className="text-xs font-bold text-[#6B1D2F]">
                                      +{formatCurrency(addon.price)}
                                    </span>

                                    {isSelected && (
                                      <div className="flex items-center gap-1 bg-white px-1.5 py-0.5 rounded-lg border border-gray-200">
                                        <button
                                          type="button"
                                          onClick={() => handleQtyChange(addon.id, -1, addon.max_quantity)}
                                          className="p-0.5 text-[#77716B] hover:text-[#6B1D2F]"
                                          aria-label="Decrease quantity"
                                        >
                                          <Minus className="w-3 h-3" />
                                        </button>
                                        <span className="text-xs font-bold w-4 text-center">{qty}</span>
                                        <button
                                          type="button"
                                          onClick={() => handleQtyChange(addon.id, 1, addon.max_quantity)}
                                          className="p-0.5 text-[#77716B] hover:text-[#6B1D2F]"
                                          aria-label="Increase quantity"
                                        >
                                          <Plus className="w-3 h-3" />
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 border-t border-[#EBE7DF] space-y-2.5">
                      <button
                        type="button"
                        onClick={() => setViewStep('booking')}
                        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#6B1D2F] hover:bg-[#521321] text-white font-semibold text-sm transition-all shadow-md"
                      >
                        <span>Book &amp; Customise ({formatCurrency(totalEstimatedCost)})</span>
                        <ArrowRight className="w-4 h-4 text-[#F6BD38]" />
                      </button>

                      <button
                        type="button"
                        onClick={handleWhatsAppShare}
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-[#25D366] hover:bg-[#1fb655] text-white font-semibold text-sm transition-colors shadow-sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Share Cost &amp; Customise on WhatsApp</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
