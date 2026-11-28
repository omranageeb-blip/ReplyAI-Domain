const VALUE_ITEMS = [
  {
    number: '01.',
    title: 'اسم واضح ومباشر لخدمات الرد الآلي والذكاء الاصطناعي',
    description:
      'يعبّر الاسم عن الغرض التجاري من النظرة الأولى، ما يجعله مثالياً لمنصات خدمة العملاء، البوتات الذكية، وحلول الأتمتة للشركات.',
    spanClass: 'lg:col-span-7',
  },
  {
    number: '02.',
    title: 'امتداد .ly الرسمي والمميز',
    description:
      'يجمع بين الانتماء الرسمي للسوق الليبي وجاذبية الامتدادات المختصرة المفضلة لدى شركات التقنية والبرمجيات الحديثة.',
    spanClass: 'lg:col-span-5',
  },
  {
    number: '03.',
    title: 'سهولة التذكر والكتابة بالعربية والإنجليزية',
    description:
      'يتكون من كلمتين مألوفتين قصيرتين (Reply + AI)، ما يقلل أخطاء الكتابة ويرفع الثقة في الحملات الإعلانية والمراسلات الرسمية.',
    spanClass: 'lg:col-span-5',
  },
  {
    number: '04.',
    title: 'هوية جاهزة للانطلاق الفوري',
    description:
      'يسهل بناء علامة تجارية متكاملة حول النطاق وشعاره الحديث باللونين الأبيض والأزرق، لاختصار وقت الإطلاق أمام المستثمرين والعملاء.',
    spanClass: 'lg:col-span-7',
  },
] as const;

export function DomainValueSection() {
  return (
    <section id="value" className="scroll-mt-20 border-b border-white/8 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
            لماذا يُعد نطاق ReplyAI.ly استثماراً رقمياً مميزاً؟
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A8B8]">
            خصائص عملية تجعل النطاق مناسباً للشركات الناشئة، مزودي حلول الذكاء الاصطناعي، والوكالات الرقمية.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {VALUE_ITEMS.map((item) => (
            <article
              key={item.number}
              className={`rounded-2xl border border-white/10 bg-[#111318] p-6 sm:p-7 ${item.spanClass}`}
            >
              <h3 className="text-lg font-semibold leading-snug text-white">
                <span className="font-tabular ml-2 text-[#3B82F6]">{item.number}</span>
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A8B8] sm:text-base">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
