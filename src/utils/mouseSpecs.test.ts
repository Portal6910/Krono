import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePollingMetrics,
  evaluateGripFit,
  calculateCartTotals,
  validateOrderForm,
  formatTry,
} from './mouseSpecs';

test('calculatePollingMetrics returns exact interval and battery life', () => {
  const m8k = calculatePollingMetrics(8000);
  assert.equal(m8k.intervalMs, 0.125);
  assert.equal(m8k.estimatedBatteryHours, 26);

  const m1k = calculatePollingMetrics(1000);
  assert.equal(m1k.intervalMs, 1);
  assert.equal(m1k.estimatedBatteryHours, 95);
});

test('evaluateGripFit distinguishes ideal claw vs large palm grip', () => {
  const clawIdeal = evaluateGripFit('claw', 18.5);
  assert.equal(clawIdeal.scoreLabel, 'Mükemmel Uyum');
  assert.equal(clawIdeal.isIdeal, true);

  const palmLarge = evaluateGripFit('palm', 20.5);
  assert.equal(palmLarge.scoreLabel, 'Sınırlı Uyum');
  assert.equal(palmLarge.isIdeal, false);
});

test('calculateCartTotals handles empty cart, free shipping, and multi-item totals', () => {
  const empty = calculateCartTotals([]);
  assert.equal(empty.itemCount, 0);
  assert.equal(empty.totalTry, 0);

  const twoPro = calculateCartTotals([
    {
      editionId: 'pro8k',
      editionName: 'Krono M1 Pro 8K',
      finishId: 'obsidian',
      finishName: 'Mat Obsidyen',
      unitPriceTry: 4290,
      quantity: 2,
    },
  ]);
  assert.equal(twoPro.itemCount, 2);
  assert.equal(twoPro.subtotalTry, 8580);
  assert.equal(twoPro.shippingTry, 0);
  assert.equal(twoPro.freeShippingQualified, true);
  assert.equal(twoPro.totalTry, 8580);
});

test('validateOrderForm rejects missing fields and accepts valid Turkish address', () => {
  const invalid = validateOrderForm({
    fullName: 'Ali',
    email: 'yanlis-mail',
    phone: '123',
    city: '',
    address: 'Kısa',
    paymentMethod: 'card',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.city);
  assert.ok(invalid.address);

  const valid = validateOrderForm({
    fullName: 'Deniz Yılmaz',
    email: 'deniz@krono.com.tr',
    phone: '0532 412 88 99',
    city: 'İstanbul',
    address: 'Moda Caddesi No: 42 Daire: 5 Kadıköy',
    paymentMethod: 'cod',
  });
  assert.deepEqual(valid, {});
});

test('formatTry formats Turkish Lira cleanly', () => {
  assert.equal(formatTry(4290), '₺4.290');
});
