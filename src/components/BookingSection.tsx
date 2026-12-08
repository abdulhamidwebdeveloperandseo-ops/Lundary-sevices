import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react';
import { SERVICES, TIME_SLOTS } from '../data/laundryData';

export type ClientType = 'individual' | 'establishment';

interface BookingSectionProps {
  preselectedServiceId: string;
  preselectedClientType: ClientType;
}

interface BookingFormState {
  fullName: string;
  email: string;
  serviceId: string;
  pieceCount: string;
  clientType: ClientType;
  pickupDate: string;
  pickupTime: string;
  pickupAddress: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  preselectedServiceId,
  preselectedClientType,
}: BookingSectionProps) {
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    email: '',
    serviceId: preselectedServiceId || SERVICES[0].id,
    pieceCount: '5',
    clientType: preselectedClientType || 'individual',
    pickupDate: todayIso,
    pickupTime: TIME_SLOTS[0].value,
    pickupAddress: '',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (preselectedServiceId) {
      setForm((prev) => ({ ...prev, serviceId: preselectedServiceId }));
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    setForm((prev) => ({ ...prev, clientType: preselectedClientType }));
  }, [preselectedClientType]);

  const validate = (state: BookingFormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!state.fullName.trim() || state.fullName.trim().length < 2) {
      nextErrors.fullName = 'يرجى إدخال الاسم الكامل بشكل صحيح.';
    }

    if (!state.email.trim()) {
      nextErrors.email = 'يرجى إدخال البريد الإلكتروني.';
    } else if (!emailRegex.test(state.email.trim())) {
      nextErrors.email = 'يرجى إدخال صيغة بريد إلكتروني صحيحة.';
    }

    if (!state.serviceId) {
      nextErrors.serviceId = 'يرجى اختيار نوع الخدمة المطلوبة.';
    }

    const countNum = Number(state.pieceCount);
    if (!state.pieceCount.trim() || Number.isNaN(countNum) || countNum < 1) {
      nextErrors.pieceCount = 'يرجى إدخال عدد قطع تقريبي لا يقل عن 1.';
    }

    if (!state.pickupDate) {
      nextErrors.pickupDate = 'يرجى تحديد تاريخ الاستلام المفضل.';
    } else if (state.pickupDate < todayIso) {
      nextErrors.pickupDate = 'لا يمكن اختيار تاريخ سابق لليوم الحالي.';
    }

    if (!state.pickupTime) {
      nextErrors.pickupTime = 'يرجى اختيار وقت الاستلام المفضل.';
    }

    if (!state.pickupAddress.trim() || state.pickupAddress.trim().length < 5) {
      nextErrors.pickupAddress = 'يرجى كتابة عنوان الاستلام التوضيحي.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSummary(form);
    }, 850);
  };

  const handleResetDemo = () => {
    setSubmittedSummary(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      fullName: '',
      email: '',
      pieceCount: '5',
      pickupDate: todayIso,
      pickupAddress: '',
      notes: '',
    }));
  };

  const updateField = <K extends keyof BookingFormState>(
    field: K,
    value: BookingFormState[K]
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

  const selectedServiceName =
    SERVICES.find((s) => s.id === (submittedSummary?.serviceId ?? form.serviceId))?.title ??
    '';

  const selectedTimeLabel =
    TIME_SLOTS.find((t) => t.value === submittedSummary?.pickupTime)?.label ?? '';

  return (
    <section
      id="booking"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#0C1B2E]/6"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs sm:text-sm font-medium text-[#0D8B8A] mb-2.5">
            نموذج حجز الخدمة التفاعلي
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1B2E] leading-snug mb-3">
            احجز خدمة الغسيل والعناية بالملابس
          </h2>
          <p className="text-base sm:text-lg text-[#0C1B2E]/70 leading-relaxed">
            أدخل تفاصيل طلبك لمعاينة تجربة الحجز المتكاملة واختيار مواعيد الاستلام المناسبة.
          </p>
        </div>

        {/* Clear Demonstration Notice */}
        <div className="mb-8 rounded-2xl bg-[#FAF8F5] border border-[#C2A87E]/45 p-4 sm:p-5 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-[#0D8B8A] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#0C1B2E]/80 leading-relaxed">
            <strong className="font-bold text-[#0C1B2E]">ملاحظة توضيحية: </strong>
            هذا النموذج مصمم للعرض التجريبي فقط؛ لا يتم إرسال أو تأكيد أو معالجة أي طلبات حجز فعلية عبر هذه الصفحة، ولا يرتبط بأي نظام دفع إلكتروني.
          </p>
        </div>

        <div className="bg-[#FAF8F5] rounded-3xl border border-[#0C1B2E]/10 p-6 sm:p-10 shadow-[0_18px_46px_-24px_rgba(12,27,46,0.16)]">
          {submittedSummary ? (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-[#0EA5A4]/12 border border-[#0EA5A4]/30 text-[#0D8B8A] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <div className="max-w-lg mx-auto">
                <h3 className="text-xl sm:text-2xl font-bold text-[#0C1B2E] mb-2">
                  تم استعراض تأكيد الطلب التجريبي بنجاح
                </h3>
                <p className="text-sm sm:text-base text-[#0C1B2E]/75 leading-relaxed">
                  هذه معاينة توضيحية لرسالة التأكيد التي يشاهدها العميل بعد إرسال طلبه في الموقع الفعلي. لم يتم تسجيل حجز حقيقي.
                </p>
              </div>

              <div className="max-w-xl mx-auto bg-white rounded-2xl border border-[#0C1B2E]/10 p-5 text-right grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-[#0C1B2E]/55 block mb-0.5">الاسم الكامل</span>
                  <span className="font-semibold text-[#0C1B2E]">
                    {submittedSummary.fullName}
                  </span>
                </div>
                <div>
                  <span className="text-[#0C1B2E]/55 block mb-0.5">نوع العميل</span>
                  <span className="font-semibold text-[#0C1B2E]">
                    {submittedSummary.clientType === 'individual' ? 'فرد' : 'منشأة'}
                  </span>
                </div>
                <div>
                  <span className="text-[#0C1B2E]/55 block mb-0.5">الخدمة المختارة</span>
                  <span className="font-semibold text-[#0C1B2E]">{selectedServiceName}</span>
                </div>
                <div>
                  <span className="text-[#0C1B2E]/55 block mb-0.5">عدد القطع التقريبي</span>
                  <span className="font-semibold text-[#0C1B2E] tabular-nums-ar">
                    {submittedSummary.pieceCount} قطعة
                  </span>
                </div>
                <div>
                  <span className="text-[#0C1B2E]/55 block mb-0.5">تاريخ الاستلام المفضل</span>
                  <span className="font-semibold text-[#0C1B2E] tabular-nums-ar">
                    {submittedSummary.pickupDate}
                  </span>
                </div>
                <div>
                  <span className="text-[#0C1B2E]/55 block mb-0.5">وقت الاستلام المفضل</span>
                  <span className="font-semibold text-[#0C1B2E]">{selectedTimeLabel}</span>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#0C1B2E] hover:bg-[#13263F] rounded-xl transition-colors cursor-pointer"
                >
                  تجربة طلب خدمة جديد
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Client Type Segmented Switch */}
              <div>
                <span className="block text-sm font-bold text-[#0C1B2E] mb-2.5">
                  نوع العميل <span className="text-[#0D8B8A]">*</span>
                </span>
                <div className="inline-flex p-1 bg-white border border-[#0C1B2E]/12 rounded-xl gap-1">
                  <button
                    type="button"
                    onClick={() => updateField('clientType', 'individual')}
                    className={`px-5 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      form.clientType === 'individual'
                        ? 'bg-[#0C1B2E] text-white'
                        : 'text-[#0C1B2E]/70 hover:text-[#0C1B2E]'
                    }`}
                  >
                    فرد
                  </button>
                  <button
                    type="button"
                    onClick={() => updateField('clientType', 'establishment')}
                    className={`px-5 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      form.clientType === 'establishment'
                        ? 'bg-[#0C1B2E] text-white'
                        : 'text-[#0C1B2E]/70 hover:text-[#0C1B2E]'
                    }`}
                  >
                    منشأة
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-fullname"
                    className="block text-sm font-bold text-[#0C1B2E] mb-2"
                  >
                    الاسم الكامل <span className="text-[#0D8B8A]">*</span>
                  </label>
                  <input
                    id="booking-fullname"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="أدخل الاسم الكامل"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm sm:text-base text-[#0C1B2E] placeholder:text-[#0C1B2E]/40 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                      errors.fullName ? 'border-red-600' : 'border-[#0C1B2E]/15'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-sm font-bold text-[#0C1B2E] mb-2"
                  >
                    البريد الإلكتروني <span className="text-[#0D8B8A]">*</span>
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    dir="ltr"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm sm:text-base text-[#0C1B2E] text-right placeholder:text-[#0C1B2E]/40 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                      errors.email ? 'border-red-600' : 'border-[#0C1B2E]/15'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Service Type */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-bold text-[#0C1B2E] mb-2"
                  >
                    نوع الخدمة <span className="text-[#0D8B8A]">*</span>
                  </label>
                  <select
                    id="booking-service"
                    required
                    value={form.serviceId}
                    onChange={(e) => updateField('serviceId', e.target.value)}
                    aria-invalid={Boolean(errors.serviceId)}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm sm:text-base text-[#0C1B2E] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                      errors.serviceId ? 'border-red-600' : 'border-[#0C1B2E]/15'
                    }`}
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                  {errors.serviceId && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.serviceId}</span>
                    </p>
                  )}
                </div>

                {/* Approximate Piece Count */}
                <div>
                  <label
                    htmlFor="booking-pieces"
                    className="block text-sm font-bold text-[#0C1B2E] mb-2"
                  >
                    عدد القطع التقريبي <span className="text-[#0D8B8A]">*</span>
                  </label>
                  <input
                    id="booking-pieces"
                    type="number"
                    min={1}
                    max={5000}
                    required
                    value={form.pieceCount}
                    onChange={(e) => updateField('pieceCount', e.target.value)}
                    placeholder="مثال: 10"
                    aria-invalid={Boolean(errors.pieceCount)}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm sm:text-base text-[#0C1B2E] tabular-nums-ar focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                      errors.pieceCount ? 'border-red-600' : 'border-[#0C1B2E]/15'
                    }`}
                  />
                  {errors.pieceCount && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.pieceCount}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Pickup Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-bold text-[#0C1B2E] mb-2"
                  >
                    تاريخ الاستلام المفضل <span className="text-[#0D8B8A]">*</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    required
                    value={form.pickupDate}
                    onChange={(e) => updateField('pickupDate', e.target.value)}
                    aria-invalid={Boolean(errors.pickupDate)}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm sm:text-base text-[#0C1B2E] tabular-nums-ar focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                      errors.pickupDate ? 'border-red-600' : 'border-[#0C1B2E]/15'
                    }`}
                  />
                  {errors.pickupDate && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.pickupDate}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Pickup Time */}
                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-sm font-bold text-[#0C1B2E] mb-2"
                  >
                    وقت الاستلام المفضل <span className="text-[#0D8B8A]">*</span>
                  </label>
                  <select
                    id="booking-time"
                    required
                    value={form.pickupTime}
                    onChange={(e) => updateField('pickupTime', e.target.value)}
                    aria-invalid={Boolean(errors.pickupTime)}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm sm:text-base text-[#0C1B2E] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                      errors.pickupTime ? 'border-red-600' : 'border-[#0C1B2E]/15'
                    }`}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                  {errors.pickupTime && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.pickupTime}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Pickup Address */}
              <div>
                <label
                  htmlFor="booking-address"
                  className="block text-sm font-bold text-[#0C1B2E] mb-2"
                >
                  عنوان الاستلام <span className="text-[#0D8B8A]">*</span>
                </label>
                <input
                  id="booking-address"
                  type="text"
                  required
                  value={form.pickupAddress}
                  onChange={(e) => updateField('pickupAddress', e.target.value)}
                  placeholder="الحي، اسم الشارع، رقم المبنى أو الدور (حقل تجريبي)"
                  aria-invalid={Boolean(errors.pickupAddress)}
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-sm sm:text-base text-[#0C1B2E] placeholder:text-[#0C1B2E]/40 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4] ${
                    errors.pickupAddress ? 'border-red-600' : 'border-[#0C1B2E]/15'
                  }`}
                />
                {errors.pickupAddress && (
                  <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.pickupAddress}</span>
                  </p>
                )}
              </div>

              {/* Additional Notes */}
              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-bold text-[#0C1B2E] mb-2"
                >
                  ملاحظات إضافية
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="أي تفاصيل حول نوع الأقمشة الحساسة أو تعليمات الاستلام..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#0C1B2E]/15 text-sm sm:text-base text-[#0C1B2E] placeholder:text-[#0C1B2E]/40 focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#0C1B2E]/60">
                  الحقول المشار إليها بعلامة (<span className="text-[#0D8B8A]">*</span>) مطلوبة لتجربة النموذج.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0C1B2E] hover:bg-[#13263F] disabled:opacity-70 rounded-xl shadow-[0_12px_28px_-10px_rgba(12,27,46,0.4)] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>جاري معالجة الطلب التجريبي...</span>
                    </>
                  ) : (
                    <span>إرسال طلب الخدمة</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
