import { useState } from 'react';
import { Check, Copy, Mail, RotateCcw } from 'lucide-react';
import { formatLydPrice, type ReservationRecord } from '../utils/reservation';

export interface ClientReservationResult {
  reservation: ReservationRecord;
  ownerEmail: string;
  mailtoUrl: string;
  subject: string;
  summaryText: string;
}

interface ReservationConfirmationProps {
  result: ClientReservationResult;
  onReset: () => void;
}

export function ReservationConfirmation({
  result,
  onReset,
}: ReservationConfirmationProps) {
  const [copied, setCopied] = useState(false);
  const { reservation, ownerEmail, mailtoUrl, summaryText } = result;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      data-testid="reservation-confirmation"
      className="rounded-2xl border border-white/15 bg-[#12141A] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="text-xs font-medium text-[#60A5FA]">
            الرسالة جاهزة للإرسال
          </p>
          <h3 className="mt-1.5 text-2xl font-bold text-white">
            تم تجهيز طلب حجز{' '}
            <span dir="ltr" className="font-latin-display">
              {reservation.domain}
            </span>
          </h3>
          <p className="mt-2 text-sm text-[#A1A8B8]">
            رقم المرجع:{' '}
            <span dir="ltr" className="font-tabular font-semibold text-white">
              {reservation.id}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0A0A0A] px-4 py-3 text-right">
          <div className="text-xs text-[#94A3B8]">السعر المطلوب بالدينار الليبي</div>
          <div className="mt-1 tabular-nums text-xl font-bold text-[#60A5FA]">
            {formatLydPrice(reservation.desiredPriceLyd)}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/[0.07] p-4 sm:p-5">
        <p className="text-sm leading-relaxed text-[#E2E8F0]">
          اضغط على زر{' '}
          <span className="font-semibold text-white">إرسال الرسالة إلى البريد</span>{' '}
          أدناه لفتح بريدك مع الرسالة الجاهزة موجّهة إلى{' '}
          <span dir="ltr" className="font-tabular font-semibold text-white">
            {ownerEmail}
          </span>
          ، أو انسخ نص الرسالة وأرسلها مباشرة. سيتم الدفع لاحقاً عبر التحويل المصرفي بعد الاتفاق.
        </p>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#94A3B8]">
            نص الرسالة الجاهزة للإرسال
          </span>
          <span dir="ltr" className="font-tabular text-xs text-[#60A5FA]">
            {ownerEmail}
          </span>
        </div>
        <pre
          data-testid="ready-message-preview"
          className="mt-2 max-h-64 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#0A0A0A] p-4 font-sans text-sm leading-relaxed text-[#E2E8F0]"
        >
          {summaryText}
        </pre>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={mailtoUrl}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>إرسال الرسالة إلى البريد الآن</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.08] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>تم نسخ الرسالة</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>نسخ الرسالة الجاهزة</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[#A1A8B8] whitespace-nowrap shrink-0 transition-colors hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>تعديل البيانات أو طلب جديد</span>
        </button>
      </div>
    </div>
  );
}
