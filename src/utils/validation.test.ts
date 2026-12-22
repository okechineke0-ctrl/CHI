import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeSearchQuery,
  validateContactSubmission,
  validateEmail,
  validateImageFile,
  validatePartnershipSubmission,
  validatePhone,
} from './validation';

test('validateEmail accepts valid emails and rejects empty or malformed input', () => {
  assert.equal(validateEmail('partner@christheritage.org').valid, true);
  assert.equal(validateEmail('   ').valid, false);
  assert.equal(validateEmail('invalid-email').valid, false);
  assert.equal(validateEmail('user@domain').valid, false);
});

test('validatePhone accepts Nigerian and international numbers and rejects invalid input', () => {
  assert.equal(validatePhone('08169220071').valid, true);
  assert.equal(validatePhone('08125992862').valid, true);
  assert.equal(validatePhone('+234 812 599 2862').valid, true);
  assert.equal(validatePhone('123').valid, false);
  assert.equal(validatePhone('').valid, false);
});

test('validateImageFile enforces supported MIME types and size limits', () => {
  assert.equal(validateImageFile({ type: 'image/jpeg', size: 250_000 }).valid, true);
  assert.equal(validateImageFile({ type: 'image/png', size: 1_000_000 }).valid, true);
  assert.equal(validateImageFile({ type: 'image/webp', size: 500_000 }).valid, true);
  assert.equal(validateImageFile({ type: 'application/pdf', size: 100_000 }).valid, false);
  assert.equal(validateImageFile({ type: 'image/jpeg', size: 0 }).valid, false);
  assert.equal(validateImageFile({ type: 'image/png', size: 15 * 1024 * 1024 }).valid, false);
});

test('validatePartnershipSubmission enforces Name, Address, Phone, Area, and How to Partner', () => {
  assert.equal(
    validatePartnershipSubmission({
      name: 'David Okoro',
      address: '12 Faith Avenue, Wukari, Taraba State',
      phone: '08169220071',
      partnerType: 'Individual Christians',
      areas: ['In Prayers', 'Financial and Material Support'],
      howToPartner: 'I would like to join the weekly prayer group and give monthly.',
    }).valid,
    true
  );

  assert.equal(
    validatePartnershipSubmission({
      name: 'David Okoro',
      address: '',
      phone: '08169220071',
      partnerType: 'Individuals',
      areas: ['In Prayers'],
      howToPartner: 'I would like to partner in prayers.',
    }).valid,
    false
  );

  assert.equal(
    validatePartnershipSubmission({
      name: 'David Okoro',
      address: 'Wukari',
      phone: '08169220071',
      partnerType: 'Individuals',
      areas: [],
      howToPartner: 'I would like to partner in training.',
    }).valid,
    false
  );
});

test('validateContactSubmission enforces name, phone, and message', () => {
  assert.equal(
    validateContactSubmission({
      name: 'Grace Danjuma',
      phone: '08125992862',
      topic: 'Prayer Request',
      message: 'Please pray for our student fellowship outreach this month.',
    }).valid,
    true
  );
  assert.equal(
    validateContactSubmission({
      name: 'Grace Danjuma',
      phone: '08125992862',
      topic: 'Prayer Request',
      message: 'Hi',
    }).valid,
    false
  );
});

test('normalizeSearchQuery normalizes whitespace and casing', () => {
  assert.equal(normalizeSearchQuery('  Zenith   Bank  '), 'zenith bank');
});
