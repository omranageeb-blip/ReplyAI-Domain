import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildOwnerEmailContent,
  buildOwnerMailtoUrl,
  formatLydPrice,
  parseLydPrice,
  validateReservationInput,
  type ReservationRecord,
} from './reservation';

test('parseLydPrice handles Western digits, Arabic-Indic digits, and formatting characters', () => {
  assert.equal(parseLydPrice('15000'), 15000);
  assert.equal(parseLydPrice('15,500 د.ل'), 15500);
  assert.equal(parseLydPrice('١٢٠٠٠'), 12000);
  assert.equal(parseLydPrice('  25_000 LYD '), 25000);
  assert.equal(parseLydPrice('0'), null);
  assert.equal(parseLydPrice('-500'), null);
  assert.equal(parseLydPrice('abc'), null);
});

test('formatLydPrice formats integer LYD values cleanly', () => {
  assert.equal(formatLydPrice(15000), '15,000 د.ل');
  assert.equal(formatLydPrice(500), '500 د.ل');
});

test('validateReservationInput rejects missing or invalid fields', () => {
  const result = validateReservationInput({
    fullName: '',
    email: 'not-an-email',
    phone: '123',
    desiredPriceLyd: '100',
    bankTransferAcknowledged: false,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.desiredPriceLyd);
  assert.ok(result.errors.bankTransferAcknowledged);
});

test('validateReservationInput accepts valid buyer reservation in LYD', () => {
  const result = validateReservationInput({
    fullName: 'أحمد محمد الصالح',
    email: 'ahmed@example.ly',
    phone: '091-234-5678',
    cityOrCompany: 'طرابلس',
    desiredPriceLyd: '١٨٠٠٠',
    preferredBank: 'مصرف الجمهورية',
    notes: 'جاهز للتحويل فور الموافقة',
    bankTransferAcknowledged: true,
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.normalizedPrice, 18000);
});

test('buildOwnerEmailContent escapes HTML and includes LYD offer and bank transfer details', () => {
  const record: ReservationRecord = {
    id: 'RAI-20261128-4421',
    domain: 'ReplyAI.ly',
    fullName: 'خالد <script>alert(1)</script>',
    email: 'khaled@example.ly',
    phone: '0921112233',
    cityOrCompany: 'بنغازي',
    desiredPriceLyd: 15000,
    preferredBank: 'مصرف التجارة والتنمية',
    notes: 'تواصل عبر الواتساب',
    paymentMethod: 'التحويل المصرفي لاحقاً بالدينار الليبي',
    createdAt: '2026-11-28T20:00:00.000Z',
  };

  const email = buildOwnerEmailContent(record);
  assert.match(email.subject, /ReplyAI\.ly/);
  assert.match(email.subject, /15,000 د\.ل/);
  assert.match(email.text, /التحويل المصرفي/);
  assert.equal(email.html.includes('<script>'), false);
  assert.equal(email.html.includes('&lt;script&gt;'), true);

  const mailto = buildOwnerMailtoUrl(record);
  assert.ok(mailto.startsWith('mailto:omranageeb%40replyai.ly?subject='));
});
