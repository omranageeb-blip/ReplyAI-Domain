export const DOMAIN_NAME = 'ReplyAI.ly';
export const OWNER_EMAIL = 'omranageeb@replyai.ly';
export const MIN_PRICE_LYD = 500;
export const MAX_PRICE_LYD = 50_000_000;

export const SUGGESTED_PRICE_BRACKETS_LYD = [5000, 10000, 15000, 25000] as const;

export const LIBYAN_BANKS = [
  'مصرف الجمهورية',
  'مصرف التجارة والتنمية',
  'المصرف التجاري الوطني',
  'مصرف الوحدة',
  'مصرف الأمان',
  'مصرف شمال أفريقيا',
  'مصرف آخر (يُحدد لاحقاً)',
] as const;

export interface ReservationInput {
  fullName: string;
  email: string;
  phone: string;
  cityOrCompany?: string;
  desiredPriceLyd: string | number;
  preferredBank?: string;
  notes?: string;
  bankTransferAcknowledged: boolean;
}

export interface ReservationRecord {
  id: string;
  domain: string;
  fullName: string;
  email: string;
  phone: string;
  cityOrCompany: string;
  desiredPriceLyd: number;
  preferredBank: string;
  notes: string;
  paymentMethod: 'التحويل المصرفي لاحقاً بالدينار الليبي';
  createdAt: string;
}

export type ValidationErrors = Partial<
  Record<
    'fullName' | 'email' | 'phone' | 'desiredPriceLyd' | 'bankTransferAcknowledged',
    string
  >
>;

const ARABIC_INDIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const EASTERN_ARABIC_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

export function normalizeDigits(value: string): string {
  let out = '';
  for (const ch of value) {
    const arIdx = ARABIC_INDIC_DIGITS.indexOf(ch);
    if (arIdx !== -1) {
      out += String(arIdx);
      continue;
    }
    const faIdx = EASTERN_ARABIC_DIGITS.indexOf(ch);
    if (faIdx !== -1) {
      out += String(faIdx);
      continue;
    }
    out += ch;
  }
  return out;
}

export function parseLydPrice(raw: string | number): number | null {
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw) || raw <= 0) return null;
    return Math.round(raw);
  }
  const normalized = normalizeDigits(raw)
    .replace(/[\s,،_]/g, '')
    .replace(/د\.?ل|LYD/gi, '')
    .trim();

  if (!normalized || !/^\d+(\.\d+)?$/.test(normalized)) {
    return null;
  }

  const num = Number(normalized);
  if (!Number.isFinite(num) || num <= 0) {
    return null;
  }
  return Math.round(num);
}

export function formatLydPrice(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) return '0 د.ل';
  return `${Math.round(amount).toLocaleString('en-US')} د.ل`;
}

export function sanitizeText(value: unknown, maxLength = 300): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

export function validateReservationInput(input: ReservationInput): {
  valid: boolean;
  errors: ValidationErrors;
  normalizedPrice: number | null;
} {
  const errors: ValidationErrors = {};

  const fullName = sanitizeText(input.fullName, 120);
  if (fullName.length < 2) {
    errors.fullName = 'يرجى إدخال الاسم الكامل (حرفان على الأقل).';
  }

  const email = sanitizeText(input.email, 160);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    errors.email = 'يرجى إدخال بريد إلكتروني صحيح للتواصل.';
  }

  const phoneRaw = normalizeDigits(sanitizeText(input.phone, 40));
  const phoneDigits = phoneRaw.replace(/[^\d]/g, '');
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    errors.phone = 'يرجى إدخال رقم هاتف أو واتساب صحيح (مثال: 091XXXXXXX).';
  }

  const normalizedPrice = parseLydPrice(input.desiredPriceLyd);
  if (normalizedPrice === null) {
    errors.desiredPriceLyd = 'يرجى كتابة السعر المرغوب بالأرقام بالدينار الليبي.';
  } else if (normalizedPrice < MIN_PRICE_LYD) {
    errors.desiredPriceLyd = `الحد الأدنى لتقديم عرض حجز هو ${formatLydPrice(MIN_PRICE_LYD)}.`;
  } else if (normalizedPrice > MAX_PRICE_LYD) {
    errors.desiredPriceLyd = 'يرجى إدخال مبلغ منطقي بالدينار الليبي.';
  }

  if (!input.bankTransferAcknowledged) {
    errors.bankTransferAcknowledged =
      'يرجى تأكيد الموافقة على أن الدفع سيتم لاحقاً عبر التحويل المصرفي.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalizedPrice,
  };
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildReservationId(now = new Date()): string {
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `RAI-${y}${m}${d}-${rand}`;
}

