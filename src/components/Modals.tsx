import { FormEvent, ReactNode, useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  HeartHandshake,
  Landmark,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  buildWhatsAppLink,
  EXPLORE_GALLERY_PHOTOS,
  ModalKey,
  ORGANIZATION_INFO,
  OUTREACH_FOCUS_AREAS,
  PARTNER_GROUPS,
  PARTNERSHIP_AREAS,
  SCRIPTURE_ANCHORS,
  SEARCH_ENTRIES,
  WHAT_WE_DO_ITEMS,
} from '../data/siteContent';
import {
  loadContactRecords,
  SavedContactRecord,
  saveContactRecord,
} from '../utils/recordStore';
import {
  formatRecordDate,
  normalizeSearchQuery,
  validateContactSubmission,
} from '../utils/validation';
import { PartnershipForm } from './PartnershipForm';

interface ModalContainerProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  maxWidthClass?: string;
}

function ModalContainer({
  title,
  subtitle,
  onClose,
  children,
  maxWidthClass = 'max-w-xl',
}: ModalContainerProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#081629]/70 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-heading"
        className={`relative max-h-[90vh] w-full ${maxWidthClass} overflow-y-auto rounded-2xl border border-[#e3dcd0] bg-white shadow-2xl`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#ece7df] bg-white/95 px-6 py-5 backdrop-blur-xs">
          <div>
            <h2
              id="modal-heading"
              className="font-serif text-2xl font-semibold text-[#0b1d35]"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-sm text-[#5b6472]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#5b6472] transition-colors hover:bg-[#f6f3ee] hover:text-[#0b1d35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

interface SiteModalsProps {
  activeModal: ModalKey | null;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenModal: (modal: ModalKey) => void;
}

export function SiteModals({
  activeModal,
  onClose,
  onNavigateSection,
  onOpenModal,
}: SiteModalsProps) {
  if (!activeModal) return null;

  switch (activeModal) {
    case 'donate':
      return <FinancialGivingModal onClose={onClose} />;
    case 'partner':
      return (
        <ModalContainer
          title="Become a Partner"
          subtitle="Provide your Name, Address, Phone Number, and express how you would like to partner."
          onClose={onClose}
          maxWidthClass="max-w-2xl"
        >
          <PartnershipForm source="partnership" />
        </ModalContainer>
      );
    case 'contact':
      return <ContactModal onClose={onClose} />;
    case 'ministries':
      return (
        <ModalContainer
          title="What We Do & Partnership Directory"
          subtitle="Using the spiritual gift and truth (1 Corinthians 2:12, Ephesians 4:7–8) to equip God's people and build up the body of Christ."
          onClose={onClose}
          maxWidthClass="max-w-2xl"
        >
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {WHAT_WE_DO_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col rounded-xl border border-[#e6e1d7] bg-[#faf8f4] p-5"
                >
                  <p className="text-[11px] font-medium tracking-[0.04em] text-[#a88339]">
                    {item.scripture}
                  </p>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#0b1d35]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4c5767]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-5 border-t border-[#e9e2d5] pt-5 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.14em] text-[#a88339]">
                  WHO WE PARTNER WITH
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#313d4f]">
                  {PARTNER_GROUPS.map((group) => (
                    <li key={group} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c7a359]"
                        aria-hidden="true"
                      />
                      <span>{group}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold tracking-[0.14em] text-[#a88339]">
                  AREAS OF PARTNERSHIP
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#313d4f]">
                  {PARTNERSHIP_AREAS.map((area) => (
                    <li key={area} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c7a359]"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal('partner')}
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#0a1b30] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#16345c]"
            >
              <HeartHandshake className="h-4 w-4 text-[#d5b672]" aria-hidden="true" />
              <span>Specify How to Partner</span>
            </button>
          </div>
        </ModalContainer>
      );
    case 'events':
      return (
        <ModalContainer
          title="Outreaches & Ministry Focus"
          subtitle="Where Christ Heritage International extends compassionate care, truth, and partnership."
          onClose={onClose}
        >
          <div className="space-y-4">
            {OUTREACH_FOCUS_AREAS.map((outreach) => (
              <div
                key={outreach.id}
                className="rounded-xl border border-[#e6e1d7] bg-[#faf8f4] p-5"
              >
                <p className="text-xs font-medium tracking-[0.04em] text-[#a88339]">
                  {outreach.focus}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[#0b1d35]">
                  {outreach.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4c5767]">
                  {outreach.summary}
                </p>
              </div>
            ))}
            <button
              type="button"
              onClick={() => onOpenModal('partner')}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#0a1b30] transition-colors hover:text-[#a88339]"
            >
              <span>Partner in an outreach</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </ModalContainer>
      );
    case 'resources':
      return (
        <ModalContainer
          title="Guiding Scriptures & Foundations"
          subtitle="All scriptural foundations anchoring Christ Heritage International (CHI)."
          onClose={onClose}
          maxWidthClass="max-w-2xl"
        >
          <div className="space-y-3.5">
            {SCRIPTURE_ANCHORS.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3.5 rounded-xl border border-[#e6e1d7] bg-[#faf8f4] p-4"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#a88339] ring-1 ring-[#e6e1d7]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.04em] text-[#a88339]">
                    {item.reference} · {item.theme}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#313d4f]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </ModalContainer>
      );
    case 'explore':
      return <ExploreGalleryModal onClose={onClose} />;
    case 'search':
      return (
        <SearchModal
          onClose={onClose}
          onNavigateSection={onNavigateSection}
          onOpenModal={onOpenModal}
        />
      );
    case 'privacy':
      return (
        <ModalContainer
          title="Privacy Policy"
          subtitle="How Christ Heritage International handles your information."
          onClose={onClose}
        >
          <div className="space-y-3 text-sm leading-relaxed text-[#4c5767]">
            <p>
              Partnership details, contact messages, newsletter emails, and uploaded
              photographs entered on this site are stored locally in your browser so your
              records remain accessible to you without third-party tracking.
            </p>
            <p>
              When you choose to send your partnership details or message via WhatsApp, the
              details are shared directly with Christ Heritage International at{' '}
              <a
                href={ORGANIZATION_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0b1d35] underline decoration-[#c9a55c]"
              >
                {ORGANIZATION_INFO.whatsappDisplay}
              </a>
              .
            </p>
            <p>
              For any privacy question, call{' '}
              <a
                href={ORGANIZATION_INFO.phoneHref}
                className="font-medium text-[#0b1d35] underline decoration-[#c9a55c]"
              >
                {ORGANIZATION_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </ModalContainer>
      );
    case 'terms':
      return (
        <ModalContainer
          title="Terms of Service"
          subtitle="Guidelines for engaging with Christ Heritage International online."
          onClose={onClose}
        >
          <div className="space-y-3 text-sm leading-relaxed text-[#4c5767]">
            <p>
              All ministry history, vision, mission, scripture foundations, and contact
              information published here represent Christ Heritage International (CHI), a
              Pentecostal-based faith body of Christ.
            </p>
            <p>
              Financial contributions are made directly to the designated bank accounts
              listed on this site: Zenith Bank (4212103773 · SA&apos;AMO JAMES), OPay
              (8169220071 · Sa&apos;amo Shagbaor James), and Moniepoint (8169220071 ·
              Sa&apos;amo Shagbaor James). This website does not process card payments
              directly.
            </p>
          </div>
        </ModalContainer>
      );
  }
}

function FinancialGivingModal({ onClose }: { onClose: () => void }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Ignore clipboard failures.
    }
  };

  return (
    <ModalContainer
      title="Financial Contributions & Giving"
      subtitle="“Your partnership not only financially is an eternal investment with eternal and physical rewards.” — Revelation 3:8"
      onClose={onClose}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-gradient-to-br from-[#0a1b30] via-[#0e223d] to-[#0b1f38] p-5 text-white ring-1 ring-[#c7a359]/30 sm:p-6">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#d5b672]">
            <Landmark className="h-4 w-4" aria-hidden="true" />
            <span>OFFICIAL BANK TRANSFER DETAILS</span>
          </div>

          <div className="mt-4 space-y-3">
            {ORGANIZATION_INFO.bankAccounts.map((acct) => (
              <div
                key={acct.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-slate-300 uppercase">
                    {acct.bankName}
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-semibold tracking-wider text-[#d5b672] tabular-nums">
                    {acct.accountNumber}
                  </p>
                  <p className="text-xs text-slate-200">{acct.accountName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(acct.id, acct.accountNumber)}
                  aria-label={`Copy ${acct.bankName} account number`}
                  className="inline-flex min-h-8 items-center gap-1 rounded-md border border-[#d5b672]/40 bg-[#193355] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[#d5b672] hover:bg-[#20406a]"
                >
                  <Copy className="h-3 w-3 text-[#d5b672]" aria-hidden="true" />
                  <span>{copiedId === acct.id ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-slate-200">
            <a
              href={ORGANIZATION_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-[#d5b672]"
            >
              <Phone className="h-3.5 w-3.5 text-[#d5b672]" aria-hidden="true" />
              <span>Phone: {ORGANIZATION_INFO.phoneDisplay}</span>
            </a>
            <a
              href={ORGANIZATION_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-[#d5b672]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#d5b672]" aria-hidden="true" />
              <span>WhatsApp: {ORGANIZATION_INFO.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold text-[#0a1b30]">
            Specify How You Would Like to Partner
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#5c6573]">
            Gifts and donations sustain the fulfillment of the Great Commission (Mark 16:15).
            Record your details below and optionally send them straight to our WhatsApp line.
          </p>
          <div className="mt-4">
            <PartnershipForm source="financial" />
          </div>
        </div>
      </div>
    </ModalContainer>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Prayer Request');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<SavedContactRecord | null>(null);
  const [history, setHistory] = useState<SavedContactRecord[]>(() => loadContactRecords());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateContactSubmission({ name, phone, topic, message });
    if (!check.valid) {
      setError(check.error ?? 'Please review your message.');
      return;
    }
    const saved = saveContactRecord({
      name: name.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
    });
    setError(null);
    setLastSaved(saved);
    setHistory(loadContactRecords());
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <ModalContainer
      title="Contact & Prayer Requests"
      subtitle="Reach Christ Heritage International directly by phone, WhatsApp, or message."
      onClose={onClose}
    >
      <div className="space-y-5">
        <div className="space-y-3 rounded-xl bg-[#faf8f4] p-4 text-xs text-[#4c5767]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={ORGANIZATION_INFO.phoneHref}
              className="flex items-center gap-2 transition-colors hover:text-[#0a1b30]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#a88339]" aria-hidden="true" />
              <span className="tabular-nums font-medium">{ORGANIZATION_INFO.phoneDisplay}</span>
            </a>
            <a
              href={ORGANIZATION_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-[#0a1b30]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#a88339]" aria-hidden="true" />
              <span className="tabular-nums font-medium">
                WA: {ORGANIZATION_INFO.whatsappDisplay}
              </span>
            </a>
          </div>
          <div className="grid gap-1.5 border-t border-[#e9e2d5] pt-3 sm:grid-cols-2">
            <p>
              <span className="font-semibold text-[#0a1b30]">Facebook Page:</span>{' '}
              {ORGANIZATION_INFO.socials.facebookPage}
            </p>
            <p>
              <span className="font-semibold text-[#0a1b30]">Facebook Account:</span>{' '}
              {ORGANIZATION_INFO.socials.facebookAccount}
            </p>
            <p className="sm:col-span-2">
              <span className="font-semibold text-[#0a1b30]">Instagram:</span>{' '}
              <a
                href={ORGANIZATION_INFO.socials.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0a1b30] underline decoration-[#c7a359]/60 underline-offset-2 hover:text-[#a88339]"
              >
                {ORGANIZATION_INFO.socials.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        {lastSaved && (
          <div
            role="status"
            className="rounded-xl border border-[#c7a359]/50 bg-[#faf7f0] p-4 text-xs text-[#182433]"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#a88339]"
                aria-hidden="true"
              />
              <div>
                <p className="font-serif text-base font-semibold text-[#0a1b30]">
                  Message Saved for {lastSaved.name}
                </p>
                <p className="mt-1 text-[#4a5565]">
                  Send this message directly on WhatsApp so our leadership receives it immediately.
                </p>
                <a
                  href={buildWhatsAppLink(
                    `Christ Heritage International — ${lastSaved.topic}\nName: ${lastSaved.name}\nPhone: ${lastSaved.phone}\nMessage: ${lastSaved.message}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[#0a1b30] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#16345c]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#d5b672]" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-[#313d4f]"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm focus:border-[#c9a55c] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="contact-phone"
                className="block text-xs font-semibold text-[#313d4f]"
              >
                Phone Number
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 08169220071"
                className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm tabular-nums focus:border-[#c9a55c] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-topic"
              className="block text-xs font-semibold text-[#313d4f]"
            >
              Subject
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] bg-white px-3.5 py-2 text-sm focus:border-[#c9a55c] focus:outline-none"
            >
              <option>Prayer Request</option>
              <option>Ministry & Fellowship</option>
              <option>Partnership Inquiry</option>
              <option>Financial Contribution Confirmation</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold text-[#313d4f]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm focus:border-[#c9a55c] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="min-h-11 w-full rounded-md bg-gradient-to-b from-[#d1b069] to-[#c09b51] px-6 py-2.5 text-sm font-semibold text-[#0a1b30] transition-colors hover:from-[#dcc07f] hover:to-[#caa558]"
          >
            Save Message
          </button>
        </form>

        {history.length > 0 && (
          <div className="border-t border-[#e9e2d5] pt-4">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#a88339]">
              RECENT SAVED MESSAGES ({history.length})
            </p>
            <ul className="mt-2 space-y-2 text-xs text-[#4c5767]">
              {history.slice(0, 3).map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-[#e9e2d5] bg-[#faf8f4] p-3"
                >
                  <p className="font-semibold text-[#0a1b30]">
                    {item.name} · {item.topic}
                  </p>
                  <p className="mt-0.5 text-[#313d4f]">{item.message}</p>
                  <p className="mt-1 text-[11px] text-[#6b7280]">
                    {item.phone} · {formatRecordDate(item.submittedAt)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </ModalContainer>
  );
}

function SearchModal({
  onClose,
  onNavigateSection,
  onOpenModal,
}: {
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenModal: (modal: ModalKey) => void;
}) {
  const [query, setQuery] = useState('');
  const normalized = normalizeSearchQuery(query);

  const results = SEARCH_ENTRIES.filter((entry) => {
    if (!normalized) return true;
    const haystack = `${entry.title} ${entry.category} ${entry.snippet}`.toLowerCase();
    return haystack.includes(normalized);
  });

  return (
    <ModalContainer
      title="Search"
      subtitle="Explore Christ Heritage International leadership, scriptures, partnership areas, and giving details."
      onClose={onClose}
    >
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667080]"
          aria-hidden="true"
        />
        <label htmlFor="site-search-input" className="sr-only">
          Search Christ Heritage International
        </label>
        <input
          id="site-search-input"
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-h-11 w-full rounded-md border border-[#dcd5c9] py-2 pr-4 pl-10 text-sm text-[#182433] focus:border-[#c9a55c] focus:outline-none"
        />
      </div>

      <div className="mt-4 max-h-80 space-y-2 overflow-y-auto">
        {results.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#667080]">
            No matches found for “{query}”.
          </p>
        ) : (
          results.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.action.type === 'section') {
                  onClose();
                  onNavigateSection(item.action.target);
                } else {
                  onOpenModal(item.action.modal);
                }
              }}
              className="flex w-full items-center justify-between gap-4 rounded-lg border border-transparent bg-[#faf8f4] px-4 py-3 text-left transition-colors hover:border-[#c9a55c]/50 hover:bg-[#f6f1e6]"
            >
              <div>
                <p className="text-[11px] font-medium text-[#b18b3f]">
                  {item.category}
                </p>
                <p className="font-serif text-[15.5px] font-semibold text-[#0b1d35]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-[#5b6472]">{item.snippet}</p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#b18b3f]"
                aria-hidden="true"
              />
            </button>
          ))
        )}
      </div>
    </ModalContainer>
  );
}

function ExploreGalleryModal({ onClose }: { onClose: () => void }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const total = EXPLORE_GALLERY_PHOTOS.length;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % total));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev - 1 + total) % total));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, total]);

  const activePhoto =
    selectedIndex !== null ? EXPLORE_GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <>
      <ModalContainer
        title="Explore Photos"
        subtitle={`${total} photographs from Christ Heritage International fellowship, leadership, outreach, and worship.`}
        onClose={onClose}
        maxWidthClass="max-w-5xl"
      >
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:gap-4">
          {EXPLORE_GALLERY_PHOTOS.map((photo, index) => (
            <figure
              key={photo.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#e9e2d5] bg-[#faf8f4] shadow-[0_4px_14px_rgba(10,27,48,0.04)] transition-shadow hover:shadow-[0_10px_24px_rgba(10,27,48,0.08)]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${photo.title} full size`}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#f0ebe2] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c7a359]"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${photo.objectPositionClass}`}
                />
                <span
                  className="pointer-events-none absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0a1b30]/75 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
                  aria-hidden="true"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </button>
              <figcaption className="px-3 py-2.5">
                <p className="font-serif text-[13.5px] font-semibold leading-snug text-[#0a1b30]">
                  {photo.title}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-relaxed text-[#5c6573]">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </ModalContainer>

      {activePhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#071424]/92 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedIndex(null);
          }}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b1f38] shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo view"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#071424]/80 text-white transition-colors hover:bg-[#c7a359] hover:text-[#0a1b30]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setSelectedIndex((selectedIndex - 1 + total) % total)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#071424]/80 text-white transition-colors hover:bg-[#c7a359] hover:text-[#0a1b30]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setSelectedIndex((selectedIndex + 1) % total)}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#071424]/80 text-white transition-colors hover:bg-[#c7a359] hover:text-[#0a1b30]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex max-h-[74vh] items-center justify-center bg-[#071424]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[74vh] w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4 text-white">
              <div>
                <h3 className="font-serif text-lg font-semibold">
                  {activePhoto.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-300">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="shrink-0 text-xs font-medium tracking-wider text-[#d5b672] tabular-nums">
                {selectedIndex + 1} / {total}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
