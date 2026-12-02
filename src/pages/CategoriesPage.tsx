import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Images } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { getAllCategorySummaries } from '@/data/decorCatalog';
import { formatCurrency } from '@/utils/format';

export function CategoriesPage() {
  const categories = getAllCategorySummaries();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#FAF7F2] min-h-screen">
      <Container>
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-2.5">
            <div className="w-8 h-px bg-[#C5A46D]/60" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#6B1D2F]">
              All Categories
            </span>
            <div className="w-8 h-px bg-[#C5A46D]/60" />
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#6B1D2F] tracking-tight mb-3">
            Explore All Celebration Categories
          </h1>
          <p className="text-sm sm:text-base text-[#77716B] leading-relaxed">
            Select any celebration category below to view every decoration design in that collection, complete with full item descriptions, prices, and live Customise options.
          </p>
        </div>

        {/* All 9 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.categoryId}
              to={`/category/${cat.categoryId}`}
              className="group bg-white rounded-[26px] overflow-hidden border border-[#C5A46D]/25 shadow-sm hover:shadow-xl hover:border-[#6B1D2F]/45 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-warm-gray/10">
                  <img
                    src={cat.coverImage}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-sm text-xs font-semibold">
                      <Images className="w-3.5 h-3.5 text-[#F6BD38]" />
                      {cat.count} Designs
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#6B1D2F] text-white text-xs font-bold shadow">
                      From {formatCurrency(cat.startingPrice)}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#292725] group-hover:text-[#6B1D2F] transition-colors mb-1.5">
                    {cat.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#77716B] leading-relaxed line-clamp-2">
                    {cat.tagline}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#EBE7DF] flex items-center justify-between text-xs sm:text-sm font-semibold text-[#6B1D2F]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A46D]" />
                  Open {cat.title}
                </span>
                <div className="w-8 h-8 rounded-full border border-gray-200 group-hover:border-[#6B1D2F] group-hover:bg-[#6B1D2F] group-hover:text-white flex items-center justify-center transition-all">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