export function buildOwnerEmailContent(record: ReservationRecord): {
  subject: string;
  text: string;
  html: string;
} {
  const formattedPrice = formatLydPrice(record.desiredPriceLyd);
  const subject = `طلب حجز وشراء دومين ${record.domain} بقيمة ${formattedPrice} (${record.id})`;

  const lines = [
    `مرحباً،`,
    ``,
    `هناك شخص يود حجز وشراء النطاق ${record.domain} بالسعر المطلوب بالدينار الليبي:`,
    ``,
    `رقم المرجع: ${record.id}`,
    `النطاق المطلوب: ${record.domain}`,
    `السعر المرغوب: ${formattedPrice}`,
    `آلية الدفع: ${record.paymentMethod}`,
    ``,
    `بيانات المشتري:`,
    `- الاسم الكامل: ${record.fullName}`,
    `- البريد الإلكتروني: ${record.email}`,
    `- رقم الهاتف / واتساب: ${record.phone}`,
    `- المدينة / الجهة: ${record.cityOrCompany || 'غير محدد'}`,
    `- المصرف المفضل للتحويل: ${record.preferredBank || 'يُحدد لاحقاً'}`,
    `- ملاحظات المشتري: ${record.notes || 'لا توجد ملاحظات إضافية'}`,
    ``,
    `تاريخ الطلب: ${record.createdAt}`,
  ];

  const text = lines.join('\n');

  const html = `
<!doctype html>
<html lang="ar" dir="rtl">
<body style="font-family: Tahoma, Arial, sans-serif; background:#0a0a0a; color:#f5f7fa; padding:24px; margin:0;">
  <div style="max-width:600px; margin:0 auto; background:#14161c; border:1px solid #262933; border-radius:12px; padding:24px;">
    <h2 style="margin:0 0 8px; color:#ffffff; font-size:20px;">طلب حجز وشراء نطاق ${escapeHtml(record.domain)}</h2>
    <p style="margin:0 0 20px; color:#94a3b8; font-size:14px;">هناك مشترٍ جديد يود شراء النطاق بالسعر الموضح أدناه، والدفع لاحقاً بالدينار الليبي عبر التحويل المصرفي.</p>
    <div style="background:#0e1015; border:1px solid #262933; border-radius:8px; padding:16px; margin-bottom:20px;">
      <div style="color:#94a3b8; font-size:12px;">السعر المطلوب بالدينار الليبي</div>
      <div style="color:#60a5fa; font-size:24px; font-weight:bold; margin-top:4px;">${escapeHtml(formattedPrice)}</div>
      <div style="color:#94a3b8; font-size:12px; margin-top:6px;">المرجع: ${escapeHtml(record.id)} · الدفع لاحقاً عبر التحويل المصرفي</div>
    </div>
    <table style="width:100%; border-collapse:collapse; font-size:14px;">
      <tr><td style="padding:8px 0; color:#94a3b8; width:160px;">الاسم الكامل</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(record.fullName)}</td></tr>
      <tr><td style="padding:8px 0; color:#94a3b8;">البريد الإلكتروني</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(record.email)}</td></tr>
      <tr><td style="padding:8px 0; color:#94a3b8;">رقم الهاتف / واتساب</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(record.phone)}</td></tr>
      <tr><td style="padding:8px 0; color:#94a3b8;">المدينة / الجهة</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(record.cityOrCompany || 'غير محدد')}</td></tr>
      <tr><td style="padding:8px 0; color:#94a3b8;">المصرف المفضل</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(record.preferredBank || 'يُحدد لاحقاً')}</td></tr>
      <tr><td style="padding:8px 0; color:#94a3b8;">ملاحظات</td><td style="padding:8px 0; color:#ffffff;">${escapeHtml(record.notes || 'لا توجد ملاحظات')}</td></tr>
    </table>
  </div>
</body>
</html>
  `.trim();

  return { subject, text, html };
}

export function buildOwnerMailtoUrl(
  record: ReservationRecord,
  ownerEmail: string = OWNER_EMAIL,
): string {
  const { subject, text } = buildOwnerEmailContent(record);
  const safeRecipient = encodeURIComponent(ownerEmail);
  return `mailto:${safeRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}
