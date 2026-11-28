import { DOMAIN_NAME, OWNER_EMAIL } from '../utils/reservation';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-[#94A3B8] sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <span dir="ltr" className="font-latin-display font-bold text-white">
            Reply<span className="text-[#3B82F6]">AI</span>.ly
          </span>
          <span aria-hidden="true">·</span>
          <span>بوابة الحجز المباشر للنطاق</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
          <a
            href={`mailto:${OWNER_EMAIL}`}
            dir="ltr"
            className="font-tabular text-[#CBD5E1] hover:text-white hover:underline underline-offset-4"
          >
            {OWNER_EMAIL}
          </a>
          <span aria-hidden="true">·</span>
          <span>جميع الحقوق محفوظة 2026</span>
          <span dir="ltr" className="font-latin-display text-[#CBD5E1]">{DOMAIN_NAME}</span>
        </div>
      </div>
    </footer>
  );
}
