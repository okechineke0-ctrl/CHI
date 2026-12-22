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

export function validatePhone(raw: string): ValidationResult {
  const phone = raw.trim();
  if (!phone) {
    return { valid: false, error: 'Please enter your phone number.' };
  }
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    return { valid: false, error: 'Please enter a valid phone number.' };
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

export interface PartnershipSubmissionInput {
  name: string;
  address: string;
  phone: string;
  partnerType: string;
  areas: string[];
  howToPartner: string;
}

export function validatePartnershipSubmission(
  input: PartnershipSubmissionInput
): ValidationResult {
  if (input.name.trim().length < 2) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (input.address.trim().length < 4) {
    return { valid: false, error: 'Please enter your address.' };
  }
  const phoneCheck = validatePhone(input.phone);
  if (!phoneCheck.valid) {
    return phoneCheck;
  }
  if (!input.partnerType.trim()) {
    return { valid: false, error: 'Please select who you are partnering as.' };
  }
  if (input.areas.length === 0) {
    return { valid: false, error: 'Please select at least one area of partnership.' };
  }
  if (input.howToPartner.trim().length < 8) {
    return {
      valid: false,
      error: 'Please share how you would like to partner (at least 8 characters).',
    };
  }
  return { valid: true };
}

export interface ContactSubmissionInput {
  name: string;
  phone: string;
  topic: string;
  message: string;
}

export function validateContactSubmission(input: ContactSubmissionInput): ValidationResult {
  if (input.name.trim().length < 2) {
    return { valid: false, error: 'Please enter your name.' };
  }
  const phoneCheck = validatePhone(input.phone);
  if (!phoneCheck.valid) {
    return phoneCheck;
  }
  if (input.message.trim().length < 8) {
    return { valid: false, error: 'Please enter a brief message (at least 8 characters).' };
  }
  return { valid: true };
}

export function normalizeSearchQuery(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function formatRecordDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-NG', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
