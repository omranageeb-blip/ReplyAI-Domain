interface NavbarProps {
  onNavigateReserve: () => void;
}

export function Navbar({ onNavigateReserve }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          dir="ltr"
          className="font-latin-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
        >
          Reply<span className="text-[#3B82F6]">AI</span>.ly
        </a>

        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#A1A8B8]"
        >
          <a
            href="#value"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white hover:underline underline-offset-8 decoration-[#3B82F6] transition-colors"
          >
            مميزات النطاق
          </a>
          <a
            href="#process"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white hover:underline underline-offset-8 decoration-[#3B82F6] transition-colors"
          >
            آلية الحجز
          </a>
          <a
            href="#payment-note"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white hover:underline underline-offset-8 decoration-[#3B82F6] transition-colors"
          >
            تفاصيل الدفع
          </a>
          <a
            href="#reserve"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white hover:underline underline-offset-8 decoration-[#3B82F6] transition-colors"
          >
            تقديم طلب
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onNavigateReserve}
            className="min-h-[40px] sm:min-h-[42px] rounded-lg bg-[#3B82F6] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] cursor-pointer"
          >
            احجز النطاق الآن
          </button>
        </div>
      </div>
    </header>
  );
}
