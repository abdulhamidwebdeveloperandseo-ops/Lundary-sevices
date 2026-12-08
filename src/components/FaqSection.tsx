import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/laundryData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#0C1B2E]/6"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
            إجابات واضحة لاستفساراتك
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-3">
            الأسئلة الشائعة
          </h2>
          <p className="text-base sm:text-lg text-[#0C1B2E]/70 leading-relaxed">
            تعرف على تفاصيل خدمات الغسيل والتنظيف الجاف وخيارات الاستلام والتوصيل للأفراد والمنشآت.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `panel-${item.id}`;
            const buttonId = `button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors duration-150 ${
                  isOpen
                    ? 'bg-white border-[#0EA5A4]/40 shadow-[0_12px_28px_-18px_rgba(12,27,46,0.14)]'
                    : 'bg-white/80 border-[#0C1B2E]/10 hover:border-[#0C1B2E]/25'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4] rounded-2xl"
                  >
                    <span className="text-base sm:text-lg font-bold text-[#0C1B2E] leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0D8B8A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base text-[#0C1B2E]/75 leading-relaxed border-t border-[#0C1B2E]/6"
                  >
                    <p className="pt-4">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
