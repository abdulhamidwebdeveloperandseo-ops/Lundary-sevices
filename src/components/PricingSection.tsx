import { ArrowLeft, Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/laundryData';

interface PricingSectionProps {
  onRequestQuote: (serviceId: string) => void;
}

export function PricingSection({ onRequestQuote }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#0C1B2E]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
            باقات وخيارات مرنة
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-3">
            خيارات خدمات تناسب احتياجاتك
          </h2>
          <p className="text-base sm:text-lg text-[#0C1B2E]/70 leading-relaxed">
            تختلف التكلفة حسب نوع القطعة وطبيعة القماش والكمية والخدمة المختارة، ويمكن طلب عرض سعر مخصص بما يتناسب مع احتياجك الفعلي.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                tier.recommended
                  ? 'bg-[#0C1B2E] text-white border border-[#0C1B2E] shadow-[0_24px_48px_-20px_rgba(12,27,46,0.35)]'
                  : 'bg-[#FAF8F5] text-[#0C1B2E] border border-[#0C1B2E]/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                    {tier.title}
                  </h3>
                  {tier.recommended && (
                    <span className="text-xs font-medium text-[#0EA5A4]">
                      الخيار الأكثر طلباً
                    </span>
                  )}
                </div>

                <p
                  className={`text-sm sm:text-base leading-relaxed mb-6 ${
                    tier.recommended ? 'text-[#FAF8F5]/75' : 'text-[#0C1B2E]/70'
                  }`}
                >
                  {tier.subtitle}
                </p>

                {/* Neutral Price Placeholder */}
                <div
                  className={`py-4 px-5 rounded-2xl mb-6 border ${
                    tier.recommended
                      ? 'bg-[#13263F] border-white/10'
                      : 'bg-white border-[#0C1B2E]/8'
                  }`}
                >
                  <p className="text-base sm:text-lg font-bold text-[#0EA5A4] mb-1">
                    {tier.priceLabel}
                  </p>
                  <p
                    className={`text-xs leading-relaxed ${
                      tier.recommended ? 'text-[#FAF8F5]/70' : 'text-[#0C1B2E]/65'
                    }`}
                  >
                    {tier.priceNote}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm sm:text-base">
                      <Check
                        className="w-4 h-4 text-[#0EA5A4] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span
                        className={
                          tier.recommended ? 'text-[#FAF8F5]/90' : 'text-[#0C1B2E]/80'
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onRequestQuote(tier.defaultServiceId)}
                className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] ${
                  tier.recommended
                    ? 'bg-[#0EA5A4] hover:bg-[#0D8B8A] text-white'
                    : 'bg-[#0C1B2E] hover:bg-[#13263F] text-white'
                }`}
              >
                <span>اطلب عرض سعر</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
