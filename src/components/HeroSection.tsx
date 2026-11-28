import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { DOMAIN_NAME, OWNER_EMAIL } from '../utils/reservation';

interface HeroSectionProps {
  onStartReservation: () => void;
}

export function HeroSection({ onStartReservation }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-white/8 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#94A3B8]">
            <span dir="ltr" className="font-latin-display text-white/90">
              {DOMAIN_NAME}
            </span>
            <span aria-hidden="true">·</span>
            <span>متاح للحجز المباشر</span>
            <span aria-hidden="true">·</span>
            <span>السداد لاحقاً بالدينار الليبي</span>
          </div>

          <h1 className="max-w-2xl text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.2] tracking-tight text-white [text-wrap:balance]">
            نطاق <span dir="ltr" className="font-latin-display inline-block">Reply<span className="text-[#3B82F6]">AI</span>.ly</span> متاح الآن للحجز وتقديم عرض الشراء
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#A1A8B8] sm:text-lg">
            اسم تجاري قصير ومباشر مخصص لمشاريع الرد الآلي والذكاء الاصطناعي وخدمة العملاء في ليبيا والمنطقة.
            أدخل بياناتك واكتب السعر المرغوب بالدينار الليبي، وسيتواصل معك المالك مباشرة لإتمام التحويل المصرفي ونقل الملكية.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartReservation}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] cursor-pointer"
            >
              <span>تقديم طلب حجز النطاق</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#process"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              آلية الحجز والتحويل المصرفي
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#12141A] p-6">
            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#0A0A0A]">
              {!imgError ? (
                <img
                  src="/assets/aistudio/img_202633015501_99c0dea5.png"
                  alt="الشعار المرفق لنطاق ReplyAI.ly"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-contain p-4"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0E1117] to-[#0A0A0A] p-6 text-center">
                  <span dir="ltr" className="font-latin-display text-4xl font-extrabold tracking-tight text-white">
                    Reply<span className="text-[#3B82F6]">AI</span>
                  </span>
                  <span className="mt-2 text-xs text-[#94A3B8]">الهوية البصرية المقترحة للنطاق</span>
                </div>
              )}
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/8 pt-5 text-sm">
              <div>
                <dt className="text-xs text-[#94A3B8]">النطاق</dt>
                <dd dir="ltr" className="mt-1 text-right font-latin-display font-bold text-white">
                  {DOMAIN_NAME}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">عملة العرض والشراء</dt>
                <dd className="mt-1 font-semibold text-white">الدينار الليبي (د.ل)</dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">طريقة السداد</dt>
                <dd className="mt-1 font-semibold text-white">تحويل مصرفي لاحقاً</dd>
              </div>
              <div>
                <dt className="text-xs text-[#94A3B8]">بريد المالك المباشر</dt>
                <dd dir="ltr" className="mt-1 truncate text-right font-tabular text-xs text-[#CBD5E1]">
                  {OWNER_EMAIL}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
