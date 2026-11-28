import { useState, type FormEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  DOMAIN_NAME,
  LIBYAN_BANKS,
  OWNER_EMAIL,
  SUGGESTED_PRICE_BRACKETS_LYD,
  buildOwnerEmailContent,
  buildOwnerMailtoUrl,
  buildReservationId,
  formatLydPrice,
  parseLydPrice,
  sanitizeText,
  validateReservationInput,
  type ReservationInput,
  type ReservationRecord,
  type ValidationErrors,
} from '../utils/reservation';
import {
  ReservationConfirmation,
  type ClientReservationResult,
} from './ReservationConfirmation';

const INITIAL_FORM: ReservationInput = {
  fullName: '',
  email: '',
  phone: '',
  cityOrCompany: '',
  desiredPriceLyd: '',
  preferredBank: LIBYAN_BANKS[0],
  notes: '',
  bankTransferAcknowledged: false,
};

export function ReservationFormSection() {
  const [form, setForm] = useState<ReservationInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submissionResult, setSubmissionResult] =
    useState<ClientReservationResult | null>(null);

  const parsedPreviewPrice = parseLydPrice(form.desiredPriceLyd);

  function updateField<K extends keyof ReservationInput>(
    field: K,
    value: ReservationInput[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof ValidationErrors];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateReservationInput(form);
    if (!validation.valid || validation.normalizedPrice === null) {
      setErrors(validation.errors);
      return;
    }

    const record: ReservationRecord = {
      id: buildReservationId(),
      domain: DOMAIN_NAME,
      fullName: sanitizeText(form.fullName, 120),
      email: sanitizeText(form.email, 160),
      phone: sanitizeText(form.phone, 40),
      cityOrCompany: sanitizeText(form.cityOrCompany, 120),
      desiredPriceLyd: validation.normalizedPrice,
      preferredBank: sanitizeText(form.preferredBank, 80) || 'يُحدد لاحقاً',
      notes: sanitizeText(form.notes, 600),
      paymentMethod: 'التحويل المصرفي لاحقاً بالدينار الليبي',
      createdAt: new Date().toISOString(),
    };

    const { subject, text } = buildOwnerEmailContent(record);
    const mailtoUrl = buildOwnerMailtoUrl(record, OWNER_EMAIL);

    setSubmissionResult({
      reservation: record,
      ownerEmail: OWNER_EMAIL,
      mailtoUrl,
      subject,
      summaryText: text,
    });
  }

  function handleReset() {
    setErrors({});
    setSubmissionResult(null);
  }

  return (
    <section id="reserve" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
            طلب حجز النطاق <span dir="ltr" className="font-latin-display">{DOMAIN_NAME}</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A8B8]">
            أدخل بياناتك الشخصية والسعر الذي تقترحه لشراء النطاق بالدينار الليبي. بمجرد تأكيد الطلب ستظهر لك رسالة جاهزة ومكتملة البيانات لإرسالها مباشرة إلى البريد الإلكتروني للمالك.
          </p>

          <div className="mt-8 space-y-5 border-t border-white/10 pt-6 text-sm">
            <div>
              <div className="text-xs text-[#94A3B8]">وجهة إرسال الرسالة</div>
              <div dir="ltr" className="mt-1 text-right font-tabular font-medium text-white">
                {OWNER_EMAIL}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#94A3B8]">عملة التسعير</div>
              <div className="mt-1 font-medium text-white">
                الدينار الليبي (د.ل) — يمكنك كتابة السعر المرغوب بحرية
              </div>
            </div>
            <div>
              <div className="text-xs text-[#94A3B8]">توقيت وآلية الدفع</div>
              <div className="mt-1 font-medium text-white">
                الدفع لاحقاً عبر التحويل المصرفي فقط بعد الموافقة على السعر
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submissionResult ? (
            <ReservationConfirmation result={submissionResult} onReset={handleReset} />
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#12141A] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-white"
                  >
                    الاسم الكامل <span className="text-[#60A5FA]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="مثال: محمد سالم الفيتوري"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                  />
                  {errors.fullName ? (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-white"
                  >
                    البريد الإلكتروني <span className="text-[#60A5FA]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    dir="ltr"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@company.ly"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-3 text-right text-sm text-white placeholder-[#64748B] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                  />
                  {errors.email ? (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-white"
                  >
                    رقم الهاتف / واتساب <span className="text-[#60A5FA]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="091XXXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-3 text-right font-tabular text-sm text-white placeholder-[#64748B] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                  />
                  {errors.phone ? (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <label
                      htmlFor="desiredPriceLyd"
                      className="block text-sm font-medium text-white"
                    >
                      السعر المرغوب بالدينار الليبي (د.ل){' '}
                      <span className="text-[#60A5FA]">*</span>
                    </label>
                    {parsedPreviewPrice !== null ? (
                      <span className="tabular-nums text-xs font-semibold text-[#60A5FA]">
                        القيمة المدخلة: {formatLydPrice(parsedPreviewPrice)}
                      </span>
                    ) : null}
                  </div>
                  <div className="relative mt-2">
                    <input
                      id="desiredPriceLyd"
                      name="desiredPriceLyd"
                      type="text"
                      inputMode="numeric"
                      required
                      value={form.desiredPriceLyd}
                      onChange={(e) => updateField('desiredPriceLyd', e.target.value)}
                      placeholder="اكتب السعر المطلوب بالدينار الليبي، مثال: 15000"
                      aria-invalid={Boolean(errors.desiredPriceLyd)}
                      className="w-full rounded-lg border border-white/15 bg-[#0A0A0A] py-3 pr-4 pl-16 tabular-nums text-sm text-white placeholder-[#64748B] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                    />
                    <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-xs font-semibold text-[#94A3B8]">
                      د.ل
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#94A3B8]">اختيار سريع:</span>
                    {SUGGESTED_PRICE_BRACKETS_LYD.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => updateField('desiredPriceLyd', String(amount))}
                        className={`rounded-md border px-2.5 py-1 font-tabular text-xs transition-colors cursor-pointer ${
                          parsedPreviewPrice === amount
                            ? 'border-[#3B82F6] bg-[#3B82F6]/20 text-white'
                            : 'border-white/10 bg-[#0A0A0A] text-[#A1A8B8] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {formatLydPrice(amount)}
                      </button>
                    ))}
                  </div>

                  {errors.desiredPriceLyd ? (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.desiredPriceLyd}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="preferredBank"
                    className="block text-sm font-medium text-white"
                  >
                    المصرف المفضل للتحويل لاحقاً
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="preferredBank"
                      name="preferredBank"
                      value={form.preferredBank}
                      onChange={(e) => updateField('preferredBank', e.target.value)}
                      className="w-full appearance-none rounded-lg border border-white/15 bg-[#0A0A0A] py-3 pr-4 pl-10 text-sm text-white focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 cursor-pointer"
                    >
                      {LIBYAN_BANKS.map((bank) => (
                        <option key={bank} value={bank}>
                          {bank}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cityOrCompany"
                    className="block text-sm font-medium text-white"
                  >
                    المدينة أو اسم الشركة (اختياري)
                  </label>
                  <input
                    id="cityOrCompany"
                    name="cityOrCompany"
                    type="text"
                    value={form.cityOrCompany}
                    onChange={(e) => updateField('cityOrCompany', e.target.value)}
                    placeholder="مثال: طرابلس — شركة تقنية"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="notes"
                    className="block text-sm font-medium text-white"
                  >
                    ملاحظات إضافية (اختياري)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="أضف أي تفاصيل حول موعد التواصل المفضل أو طبيعة المشروع..."
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                  />
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-[#0A0A0A] p-4">
                <p className="text-xs leading-relaxed text-[#CBD5E1]">
                  توضيح الدفع: لا يُطلب أي دفع مسبق عبر الموقع؛ سيتم الدفع لاحقاً بالدينار الليبي عبر{' '}
                  <span className="font-semibold text-white">التحويل المصرفي</span>{' '}
                  بعد مراجعة السعر المقترح والتواصل معك لإتمام نقل النطاق.
                </p>

                <label
                  htmlFor="bankTransferAcknowledged"
                  className="mt-3 flex cursor-pointer items-start gap-3 text-sm text-white"
                >
                  <input
                    id="bankTransferAcknowledged"
                    name="bankTransferAcknowledged"
                    type="checkbox"
                    checked={form.bankTransferAcknowledged}
                    onChange={(e) =>
                      updateField('bankTransferAcknowledged', e.target.checked)
                    }
                    className="mt-0.5 h-5 w-5 shrink-0 rounded border-white/25 bg-[#12141A] text-[#3B82F6] focus:ring-[#3B82F6]"
                  />
                  <span className="leading-relaxed text-[#E2E8F0]">
                    أؤكد رغبتي في حجز النطاق وأقرّ بأن عملية الدفع ستتم لاحقاً عبر التحويل المصرفي بالدينار الليبي.
                  </span>
                </label>

                {errors.bankTransferAcknowledged ? (
                  <p role="alert" className="mt-2 text-xs text-rose-400">
                    {errors.bankTransferAcknowledged}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="min-h-[48px] w-full rounded-lg bg-[#3B82F6] px-6 py-3 text-base font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:w-auto cursor-pointer"
                >
                  تأكيد طلب الحجز وتجهيز الرسالة
                </button>

                <span className="text-xs text-[#94A3B8]">
                  موجهة إلى{' '}
                  <span dir="ltr" className="font-tabular text-[#CBD5E1]">
                    {OWNER_EMAIL}
                  </span>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
