import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/laundryData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowLeft') {
        // In RTL, ArrowLeft advances to the next item visually
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#0C1B2E]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
              معرض الصور التوضيحية
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-3">
              نظرة على بيئة العناية بالملابس وتجهيز المنسوجات
            </h2>
            <p className="text-base sm:text-lg text-[#0C1B2E]/70 leading-relaxed">
              نماذج بصرية توضيحية تعكس جودة الطي والكي بالبخار وتجهيزات الغسيل الحديثة وحفظ الملابس.
            </p>
          </div>
        </div>

        {/* Responsive 6-Card Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group text-right relative rounded-2xl overflow-hidden bg-white border border-[#0C1B2E]/10 shadow-[0_12px_30px_-18px_rgba(12,27,46,0.16)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8DFD1] relative">
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0C1B2E]/75 via-[#0C1B2E]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute top-3.5 left-3.5 w-9 h-9 rounded-xl bg-white/90 text-[#0C1B2E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <p className="text-xs text-[#D8C5A5] mb-1">{item.category}</p>
                  <h3 className="text-base sm:text-lg font-bold leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#081322]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#0C1B2E] text-white rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs text-[#0EA5A4] mb-0.5">{activeItem.category}</p>
                <h3 id="gallery-lightbox-title" className="text-base sm:text-lg font-bold">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="إغلاق معاينة الصورة"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-[#081322]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <p className="text-xs sm:text-sm text-[#FAF8F5]/80 max-w-xl">
                {activeItem.caption}
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                  aria-label="الصورة السابقة"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="text-xs tabular-nums-ar text-[#FAF8F5]/70 px-2">
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                  aria-label="الصورة التالية"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
