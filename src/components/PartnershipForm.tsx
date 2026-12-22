import { FormEvent, useState } from 'react';
import { CheckCircle2, Copy, MessageCircle, Trash2 } from 'lucide-react';
import {
  buildWhatsAppLink,
  ORGANIZATION_INFO,
  PARTNER_GROUPS,
  PARTNERSHIP_AREAS,
} from '../data/siteContent';
import {
  deletePartnerRecord,
  loadPartnerRecords,
  SavedPartnerRecord,
  savePartnerRecord,
} from '../utils/recordStore';
import { formatRecordDate, validatePartnershipSubmission } from '../utils/validation';

interface PartnershipFormProps {
  source?: 'partnership' | 'financial';
  compact?: boolean;
  onSaved?: (record: SavedPartnerRecord) => void;
}

export function PartnershipForm({
  source = 'partnership',
  compact = false,
  onSaved,
}: PartnershipFormProps) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [partnerType, setPartnerType] = useState<string>(PARTNER_GROUPS[0]);
  const [areas, setAreas] = useState<string[]>(
    source === 'financial' ? ['Financial and Material Support'] : ['In Prayers']
  );
  const [howToPartner, setHowToPartner] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<SavedPartnerRecord | null>(null);
  const [records, setRecords] = useState<SavedPartnerRecord[]>(() => loadPartnerRecords());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleArea = (area: string) => {
    setAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validatePartnershipSubmission({
      name,
      address,
      phone,
      partnerType,
      areas,
      howToPartner,
    });
    if (!check.valid) {
      setError(check.error ?? 'Please complete all required partnership details.');
      return;
    }

    const saved = savePartnerRecord({
      name: name.trim(),
      address: address.trim(),
      phone: phone.trim(),
      partnerType,
      areas: [...areas],
      howToPartner: howToPartner.trim(),
      source,
    });

    setError(null);
    setLastSaved(saved);
    setRecords(loadPartnerRecords());
    setName('');
    setAddress('');
    setPhone('');
    setHowToPartner('');
    onSaved?.(saved);
  };

  const handleDelete = (id: string) => {
    const next = deletePartnerRecord(id);
    setRecords(next);
    if (lastSaved?.id === id) {
      setLastSaved(null);
    }
  };

  const buildSummaryText = (rec: SavedPartnerRecord) =>
    [
      `Christ Heritage International — ${
        rec.source === 'financial' ? 'Financial Partnership' : 'Partnership Inquiry'
      }`,
      `Name: ${rec.name}`,
      `Address: ${rec.address}`,
      `Phone: ${rec.phone}`,
      `Partner Type: ${rec.partnerType}`,
      `Areas: ${rec.areas.join('; ')}`,
      `How to Partner: ${rec.howToPartner}`,
    ].join('\n');

  const handleCopySummary = async (rec: SavedPartnerRecord) => {
    try {
      await navigator.clipboard.writeText(buildSummaryText(rec));
      setCopiedId(rec.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === rec.id ? null : curr)), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  };

  const idPrefix = `${source}-${compact ? 'inline' : 'modal'}`;

  return (
    <div className="space-y-5">
      {lastSaved && (
        <div
          role="status"
          className="rounded-xl border border-[#c7a359]/50 bg-[#faf7f0] p-4 text-sm text-[#182433]"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#a88339]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-serif text-[16px] font-semibold text-[#0a1b30]">
                Partnership Details Saved for {lastSaved.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4a5565]">
                Your details are saved in this browser. To send them directly to Christ
                Heritage International, use WhatsApp ({ORGANIZATION_INFO.whatsappDisplay})
                or call {ORGANIZATION_INFO.phoneDisplay}.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <a
                  href={buildWhatsAppLink(buildSummaryText(lastSaved))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[#0a1b30] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#16345c]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#d5b672]" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopySummary(lastSaved)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#d8d0c2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0a1b30] transition-colors hover:border-[#c7a359]"
                >
                  <Copy className="h-3.5 w-3.5 text-[#a88339]" aria-hidden="true" />
                  <span>{copiedId === lastSaved.id ? 'Copied' : 'Copy Details'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className={`grid gap-3.5 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
          <div>
            <label
              htmlFor={`${idPrefix}-name`}
              className="block text-xs font-semibold tracking-wide text-[#313d4f]"
            >
              Full Name
            </label>
            <input
              id={`${idPrefix}-name`}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] bg-white px-3.5 py-2 text-sm text-[#182433] focus:border-[#c7a359] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-phone`}
              className="block text-xs font-semibold tracking-wide text-[#313d4f]"
            >
              Phone Number
            </label>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 08169220071"
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] bg-white px-3.5 py-2 text-sm text-[#182433] tabular-nums focus:border-[#c7a359] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${idPrefix}-address`}
              className="block text-xs font-semibold tracking-wide text-[#313d4f]"
            >
              Address
            </label>
            <input
              id={`${idPrefix}-address`}
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street, city, state, country"
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] bg-white px-3.5 py-2 text-sm text-[#182433] focus:border-[#c7a359] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-type`}
              className="block text-xs font-semibold tracking-wide text-[#313d4f]"
            >
              Who You Are Partnering As
            </label>
            <select
              id={`${idPrefix}-type`}
              value={partnerType}
              onChange={(e) => setPartnerType(e.target.value)}
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] bg-white px-3 py-2 text-sm text-[#182433] focus:border-[#c7a359] focus:outline-none"
            >
              {PARTNER_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset>
          <legend className="text-xs font-semibold tracking-wide text-[#313d4f]">
            Areas of Partnership
          </legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {PARTNERSHIP_AREAS.map((area) => {
              const checked = areas.includes(area);
              const isWide = area.length > 40;
              return (
                <label
                  key={area}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2 text-xs leading-snug transition-colors ${
                    isWide ? 'sm:col-span-2' : ''
                  } ${
                    checked
                      ? 'border-[#c7a359] bg-[#faf7f0] text-[#0a1b30]'
                      : 'border-[#e5dfd4] bg-white text-[#4a5565] hover:border-[#c7a359]/60'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleArea(area)}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#0a1b30]"
                  />
                  <span>{area}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor={`${idPrefix}-how`}
            className="block text-xs font-semibold tracking-wide text-[#313d4f]"
          >
            Express How You Would Like to Partner
          </label>
          <textarea
            id={`${idPrefix}-how`}
            rows={compact ? 3 : 4}
            value={howToPartner}
            onChange={(e) => setHowToPartner(e.target.value)}
            placeholder="Share your mind on how you would like to partner in prayers, training, human resources, financial or material support, or outreaches."
            className="mt-1.5 w-full rounded-md border border-[#dcd5c9] bg-white px-3.5 py-2.5 text-sm text-[#182433] focus:border-[#c7a359] focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-gradient-to-b from-[#d1b069] to-[#c09b51] px-6 py-2.5 text-sm font-semibold text-[#0a1b30] shadow-xs transition-all hover:from-[#dcc07f] hover:to-[#caa558] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359]"
        >
          {source === 'financial' ? 'Save Financial Partnership Details' : 'Save Partnership Details'}
        </button>
      </form>

      {records.length > 0 && (
        <div className="border-t border-[#e9e2d5] pt-4">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#a88339]">
            SAVED PARTNERSHIP SUBMISSIONS ({records.length})
          </p>
          <div className="mt-2.5 space-y-2.5">
            {records.slice(0, compact ? 2 : 5).map((rec) => (
              <div
                key={rec.id}
                className="rounded-lg border border-[#e9e2d5] bg-[#faf8f4] p-3 text-xs text-[#4a5565]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-serif text-sm font-semibold text-[#0a1b30]">
                      {rec.name}{' '}
                      <span className="font-sans text-[11px] font-normal text-[#5c6573]">
                        · {rec.phone}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#5c6573]">
                      {rec.address} · {rec.partnerType}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(rec.id)}
                    aria-label={`Remove saved submission from ${rec.name}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#6b7280] transition-colors hover:bg-white hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-1.5 text-[#182433]">{rec.howToPartner}</p>
                <p className="mt-1 text-[11px] text-[#6b7280]">
                  Areas: {rec.areas.join(', ')} · {formatRecordDate(rec.submittedAt)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
