import { ArrowLeft, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import { IMAGES } from '../data/laundryData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreServices: () => void;
}

const TRUST_INDICATORS = [
  { label: 'عناية دقيقة بالأقمشة', icon: ShieldCheck },
  { label: 'جودة في التنظيف', icon: CheckCircle2 },
  { label: 'سهولة الاستلام والتوصيل', icon: Truck },
] as const;

export function HeroSection({ onBookClick, onExploreServices }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5] to-[#F4EFE6] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy & Conversion Block */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8">
            <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-4 flex flex-wrap items-center gap-2">
              <span>خدمات الغسيل والكي والتنظيف الجاف</span>
              <span aria-hidden="true" className="text-[#C2A87E]">·</span>
              <span className="text-[#0C1B2E]/65">نموذج عرض تفاعلي للأفراد والمنشآت</span>
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.25rem] font-bold text-[#0C1B2E] leading-[1.28] tracking-tight mb-6 max-w-2xl">
              عناية استثنائية بملابسك... وراحة تبدأ من باب منزلك
            </h1>

            <p className="text-base sm:text-lg text-[#0C1B2E]/75 leading-[1.75] mb-8 max-w-xl">
              استمتع بخدمات غسيل وكي وتنظيف جاف احترافية، مع عناية دقيقة بأقمشتك وخيارات استلام وتسليم توفر وقتك وجهدك.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0C1B2E] hover:bg-[#13263F] rounded-xl shadow-[0_12px_28px_-10px_rgba(12,27,46,0.45)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
              >
                <span>احجز خدمة الآن</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0C1B2E] bg-white hover:bg-[#F4EFE6] border border-[#0C1B2E]/15 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
              >
                اكتشف خدماتنا
              </button>
            </div>

            {/* Three Unboxed Trust Indicators */}
            <div className="pt-6 border-t border-[#0C1B2E]/10 flex flex-wrap items-center gap-x-6 gap-y-3">
              {TRUST_INDICATORS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#0C1B2E]/85"
                  >
                    <Icon className="w-4 h-4 text-[#0D8B8A] shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Substantial Architectural Photography Frame */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] rounded-3xl overflow-hidden shadow-[0_24px_56px_-18px_rgba(12,27,46,0.22)] border border-[#0C1B2E]/8 bg-[#E8DFD1]">
              <ResilientImage
                src={IMAGES.hero}
                alt="أقمشة فاخرة ومناشف بيضاء مطوية بدقة وملابس معلقة في بيئة عناية احترافية"
                fallbackTitle="بيئة عناية فاخرة بالملابس والمفروشات"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0C1B2E]/25 via-transparent to-transparent pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
