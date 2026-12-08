import { ArrowLeft, CalendarCheck, Sparkles, Truck } from 'lucide-react';
import { IMAGES, PICKUP_STEPS } from '../data/laundryData';
import { ResilientImage } from './ResilientImage';

interface PickupDeliverySectionProps {
  onBookPickup: () => void;
}

const STEP_ICONS = [CalendarCheck, Sparkles, Truck] as const;

export function PickupDeliverySection({ onBookPickup }: PickupDeliverySectionProps) {
  return (
    <section
      id="delivery"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#0C1B2E]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Photography Column */}
          <div className="lg:col-span-5 flex order-2 lg:order-1">
            <div className="w-full min-h-[320px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-[#0C1B2E]/10 shadow-[0_20px_50px_-20px_rgba(12,27,46,0.22)] bg-[#E8DFD1]">
              <ResilientImage
                src={IMAGES.pickup}
                alt="استلام وتسليم الملابس في حافظات قماشية مرتبة عند باب المنزل"
                fallbackTitle="خدمة الاستلام والتسليم حتى باب المنزل"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Content & 3-Step Visual Process */}
          <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
            <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
              خدمة الاستلام والتسليم المنظمة
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-4 max-w-2xl">
              غسيل ملابسك أصبح أسهل... نستلم ونوصل حتى باب منزلك
            </h2>
            <p className="text-base sm:text-lg text-[#0C1B2E]/75 leading-relaxed mb-8 max-w-xl">
              وفر وقتك وجهدك مع خيارات استلام وتسليم مريحة تجعل العناية بملابسك أكثر سهولة.
            </p>

            {/* 3-Step Process */}
            <div className="space-y-4 mb-9">
              {PICKUP_STEPS.map((item, idx) => {
                const Icon = STEP_ICONS[idx];
                return (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#0C1B2E]/10 shadow-[0_6px_20px_-14px_rgba(12,27,46,0.12)]"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#0C1B2E]/10 flex items-center justify-center shrink-0 text-[#0D8B8A]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="tabular-nums-ar text-sm font-bold text-[#C2A87E]">
                          {item.step}
                        </span>
                        <span aria-hidden="true" className="text-[#0C1B2E]/25">
                          —
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#0C1B2E]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base text-[#0C1B2E]/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <button
                type="button"
                onClick={onBookPickup}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0D8B8A] hover:bg-[#0A6E6D] rounded-xl shadow-[0_12px_26px_-10px_rgba(13,139,138,0.5)] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1B2E]"
              >
                <span>احجز موعد الاستلام الآن</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
