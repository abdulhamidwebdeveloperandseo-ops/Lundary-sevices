import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BedDouble,
  Briefcase,
  Building2,
  Check,
  Columns2,
  Gem,
  Layers,
  Shirt,
  Sparkles,
  UtensilsCrossed,
  Wind,
  X,
} from 'lucide-react';
import { SERVICES, type ServiceCategory, type ServiceItem } from '../data/laundryData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'جميع الخدمات' },
  { id: 'individual', label: 'خدمات الأفراد' },
  { id: 'home', label: 'المفروشات والستائر' },
  { id: 'commercial', label: 'خدمات المنشآت' },
];

function ServiceIcon({ iconKey, className }: { iconKey: ServiceItem['iconKey']; className?: string }) {
  switch (iconKey) {
    case 'shirt':
      return <Shirt className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'wind':
      return <Wind className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'bed':
      return <BedDouble className={className} aria-hidden="true" />;
    case 'columns':
      return <Columns2 className={className} aria-hidden="true" />;
    case 'gem':
      return <Gem className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'utensils':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  useEffect(() => {
    if (!selectedService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService]);

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#0C1B2E]/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
              باقة خدمات العناية الشاملة
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-3">
              خدمات متكاملة للعناية بملابسك ومفروشاتك
            </h2>
            <p className="text-base sm:text-lg text-[#0C1B2E]/70 leading-relaxed">
              حلول تنظيف وعناية مصممة لتناسب احتياجات الأفراد والعائلات والمنشآت.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="تصنيف الخدمات"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FAF8F5] border border-[#0C1B2E]/10 rounded-2xl self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] ${
                    isActive
                      ? 'bg-[#0C1B2E] text-white shadow-sm'
                      : 'text-[#0C1B2E]/70 hover:text-[#0C1B2E] hover:bg-white/70'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 10 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between bg-[#FAF8F5] rounded-2xl border border-[#0C1B2E]/10 overflow-hidden hover:border-[#0EA5A4]/50 hover:shadow-[0_18px_40px_-18px_rgba(12,27,46,0.14)] transition-all duration-200"
            >
              <div>
                {/* Visual Slot: Professional Photo or Architectural Icon Canvas */}
                {service.image ? (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8DFD1] relative">
                    <ResilientImage
                      src={service.image}
                      alt={service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10] w-full bg-gradient-to-br from-[#F4EFE6] via-[#FAF8F5] to-[#EDE5D6] border-b border-[#0C1B2E]/8 flex items-center justify-center relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="w-32 h-32 rounded-full border border-[#C2A87E]/30 flex items-center justify-center"
                    >
                      <div className="w-20 h-20 rounded-2xl bg-white shadow-sm border border-[#0C1B2E]/8 flex items-center justify-center text-[#0C1B2E] group-hover:text-[#0D8B8A] transition-colors">
                        <ServiceIcon iconKey={service.iconKey} className="w-9 h-9" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Card Copy */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3 text-xs text-[#0C1B2E]/55 mb-2.5">
                    <span>{service.categoryLabel}</span>
                    <span className="tabular-nums-ar font-semibold text-[#C2A87E]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0C1B2E] mb-2.5 leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#0C1B2E]/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D8B8A] hover:text-[#0C1B2E] transition-colors cursor-pointer py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] rounded-lg"
                >
                  <span>معرفة المزيد</span>
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.id)}
                  className="px-3.5 py-2 text-xs font-semibold text-[#0C1B2E] bg-white hover:bg-[#0C1B2E] hover:text-white border border-[#0C1B2E]/12 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
                >
                  طلب الخدمة
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081322]/65 backdrop-blur-xs"
          onClick={() => setSelectedService(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#FAF8F5] rounded-3xl border border-[#0C1B2E]/12 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-5 bg-white border-b border-[#0C1B2E]/10">
              <div>
                <p className="text-xs font-medium text-[#0D8B8A] mb-1">
                  {selectedService.categoryLabel} · {selectedService.number}
                </p>
                <h3 id="service-modal-title" className="text-xl sm:text-2xl font-bold text-[#0C1B2E]">
                  {selectedService.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="إغلاق تفاصيل الخدمة"
                className="w-10 h-10 rounded-xl border border-[#0C1B2E]/12 bg-[#FAF8F5] hover:bg-[#F4EFE6] text-[#0C1B2E] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <p className="text-base text-[#0C1B2E]/80 leading-relaxed">
                {selectedService.details}
              </p>

              <div className="bg-white rounded-2xl p-5 border border-[#0C1B2E]/8">
                <h4 className="text-sm font-bold text-[#0C1B2E] mb-3.5">
                  مراحل العناية والتنفيذ
                </h4>
                <ul className="space-y-2.5">
                  {selectedService.careSteps.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-[#0C1B2E]/80">
                      <Check className="w-4 h-4 text-[#0D8B8A] shrink-0 mt-1" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-sm text-[#0C1B2E]/75">
                <span className="font-semibold text-[#0C1B2E]">مناسبة لـ: </span>
                <span>{selectedService.suitableFor}</span>
              </div>
            </div>

            <div className="px-6 py-4 bg-white border-t border-[#0C1B2E]/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#0C1B2E]/75 hover:text-[#0C1B2E] rounded-xl cursor-pointer"
              >
                إغلاق
              </button>

              <button
                type="button"
                onClick={() => {
                  const id = selectedService.id;
                  setSelectedService(null);
                  onSelectServiceForBooking(id);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0C1B2E] hover:bg-[#13263F] rounded-xl transition-colors cursor-pointer"
              >
                <span>احجز هذه الخدمة الآن</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
