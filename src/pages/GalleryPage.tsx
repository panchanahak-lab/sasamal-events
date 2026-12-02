import React, { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { useGalleryImages } from '@/hooks/useSupabase';
import { Eye, Info, IndianRupee, SlidersHorizontal, ArrowRight, Images } from 'lucide-react';
import type { GalleryImage } from '@/types';
import { PamphletDetailModal } from '@/components/booking/PamphletDetailModal';
import {
  findPamphletByImageUrl,
  getAllCategorySummaries,
  type DecorationPamphlet,
} from '@/data/decorCatalog';
import { formatCurrency } from '@/utils/format';

const filterCategories = [
  { id: 'all', label: 'All Categories' },
  { id: 'mandap', label: 'Mandap Decoration' },
  { id: 'wedding', label: 'Wedding Celebrations' },
  { id: 'haldi', label: 'Haldi Ceremony' },
  { id: 'birthday', label: 'Birthday Parties' },
  { id: 'success', label: 'Success Parties' },
  { id: 'gender-reveal', label: 'Gender Reveal' },
  { id: 'engagement', label: 'Ring Ceremony' },
  { id: 'family', label: 'Family Functions' },
  { id: 'private', label: 'Private Functions' },
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activePamphlet, setActivePamphlet] = useState<DecorationPamphlet | null>(null);

  const categorySummaries = getAllCategorySummaries();
  const { images } = useGalleryImages(selectedCategory);

  const handleOpenPamphlet = (img: GalleryImage) => {
    const matched = findPamphletByImageUrl(img.image_url);
    if (matched) {
      setActivePamphlet(matched);
      return;
    }
    setActivePamphlet({
      id: img.id,
      categoryId: 'birthday-celebration',
      categoryTitle: img.category,
      title: img.title,
      image: img.image_url,
      basePrice: 6500,
      priceNote: 'Customisable decoration setup',
      shortSummary: img.description || img.title,
      fullDescription: img.description || img.title,
      includedItems: [img.description || `${img.title} full setup & installation`],
      addonCategoryFocus: 'all',
      recommendedAddonIds: ['addon-1', 'addon-8', 'addon-19', 'addon-22'],
    });
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-white">
      <Container>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#C5A46D] block mb-2">
            Visual Portfolio
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold text-[#292725] mb-4">
            Our Work & Inspiration Gallery
          </h1>
          <p className="text-base sm:text-lg text-[#77716B] leading-relaxed">
            Select any category to inspect all setups in that collection, then click any decoration pamphlet to view its full item description, cost, and Customise controls.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#292725] text-white shadow-md'
                    : 'bg-[#FAF8F3] text-[#77716B] hover:text-[#292725] hover:bg-[#EBE7DF]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* When All Categories is selected, list every category; after selecting a category, show all photos of that category */}
        {selectedCategory === 'all' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {categorySummaries.map((cat) => (
              <div
                key={cat.categoryId}
                onClick={() => setSelectedCategory(cat.galleryKey)}
                className="group bg-[#FAF8F3] rounded-3xl overflow-hidden cursor-pointer border border-[#C5A46D]/25 shadow-sm hover:shadow-xl hover:border-[#6B1D2F]/45 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={cat.coverImage}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-sm text-xs font-semibold">
                      <Images className="w-3.5 h-3.5 text-[#F6BD38]" />
                      {cat.count} Photos
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#6B1D2F] text-white text-xs font-bold shadow">
                      From {formatCurrency(cat.startingPrice)}
                    </span>
                  </div>
                </div>

                <div className="p-5 bg-white flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#292725] group-hover:text-[#6B1D2F] transition-colors mb-1">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77716B] line-clamp-2 leading-relaxed">
                      {cat.tagline}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100 text-xs font-semibold text-[#6B1D2F]">
                    <span>View all {cat.title} photos</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((img) => {
              const pamphlet = findPamphletByImageUrl(img.image_url);
              return (
                <div
                  key={img.id}
                  onClick={() => handleOpenPamphlet(img)}
                  className="group relative rounded-3xl overflow-hidden cursor-pointer bg-[#FAF8F3] border border-warm-gray-light/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={img.image_url}
                      alt={img.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {pamphlet && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#6B1D2F] text-white text-xs font-bold shadow flex items-center gap-0.5">
                        <IndianRupee className="w-3 h-3 text-[#F6BD38]" />
                        {pamphlet.basePrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A46D] block mb-1">
                        {pamphlet?.categoryTitle || img.category}
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#292725] group-hover:text-[#6B1D2F] transition-colors leading-snug mb-1.5">
                        {img.title}
                      </h3>
                      {img.description && (
                        <p className="text-xs text-[#77716B] line-clamp-3 leading-relaxed">
                          {img.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100 text-xs font-semibold text-[#6B1D2F]">
                      <span className="inline-flex items-center gap-1">
                        <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A46D]" />
                        Cost &amp; Customise
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        Open
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Authentic Demonstration Note */}
        <div className="mt-16 p-6 rounded-3xl bg-[#FAF8F3] border border-warm-gray-light/20 max-w-2xl mx-auto text-center">
          <div className="w-10 h-10 rounded-full bg-[#C5A46D]/15 flex items-center justify-center text-[#B08F56] mx-auto mb-3">
            <Info className="w-5 h-5" />
          </div>
          <h4 className="font-heading text-lg font-bold text-[#292725] mb-1">
            Authentic Event Photography Notice
          </h4>
          <p className="text-xs sm:text-sm text-[#77716B] leading-relaxed">
            The photographs featured here currently demonstrate our intended styling standards, decorative color combinations, and structural concepts. Sasamal Events does not falsely attribute external works. Live client project photographs will be gradually updated via our company administrator portal.
          </p>
        </div>
      </Container>

      {/* Single Pamphlet Modal (Description, Cost & Live Customise) */}
      <PamphletDetailModal
        pamphlet={activePamphlet}
        onClose={() => setActivePamphlet(null)}
      />
    </div>
  );
}
