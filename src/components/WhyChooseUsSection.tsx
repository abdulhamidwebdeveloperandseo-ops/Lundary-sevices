import {
  Building2,
  CalendarClock,
  CheckSquare,
  Layers,
  Sparkles,
  Truck,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/laundryData';

const FEATURE_ICONS = [
  Layers,
  Sparkles,
  CalendarClock,
  Truck,
  CheckSquare,
  Building2,
] as const;

export function WhyChooseUsSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#0C1B2E]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
              من نحن ومعايير العناية
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-3">
              لماذا تختار خدمات العناية الاحترافية؟
            </h2>
            <p className="text-base sm:text-lg text-[#0C1B2E]/70 leading-relaxed">
              منهجية منظمة للعناية بالمنسوجات توازن بين نظافة الأقمشة والحفاظ على رونقها، مع مرونة تناسب الأفراد وقطاع الأعمال.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((feature, index) => {
            const Icon = FEATURE_ICONS[index];
            return (
              <div
                key={feature.number}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#0C1B2E]/10 hover:border-[#C2A87E] transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#FAF8F5] border border-[#0C1B2E]/10 flex items-center justify-center text-[#0D8B8A]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="tabular-nums-ar text-sm font-semibold text-[#C2A87E]">
                      {feature.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0C1B2E] mb-2.5 leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0C1B2E]/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
