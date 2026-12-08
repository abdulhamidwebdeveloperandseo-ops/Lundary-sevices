import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { SERVICES } from '../data/laundryData';

interface ContactState {
  name: string;
  email: string;
  service: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactState, string>>;

export function ContactSection() {
  const [form, setForm] = useState<ContactState>({
    name: '',
    email: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = (state: ContactState): ContactErrors => {
    const next: ContactErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!state.name.trim() || state.name.trim().length < 2) {
      next.name = 'يرجى إدخال الاسم.';
    }
    if (!state.email.trim()) {
      next.email = 'يرجى إدخال البريد الإلكتروني.';
    } else if (!emailRegex.test(state.email.trim())) {
      next.email = 'صيغة البريد الإلكتروني غير صحيحة.';
    }
    if (!state.message.trim() || state.message.trim().length < 8) {
      next.message = 'يرجى كتابة استفسار واضح لا يقل عن 8 أحرف.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSending(true);
    window.setTimeout(() => {
      setIsSending(false);
      setSent(true);
    }, 750);
  };

  const updateField = <K extends keyof ContactState>(
    field: K,
    value: ContactState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#0C1B2E]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Neutral Editorial Context */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
              تواصل واستفسارات
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-4">
              هل لديك استفسار حول باقات العناية أو عقود المنشآت؟
            </h2>
            <p className="text-base sm:text-lg text-[#0C1B2E]/75 leading-relaxed mb-8">
              أرسل استفسارك عبر النموذج التفاعلي لمعاينة طريقة استقبال أسئلة العملاء وطلبات عروض الأسعار الخاصة بالأفراد والشركات.
            </p>

            <div className="rounded-2xl bg-white border border-[#0C1B2E]/10 p-6 space-y-4">
              <h3 className="text-base font-bold text-[#0C1B2E]">
                تجربة نموذج استفسار توضيحي
              </h3>
              <p className="text-sm text-[#0C1B2E]/70 leading-relaxed">
                عند اعتماد هذا التصميم لأعمال الغسيل، يمكن ربط هذا القسم مباشرة بقنوات التواصل الرسمية الخاصة بالمغسلة دون تغيير في بنية الصفحة.
              </p>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-[#0C1B2E]/10 p-6 sm:p-8 shadow-[0_14px_36px_-22px_rgba(12,27,46,0.14)]">
              {sent ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0EA5A4]/12 text-[#0D8B8A] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0C1B2E]">
                    تم استعراض تأكيد الاستفسار التجريبي
                  </h3>
                  <p className="text-sm sm:text-base text-[#0C1B2E]/75 max-w-md mx-auto leading-relaxed">
                    شكراً لتجربة نموذج التواصل التوضيحي. في الموقع الفعلي يتم إرسال هذه الرسالة إلى فريق خدمة العملاء.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({
                        name: '',
                        email: '',
                        service: SERVICES[0].title,
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0C1B2E] hover:bg-[#13263F] rounded-xl transition-colors cursor-pointer"
                  >
                    إرسال استفسار تجريبي آخر
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-bold text-[#0C1B2E] mb-2"
                      >
                        الاسم <span className="text-[#0D8B8A]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="أدخل اسمك"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border text-sm sm:text-base text-[#0C1B2E] placeholder:text-[#0C1B2E]/40 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                          errors.name ? 'border-red-600' : 'border-[#0C1B2E]/12'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-bold text-[#0C1B2E] mb-2"
                      >
                        البريد الإلكتروني <span className="text-[#0D8B8A]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        dir="ltr"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border text-sm sm:text-base text-[#0C1B2E] text-right placeholder:text-[#0C1B2E]/40 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                          errors.email ? 'border-red-600' : 'border-[#0C1B2E]/12'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-bold text-[#0C1B2E] mb-2"
                    >
                      الخدمة محل الاهتمام
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => updateField('service', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#0C1B2E]/12 text-sm sm:text-base text-[#0C1B2E] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="استفسار عام">استفسار عام حول الباقات</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-bold text-[#0C1B2E] mb-2"
                    >
                      الرسالة <span className="text-[#0D8B8A]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="اكتب استفسارك أو تفاصيل طلبك هنا..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border text-sm sm:text-base text-[#0C1B2E] placeholder:text-[#0C1B2E]/40 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                        errors.message ? 'border-red-600' : 'border-[#0C1B2E]/12'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0D8B8A] hover:bg-[#0A6E6D] disabled:opacity-70 rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1B2E]"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>جاري الإرسال...</span>
                      </>
                    ) : (
                      <>
                        <span>إرسال الاستفسار</span>
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
