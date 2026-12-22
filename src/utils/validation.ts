export const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
] as const;

export const MAX_IMAGE_BYTES = 12 * 1024 * 1024; // 12 MB

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateEmail(raw: string): ValidationResult {
  const email = raw.trim();
  if (!email) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateImageFile(file: { type: string; size: number }): ValidationResult {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number])) {
    return {
      valid: false,
      error: 'Please upload a JPG, PNG, WebP, or AVIF image.',
    };
  }
  if (file.size <= 0) {
    return { valid: false, error: 'The selected image file is empty.' };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return {
      valid: false,
      error: 'Image size must be 12 MB or smaller.',
    };
  }
  return { valid: true };
}

export interface DonationInput {
  amount: number;
  frequency: 'once' | 'monthly';
  designation: string;
  fullName: string;
  email: string;
}

export function validateDonation(input: DonationInput): ValidationResult {
  if (!Number.isFinite(input.amount) || input.amount < 5) {
    return { valid: false, error: 'Minimum gift amount is $5.' };
  }
  if (input.amount > 1_000_000) {
    return { valid: false, error: 'Please contact our office directly for gifts over $1,000,000.' };
  }
  if (input.fullName.trim().length < 2) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  const emailCheck = validateEmail(input.email);
  if (!emailCheck.valid) {
    return emailCheck;
  }
  if (!input.designation.trim()) {
    return { valid: false, error: 'Please select a ministry designation.' };
  }
  return { valid: true };
}

export interface InquiryInput {
  name: string;
  email: string;
  organization?: string;
  topic: string;
  message: string;
}

export function validateInquiry(input: InquiryInput): ValidationResult {
  if (input.name.trim().length < 2) {
    return { valid: false, error: 'Please enter your name.' };
  }
  const emailCheck = validateEmail(input.email);
  if (!emailCheck.valid) {
    return emailCheck;
  }
  if (input.message.trim().length < 10) {
    return { valid: false, error: 'Please share a brief message (at least 10 characters).' };
  }
  return { valid: true };
}

export function formatCurrencyUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function normalizeSearchQuery(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}
