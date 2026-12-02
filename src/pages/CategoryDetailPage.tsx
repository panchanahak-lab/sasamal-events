import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, CheckCircle2, SlidersHorizontal, Eye, IndianRupee } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import {
  CATEGORY_METADATA,
  getCategoryPamphlets,
  type DecorationPamphlet,
  type ServiceCategoryId,
} from '@/data/decorCatalog';
import { PamphletDetailModal } from '@/components/booking/PamphletDetailModal';
import { formatCurrency } from '@/utils/format';
import { useStore } from '@/stores/useStore';

export function CategoryDetailPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { setQuoteModalOpen } = useStore();
  const [selectedPamphlet, setSelectedPamphlet] = useState<DecorationPamphlet | null>(null);

  const meta = categoryId ? CATEGORY_METADATA[categoryId as ServiceCategoryId] : undefined;
  const pamphlets = meta ? getCategoryPamphlets(meta.id) : [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categoryId]);

  if (!meta) {
    return (
      <div className="pt-28 pb-24 bg-[#FAF7F2] min-h-[70vh] flex items-center">
        <Container>
          <div className="max-w-lg mx-auto text-center bg-white rounded-3xl p-8 sm:p-10 border border-[#C5A46D]/25 shadow-sm">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#6B1D2F] mb-3">
              Category Not Found
            </h1>
            <p className="text-sm text-[#77716B] mb-6">
              Please choose a celebration category from our homepage or services showcase.
            </p>
            <Link to="/#services">
              <Button variant="primary" size="md">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Celebrations
              </Button>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#FAF7F2] min-h-screen">
      <Container>
        {/* Top Back Navigation (Single Category Focus — only this category's images below) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#6B1D2F] hover:text-[#521321] bg-white px-4 py-2 rounded-full border border-[#C5A46D]/30 shadow-xs transition-all hover:shadow"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Celebrations</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#6B1D2F] text-white text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F6BD38]" />
            Showing All {pamphlets.length} {meta.title} Designs
          </span>
        </div>

        {/* Opened Category Header */}
        <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#C5A46D]/25 shadow-sm mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#C5A46D] block mb-2">
              {meta.title} Category
            </span>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#6B1D2F] mb-3 tracking-tight">
              {meta.title}
            </h1>
            <p className="text-sm sm:text-base font-medium text-[#292725] mb-2">
              {meta.tagline}
            </p>
            <p className="text-xs sm:text-sm text-[#77716B] leading-relaxed">
              {meta.description}
            </p>
          </div>
        </div>

        {/* All Images Grid for THIS Single Opened Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pamphlets.map((pamphlet, idx) => (
            <article
              key={pamphlet.id}
              onClick={() => setSelectedPamphlet(pamphlet)}
              className="group bg-white rounded-[26px] overflow-hidden border border-[#C5A46D]/25 shadow-sm hover:shadow-xl hover:border-[#6B1D2F]/45 transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Image Wrapper */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={pamphlet.image}
                    alt={pamphlet.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading={idx < 3 ? 'eager' : 'lazy'}
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold">
                      Design #{idx + 1}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#6B1D2F] text-white text-xs font-bold shadow-md flex items-center gap-0.5">
                      <IndianRupee className="w-3 h-3 text-[#F6BD38]" />
                      {pamphlet.basePrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Subtle Hover Pill */}
                  <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-white/95 text-[#6B1D2F] text-xs font-bold shadow-md opacity-95 group-hover:bg-[#6B1D2F] group-hover:text-white transition-colors flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Open Pamphlet</span>
                  </div>
                </div>

                {/* Whole Description According to the Image */}
                <div className="p-5 sm:p-6 space-y-3">
                  <div>
                    <h2 className="font-heading text-lg sm:text-xl font-bold text-[#292725] group-hover:text-[#6B1D2F] transition-colors leading-snug mb-1.5">
                      {pamphlet.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#544244] leading-relaxed">
                      {pamphlet.fullDescription}
                    </p>
                  </div>

                  {/* Included Items Checklist Matching Image */}
                  <div className="pt-3 border-t border-dashed border-[#EBE7DF] space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E692C] block">
                      Key Items Included ({pamphlet.includedItems.length})
                    </span>
                    {pamphlet.includedItems.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#3F3A36]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{item}</span>
                      </div>
                    ))}
                    {pamphlet.includedItems.length > 3 && (
                      <span className="inline-block text-[11px] font-semibold text-[#6B1D2F] pt-0.5">
                        +{pamphlet.includedItems.length - 3} more items inside pamphlet
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Bottom Footer: Cost + Customise Button */}
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#EBE7DF] flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10.5px] uppercase font-bold tracking-wider text-[#77716B] block">
                    Setup Cost
                  </span>
                  <span className="font-heading text-xl font-bold text-[#6B1D2F]">
                    {formatCurrency(pamphlet.basePrice)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPamphlet(pamphlet);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#6B1D2F] hover:bg-[#521321] text-white text-xs font-semibold transition-all shadow-sm group-hover:shadow"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#F6BD38]" />
                  <span>Cost &amp; Customise</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Custom Quote Footer Banner */}
        <div className="mt-14 bg-[#292725] rounded-3xl p-7 sm:p-10 text-white text-center border border-[#C5A46D]/30 shadow-lg">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-2">
            Want a Custom Variation for {meta.title}?
          </h3>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto mb-6">
            Have specific color palettes, venue measurements, or combined rituals in mind? Talk to our Navi Mumbai design team for a personalized layout.
          </p>
          <Button variant="gold" size="md" onClick={() => setQuoteModalOpen(true)}>
            Request Custom {meta.title} Quote
          </Button>
        </div>
      </Container>

      {/* Single Pamphlet Modal (Shows Cost, Full Item Description & Live Customise) */}
      <PamphletDetailModal
        pamphlet={selectedPamphlet}
        onClose={() => setSelectedPamphlet(null)}
      />
    </div>
  );
}
