import { OWNER_EMAIL } from '../utils/reservation';

const STEPS = [
  {
    number: '01.',
    title: 'إدخال بياناتك والسعر المرغوب',
    description:
      'تُدخل بيانات التواصل الأساسية وتكتب السعر الذي ترغب في تقديمه لشراء النطاق بالدينار الليبي (د.ل) بكل حرية.',
  },
  {
    number: '02.',
    title: 'تجهيز رسالة الطلب لبريد المالك',
    description: `بعد تأكيد بياناتك، تجهز الواجهة رسالة مرتبة بسعرك المقترح لإرسالها مباشرة إلى بريد المالك (${OWNER_EMAIL}) للمراجعة والتواصل.`,
  },
  {
    number: '03.',
    title: 'الدفع لاحقاً عبر التحويل المصرفي',
    description:
      'لا يُطلب منك أي دفع إلكتروني الآن. بعد الموافقة على السعر، يتم سداد القيمة بالدينار الليبي عبر التحويل المصرفي ومن ثم نقل ملكية النطاق.',
  },
] as const;

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 border-b border-white/8 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
              آلية الحجز والدفع لاحقاً بالدينار الليبي
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A1A8B8]">
              خطوات واضحة تضمن لك حجز النطاق مبدئياً دون أي التزام مالي فوري عبر الإنترنت.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-white/10 bg-[#111318] p-6"
            >
              <div className="font-tabular text-sm font-semibold text-[#3B82F6]">
                {step.number}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A8B8]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div
          id="payment-note"
          className="scroll-mt-24 mt-8 rounded-2xl border border-[#3B82F6]/30 bg-[#3B82F6]/[0.06] p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-semibold text-white">
                توضيح حول آلية الدفع: التحويل المصرفي فقط وبعد الاتفاق
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                عملية إرسال الطلب هي حجز مبدئي وتقديم عرض شراء بالدينار الليبي. لن يتم خصم أي مبلغ الآن، وسيتم تزويدك ببيانات الحساب المصرفي لإتمام التحويل بعد التواصل المباشر والاتفاق النهائي.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
