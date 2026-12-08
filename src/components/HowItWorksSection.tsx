import { HOW_IT_WORKS_STEPS } from '../data/laundryData';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#0C1B2E]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
            آلية العمل خطوة بخطوة
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-3">
            رحلة عناية واضحة تبدأ باختيارك وتنتهي بجاهزية ملابسك
          </h2>
          <p className="text-base sm:text-lg text-[#0C1B2E]/70 leading-relaxed">
            أربع خطوات منظمة تمنحك تجربة مريحة من لحظة الطلب وحتى استلام قطعك نظيفة ومرتبة.
          </p>
        </div>

        {/* 4-Step Connected Process Grid */}
        <div className="relative">
          {/* Connecting Hairline Line on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 right-12 left-12 h-px bg-gradient-to-l from-[#C2A87E]/60 via-[#0EA5A4]/45 to-[#C2A87E]/60"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative bg-[#FAF8F5] rounded-2xl p-6 sm:p-7 border border-[#0C1B2E]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#0C1B2E] text-white flex items-center justify-center text-base font-bold tabular-nums-ar mb-6 shadow-sm relative z-10">
                    {step.number}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0C1B2E] mb-3 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0C1B2E]/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
