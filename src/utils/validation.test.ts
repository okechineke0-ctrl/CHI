import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatCurrencyUSD,
  normalizeSearchQuery,
  validateDonation,
  validateEmail,
  validateImageFile,
  validateInquiry,
} from './validation';

test('validateEmail accepts valid emails and rejects empty or malformed input', () => {
  assert.equal(validateEmail('member@christheritage.org').valid, true);
  assert.equal(validateEmail('   ').valid, false);
  assert.equal(validateEmail('invalid-email').valid, false);
  assert.equal(validateEmail('user@domain').valid, false);
});

test('validateImageFile enforces supported MIME types and size limits', () => {
  assert.equal(validateImageFile({ type: 'image/jpeg', size: 250_000 }).valid, true);
  assert.equal(validateImageFile({ type: 'image/png', size: 1_000_000 }).valid, true);
  assert.equal(validateImageFile({ type: 'image/webp', size: 500_000 }).valid, true);
  assert.equal(validateImageFile({ type: 'application/pdf', size: 100_000 }).valid, false);
  assert.equal(validateImageFile({ type: 'image/jpeg', size: 0 }).valid, false);
  assert.equal(validateImageFile({ type: 'image/png', size: 15 * 1024 * 1024 }).valid, false);
});

test('validateDonation checks minimum amount, name, email, and designation', () => {
  assert.equal(
    validateDonation({
      amount: 50,
      frequency: 'monthly',
      designation: 'General Global Mission',
      fullName: 'Samuel Okafor',
      email: 'samuel@example.org',
    }).valid,
    true
  );
  assert.equal(
    validateDonation({
      amount: 2,
      frequency: 'once',
      designation: 'General Global Mission',
      fullName: 'Samuel Okafor',
      email: 'samuel@example.org',
    }).valid,
    false
  );
  assert.equal(
    validateDonation({
      amount: 100,
      frequency: 'once',
      designation: '',
      fullName: 'Samuel Okafor',
      email: 'samuel@example.org',
    }).valid,
    false
  );
});

test('validateInquiry requires valid name, email, and substantive message', () => {
  assert.equal(
    validateInquiry({
      name: 'Grace Mensah',
      email: 'grace@example.org',
      topic: 'Partnership',
      message: 'We would love to partner on upcoming leadership workshops.',
    }).valid,
    true
  );
  assert.equal(
    validateInquiry({
      name: 'Grace Mensah',
      email: 'grace@example.org',
      topic: 'Partnership',
      message: 'Hi',
    }).valid,
    false
  );
});

test('formatCurrencyUSD and normalizeSearchQuery format consistently', () => {
  assert.equal(formatCurrencyUSD(100), '$100');
  assert.equal(formatCurrencyUSD(25.5), '$25.50');
  assert.equal(normalizeSearchQuery('  Vision   Mission  '), 'vision mission');
});
