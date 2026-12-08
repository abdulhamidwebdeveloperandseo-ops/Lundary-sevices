import { NAV_LINKS } from '../data/laundryData';
import { AbstractMark } from './AbstractMark';

interface FooterProps {
  onSelectService: (serviceId: string) => void;
}

const SERVICE_CATEGORIES = [
  { id: 'regular-wash', label: 'الغسيل العادي' },
  { id: 'dry-cleaning', label: 'التنظيف الجاف' },
  { id: 'steam-ironing', label: 'الكي بالبخار' },
  { id: 'blankets-bedding', label: 'تنظيف البطانيات والمفروشات' },
  { id: 'hotel-laundry', label: 'خدمات غسيل الفنادق' },
  { id: 'commercial-laundry', label: 'خدمات الغسيل التجارية' },
] as const;

const USEFUL_LINKS = [
  { href: '#delivery', label: 'الاستلام والتسليم' },
  { href: '#commercial', label: 'حلول المنشآت' },
  { href: '#gallery', label: 'معرض الصور' },
  { href: '#booking', label: 'طلب خدمة' },
] as const;

export function Footer({ onSelectService }: FooterProps) {
  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#081322] text-[#FAF8F5] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Abstract Identity & Description */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-3">
              <AbstractMark className="w-10 h-10" variant="light" />
              <span className="text-base font-bold text-white">
                خدمات الغسيل والعناية بالملابس
              </span>
            </div>
            <p className="text-sm text-[#FAF8F5]/70 leading-relaxed max-w-sm">
              نموذج عرض رقمي متكامل يوضح تجربة العملاء في طلب خدمات الغسيل والكي والتنظيف الجاف وحلول المنسوجات للأفراد والفنادق والمنشآت.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white mb-4">التنقل</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/70">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="hover:text-[#0EA5A4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">فئات الخدمات</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/70">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(cat.id)}
                    className="hover:text-[#0EA5A4] transition-colors text-right cursor-pointer"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">روابط مفيدة</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F5]/70">
              {USEFUL_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="hover:text-[#0EA5A4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F5]/60">
          <p>
            © {new Date().getFullYear()} جميع الحقوق محفوظة — نموذج عرض رقمي لخدمات الغسيل والعناية بالملابس
          </p>
          <p>تصميم عربي متجاوب مخصص لقطاع العناية بالمنسوجات</p>
        </div>
      </div>
    </footer>
  );
}
