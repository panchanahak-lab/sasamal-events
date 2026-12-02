import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Info, IndianRupee, Images } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { useGalleryImages } from '@/hooks/useSupabase';
import type { GalleryImage } from '@/types';
import { PamphletDetailModal } from '@/components/booking/PamphletDetailModal';
import {
  findPamphletByImageUrl,
  getAllCategorySummaries,
  type DecorationPamphlet,
} from '@/data/decorCatalog';
import { formatCurrency } from '@/utils/format';

const categories = [
  { id: 'all', label: 'All Categories' },
  { id: 'mandap', label: 'Mandap' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'haldi', label: 'Haldi' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'success', label: 'Success Party' },
  { id: 'gender-reveal', label: 'Gender Reveal' },
  { id: 'engagement', label: 'Ring Ceremony' },
  { id: 'family', label: 'Family Functions' },
  { id: 'private', label: 'Private Functions' },
];

export function GalleryPreview() {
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
    <section className="py-20 sm:py-28 bg-white" id="gallery">
      <Container>
        <SectionHeading
          subtitle="Portfolio Showcase"
          title="Our Work & Inspiration"
          description="A curation of decoration styles, concepts, and setups across birthdays, ceremonies, and grand weddings in Navi Mumbai."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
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

        {/* Grid Layout: Show every category on All Categories; show all photos when a single category is selected */}
        {selectedCategory === 'all' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {categorySummaries.map((cat) => (
              <div
                key={cat.categoryId}
                onClick={() => setSelectedCategory(cat.galleryKey)}
                className="group relative rounded-2xl overflow-hidden aspect-[16/10] cursor-pointer bg-[#FAF8F3] border border-[#C5A46D]/25 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <img
                  src={cat.coverImage}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-4 text-white">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F6BD38]">
                      <Images className="w-3.5 h-3.5" />
                      {cat.count} Photos
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#6B1D2F]">
                      From {formatCurrency(cat.startingPrice)}
                    </span>
                  </div>
                  <h4 className="font-heading text-base sm:text-lg font-bold leading-snug">
                    {cat.title}
                  </h4>
                  <div className="flex items-center gap-1 text-xs text-white/85 mt-1">
                    <span>Open Category Photos</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {images.map((img) => {
              const pamphlet = findPamphletByImageUrl(img.image_url);
              return (
                <div
                  key={img.id}
                  onClick={() => handleOpenPamphlet(img)}
                  className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer bg-[#FAF8F3] border border-warm-gray-light/20 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <img
                    src={img.image_url}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />

                  {pamphlet && (
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#6B1D2F]/90 text-white text-[11px] font-bold shadow flex items-center gap-0.5 z-[2]">
                      <IndianRupee className="w-2.5 h-2.5 text-[#F6BD38]" />
                      {pamphlet.basePrice.toLocaleString('en-IN')}
                    </span>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#292725]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A46D] mb-1">
                      {pamphlet?.categoryTitle || img.category}
                    </span>
                    <h4 className="font-heading text-sm sm:text-base font-semibold leading-snug">
                      {img.title}
                    </h4>
                    <div className="flex items-center gap-1 text-xs text-white/90 mt-2">
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Description, Cost &amp; Customise</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Note on demonstration imagery */}
        <div className="mt-8 p-3.5 rounded-xl bg-[#FAF8F3] border border-warm-gray-light/20 flex items-center justify-center gap-2 text-xs text-[#77716B] text-center max-w-2xl mx-auto">
          <Info className="w-4 h-4 text-[#C5A46D] shrink-0" />
          <span>
            Demonstration imagery representing our design standards and stage concepts. Real project archives are updated regularly via our admin panel.
          </span>
        </div>

        {/* Bottom CTA to full gallery */}
        <div className="mt-8 text-center">
          <Link to="/gallery">
            <Button variant="outline" size="md">
              View Complete Gallery
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </Container>

      {/* Single Pamphlet Detail & Customise Modal */}
      <PamphletDetailModal
        pamphlet={activePamphlet}
        onClose={() => setActivePamphlet(null)}
      />
    </section>
  );
}
