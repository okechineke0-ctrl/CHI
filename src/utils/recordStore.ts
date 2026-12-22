export interface SavedPartnerRecord {
  id: string;
  submittedAt: string;
  name: string;
  address: string;
  phone: string;
  partnerType: string;
  areas: string[];
  howToPartner: string;
  source: 'partnership' | 'financial';
}

export interface SavedContactRecord {
  id: string;
  submittedAt: string;
  name: string;
  phone: string;
  topic: string;
  message: string;
}

const PARTNER_RECORDS_KEY = 'chi_partner_records_v1';
const CONTACT_RECORDS_KEY = 'chi_contact_records_v1';

function readArray<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeArray<T>(key: string, items: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore quota or private mode storage errors.
  }
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function loadPartnerRecords(): SavedPartnerRecord[] {
  return readArray<SavedPartnerRecord>(PARTNER_RECORDS_KEY);
}

export function savePartnerRecord(
  record: Omit<SavedPartnerRecord, 'id' | 'submittedAt'>
): SavedPartnerRecord {
  const entry: SavedPartnerRecord = {
    ...record,
    id: createId('partner'),
    submittedAt: new Date().toISOString(),
  };
  const existing = loadPartnerRecords();
  writeArray(PARTNER_RECORDS_KEY, [entry, ...existing].slice(0, 50));
  return entry;
}

export function deletePartnerRecord(id: string): SavedPartnerRecord[] {
  const next = loadPartnerRecords().filter((item) => item.id !== id);
  writeArray(PARTNER_RECORDS_KEY, next);
  return next;
}

export function loadContactRecords(): SavedContactRecord[] {
  return readArray<SavedContactRecord>(CONTACT_RECORDS_KEY);
}

export function saveContactRecord(
  record: Omit<SavedContactRecord, 'id' | 'submittedAt'>
): SavedContactRecord {
  const entry: SavedContactRecord = {
    ...record,
    id: createId('contact'),
    submittedAt: new Date().toISOString(),
  };
  const existing = loadContactRecords();
  writeArray(CONTACT_RECORDS_KEY, [entry, ...existing].slice(0, 50));
  return entry;
}
