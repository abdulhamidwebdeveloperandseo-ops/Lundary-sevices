import {
  ArrowLeft,
  Briefcase,
  Building2,
  HeartPulse,
  Hotel,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { COMMERCIAL_SECTORS, IMAGES } from '../data/laundryData';
import { ResilientImage } from './ResilientImage';

interface CommercialSectionProps {
  onCommercialInquiry: () => void;
}

function SectorIcon({
  iconKey,
  className,
}: {
  iconKey: (typeof COMMERCIAL_SECTORS)[number]['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'hotel':
      return <Hotel className={className} aria-hidden="true" />;
    case 'utensils':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
  }
}

export function CommercialSection({ onCommercialInquiry }: CommercialSectionProps) {
  return (
    <section
      id="commercial"
      className="py-16 sm:py-20 lg:py-24 bg-[#0C1B2E] text-[#FAF8F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-12">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#0EA5A4] mb-3">
              قطاع الأعمال والضيافة
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug mb-4 max-w-2xl">
              حلول غسيل احترافية للمنشآت والأعمال
            </h2>
            <p className="text-base sm:text-lg text-[#FAF8F5]/80 leading-relaxed mb-8 max-w-xl">
              خدمات غسيل وعناية بالمنسوجات مصممة لتلبية احتياجات المنشآت التي تتطلب نظافة مستمرة وجودة في التنفيذ.
            </p>
            <div>
              <button
                type="button"
                onClick={onCommercialInquiry}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0C1B2E] bg-[#D8C5A5] hover:bg-[#FAF8F5] rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
              >
                <span>استفسر عن خدمات المنشآت</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full min-h-[260px] sm:min-h-[320px] rounded-3xl overflow-hidden border border-white/15 bg-[#13263F]">
              <ResilientImage
                src={IMAGES.hotel}
                alt="مناشف وبياضات أسرّة فندقية بيضاء مطوية بعناية"
                fallbackTitle="منسوجات الضيافة والفنادق"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* 6 Commercial Sector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COMMERCIAL_SECTORS.map((sector) => (
            <div
              key={sector.title}
              className="rounded-2xl p-6 bg-[#13263F] border border-white/10 hover:border-[#0EA5A4]/60 transition-colors duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-[#0EA5A4] mb-4">
                <SectorIcon iconKey={sector.iconKey} className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                {sector.title}
              </h3>
              <p className="text-sm sm:text-base text-[#FAF8F5]/75 leading-relaxed">
                {sector.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
