import { Star } from 'lucide-react';
import { DEMO_TESTIMONIALS } from '../data/laundryData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#0C1B2E]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
            آراء تجريبية توضيحية (نموذج عرض)
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-3">
            كيف تظهر تجربة العملاء ضمن الموقع
          </h2>
          <p className="text-base sm:text-lg text-[#0C1B2E]/70 leading-relaxed">
            النماذج التالية تمثل أمثلة توضيحية لطريقة عرض آراء العملاء وتقييماتهم بعد إطلاق الموقع الفعلي للمغسلة، ولا تمثل مراجعات فعلية حالية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMO_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-7 border border-[#0C1B2E]/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-medium text-[#0D8B8A]">
                    {item.label}
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-[#C2A87E]"
                    aria-label={`تقييم ${item.rating} من 5`}
                  >
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#C2A87E] text-[#C2A87E]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="text-sm sm:text-base text-[#0C1B2E]/80 leading-relaxed mb-6">
                  «{item.quote}»
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#0C1B2E]/8">
                <p className="text-sm font-bold text-[#0C1B2E] mb-0.5">
                  {item.sampleName}
                </p>
                <p className="text-xs text-[#0C1B2E]/60">{item.segment}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
