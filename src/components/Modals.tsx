import { FormEvent, ReactNode, useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileText,
  Mail,
  MapPin,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  DONATION_AMOUNTS,
  DONATION_DESIGNATIONS,
  MINISTRIES,
  ModalKey,
  RESOURCES,
  SEARCH_ENTRIES,
  UPCOMING_EVENTS,
} from '../data/siteContent';
import {
  formatCurrencyUSD,
  normalizeSearchQuery,
  validateDonation,
  validateInquiry,
} from '../utils/validation';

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
      return <DonateModal onClose={onClose} />;
    case 'partner':
      return <PartnerModal onClose={onClose} />;
    case 'contact':
      return <ContactModal onClose={onClose} />;
    case 'ministries':
      return (
        <ModalContainer
          title="Our Ministries"
          subtitle="Fellowship, discipleship, leadership development, and compassionate service."
          onClose={onClose}
          maxWidthClass="max-w-2xl"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {MINISTRIES.map((ministry) => (
              <div
                key={ministry.id}
                className="flex flex-col rounded-xl border border-[#e6e1d7] bg-[#faf8f4] p-5"
              >
                <p className="text-xs font-medium text-[#b18b3f]">{ministry.schedule}</p>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#0b1d35]">
                  {ministry.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4c5767]">
                  {ministry.description}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenModal('contact')}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b1d35] transition-colors hover:text-[#b18b3f]"
                >
                  <span>Request ministry info</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </ModalContainer>
      );
    case 'events':
      return (
        <ModalContainer
          title="Upcoming Events"
          subtitle="Join our global fellowship for worship, leadership forums, and retreats."
          onClose={onClose}
        >
          <div className="space-y-4">
            {UPCOMING_EVENTS.map((event) => (
              <div
                key={event.id}
                className="rounded-xl border border-[#e6e1d7] bg-[#faf8f4] p-5"
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#b18b3f]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{event.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#5b6472]">{event.location}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#0b1d35]">
                  {event.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4c5767]">
                  {event.summary}
                </p>
              </div>
            ))}
          </div>
        </ModalContainer>
      );
    case 'resources':
      return (
        <ModalContainer
          title="Resources & Reports"
          subtitle="Foundational documents, annual stewardship updates, and study guides."
          onClose={onClose}
        >
          <div className="space-y-3.5">
            {RESOURCES.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3.5 rounded-xl border border-[#e6e1d7] bg-[#faf8f4] p-4"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#b18b3f] ring-1 ring-[#e6e1d7]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#b18b3f]">{item.category}</p>
                  <h3 className="font-serif text-base font-semibold text-[#0b1d35]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4c5767]">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </ModalContainer>
      );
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
          subtitle="How Christ Heritage International respects and protects your information."
          onClose={onClose}
        >
          <div className="space-y-3 text-sm leading-relaxed text-[#4c5767]">
            <p>
              We collect only the information you voluntarily submit through newsletter
              sign-ups, ministry inquiries, or stewardship pledge forms. We do not sell,
              rent, or share personal contact records with external marketers.
            </p>
            <p>
              Photos uploaded into the preview spaces on this page are stored locally in
              your browser and are never transmitted to an external server.
            </p>
            <p>
              For data removal or privacy questions, contact our administrative office at{' '}
              <a
                href="mailto:info@christheritage.org"
                className="font-medium text-[#0b1d35] underline decoration-[#c9a55c]"
              >
                info@christheritage.org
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
              Content published by Christ Heritage International is provided for ministry,
              fellowship, and informational purposes. Please attribute excerpts appropriately
              when sharing study guides or stewardship reports.
            </p>
            <p>
              Giving pledges and partnership forms submitted inside this web application
              record demonstration confirmation receipts only. Official tax-deductible
              contributions are finalized through our verified finance office.
            </p>
          </div>
        </ModalContainer>
      );
  }
}

function DonateModal({ onClose }: { onClose: () => void }) {
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('monthly');
  const [amount, setAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [designation, setDesignation] = useState<string>(DONATION_DESIGNATIONS[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    reference: string;
    amount: number;
    frequency: 'once' | 'monthly';
    designation: string;
    fullName: string;
  } | null>(null);

  const selectedAmount = customAmount.trim() ? Number(customAmount) : amount;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateDonation({
      amount: selectedAmount,
      frequency,
      designation,
      fullName,
      email,
    });
    if (!check.valid) {
      setError(check.error ?? 'Please review the gift details.');
      return;
    }
    setError(null);
    setReceipt({
      reference: `CHI-${String(Math.floor(100000 + Math.random() * 900000))}`,
      amount: selectedAmount,
      frequency,
      designation,
      fullName: fullName.trim(),
    });
  };

  if (receipt) {
    return (
      <ModalContainer title="Pledge Recorded" onClose={onClose}>
        <div className="py-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f6f3ee] text-[#b18b3f]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-serif text-xl font-semibold text-[#0b1d35]">
            Thank you, {receipt.fullName}
          </h3>
          <p className="mt-2 text-sm text-[#4c5767]">
            Your{' '}
            <strong className="text-[#0b1d35] tabular-nums">
              {formatCurrencyUSD(receipt.amount)}{' '}
              {receipt.frequency === 'monthly' ? 'monthly' : 'one-time'}
            </strong>{' '}
            pledge toward <strong>{receipt.designation}</strong> has been recorded.
          </p>
          <p className="mt-2 text-xs text-[#667080] tabular-nums">
            Reference: {receipt.reference} · Demo confirmation (no card charged)
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 min-h-10 rounded-md bg-[#0b1d35] px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#16345c]"
          >
            Return to Homepage
          </button>
        </div>
      </ModalContainer>
    );
  }

  return (
    <ModalContainer
      title="Support Our Mission"
      subtitle="Every gift fuels discipleship, leadership training, and compassionate outreach."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#f6f3ee] p-1">
          <button
            type="button"
            onClick={() => setFrequency('once')}
            className={`min-h-9 rounded-md text-sm font-medium transition-colors ${
              frequency === 'once'
                ? 'bg-white text-[#0b1d35] shadow-xs'
                : 'text-[#5b6472] hover:text-[#0b1d35]'
            }`}
          >
            One-Time Gift
          </button>
          <button
            type="button"
            onClick={() => setFrequency('monthly')}
            className={`min-h-9 rounded-md text-sm font-medium transition-colors ${
              frequency === 'monthly'
                ? 'bg-white text-[#0b1d35] shadow-xs'
                : 'text-[#5b6472] hover:text-[#0b1d35]'
            }`}
          >
            Monthly Partner
          </button>
        </div>

        <div>
          <label className="block text-xs font-semibold tracking-wide text-[#313d4f]">
            Select Amount (USD)
          </label>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {DONATION_AMOUNTS.map((preset) => {
              const active = !customAmount.trim() && amount === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setAmount(preset);
                    setCustomAmount('');
                  }}
                  className={`min-h-10 rounded-md border text-sm font-semibold tabular-nums transition-colors ${
                    active
                      ? 'border-[#c9a55c] bg-[#0b1d35] text-white'
                      : 'border-[#dcd5c9] bg-white text-[#182433] hover:border-[#c9a55c]'
                  }`}
                >
                  ${preset}
                </button>
              );
            })}
          </div>
          <label htmlFor="custom-amount" className="sr-only">
            Custom amount in USD
          </label>
          <input
            id="custom-amount"
            type="number"
            min={5}
            step="any"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="Or enter a custom amount"
            className="mt-2.5 min-h-10 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm text-[#182433] tabular-nums focus:border-[#c9a55c] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="donate-designation"
            className="block text-xs font-semibold tracking-wide text-[#313d4f]"
          >
            Designation
          </label>
          <select
            id="donate-designation"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] bg-white px-3.5 py-2 text-sm text-[#182433] focus:border-[#c9a55c] focus:outline-none"
          >
            {DONATION_DESIGNATIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="donate-name"
              className="block text-xs font-semibold tracking-wide text-[#313d4f]"
            >
              Full Name
            </label>
            <input
              id="donate-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm text-[#182433] focus:border-[#c9a55c] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="donate-email"
              className="block text-xs font-semibold tracking-wide text-[#313d4f]"
            >
              Email Address
            </label>
            <input
              id="donate-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.org"
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm text-[#182433] focus:border-[#c9a55c] focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="min-h-11 w-full rounded-md bg-[#c9a55c] px-6 py-2.5 text-sm font-semibold text-[#0b1d35] transition-colors hover:bg-[#b89347]"
        >
          Complete Pledge of{' '}
          {Number.isFinite(selectedAmount) && selectedAmount > 0
            ? formatCurrencyUSD(selectedAmount)
            : '$0'}
        </button>
        <p className="text-center text-xs text-[#667080]">
          Preview pledge flow — no payment information is collected here.
        </p>
      </form>
    </ModalContainer>
  );
}

function PartnerModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Church / Ministry Partnership');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateInquiry({ name, email, organization, topic, message });
    if (!check.valid) {
      setError(check.error ?? 'Please complete the required fields.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <ModalContainer title="Partnership Inquiry Received" onClose={onClose}>
        <div className="py-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f6f3ee] text-[#b18b3f]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-serif text-xl font-semibold text-[#0b1d35]">
            Thank you for reaching out
          </h3>
          <p className="mt-2 text-sm text-[#4c5767]">
            Our partnerships team has noted your inquiry from{' '}
            <strong>{organization || name}</strong> and will reply to {email}.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 min-h-10 rounded-md bg-[#0b1d35] px-6 py-2 text-sm font-semibold text-white hover:bg-[#16345c]"
          >
            Close
          </button>
        </div>
      </ModalContainer>
    );
  }

  return (
    <ModalContainer
      title="Become a Partner"
      subtitle="Collaborate with Christ Heritage International across churches, grants, and outreach."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="partner-name"
              className="block text-xs font-semibold text-[#313d4f]"
            >
              Your Name
            </label>
            <input
              id="partner-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm focus:border-[#c9a55c] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="partner-org"
              className="block text-xs font-semibold text-[#313d4f]"
            >
              Church / Organization (optional)
            </label>
            <input
              id="partner-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm focus:border-[#c9a55c] focus:outline-none"
            />
          </div>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="partner-email"
              className="block text-xs font-semibold text-[#313d4f]"
            >
              Email Address
            </label>
            <input
              id="partner-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm focus:border-[#c9a55c] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="partner-topic"
              className="block text-xs font-semibold text-[#313d4f]"
            >
              Partnership Focus
            </label>
            <select
              id="partner-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] bg-white px-3.5 py-2 text-sm focus:border-[#c9a55c] focus:outline-none"
            >
              <option>Church / Ministry Partnership</option>
              <option>Philanthropic Grant / Foundation</option>
              <option>Leadership Training Support</option>
              <option>Community Relief Collaboration</option>
            </select>
          </div>
        </div>
        <div>
          <label
            htmlFor="partner-message"
            className="block text-xs font-semibold text-[#313d4f]"
          >
            How would you like to partner?
          </label>
          <textarea
            id="partner-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm focus:border-[#c9a55c] focus:outline-none"
            placeholder="Share a brief overview of your goals or inquiry."
          />
        </div>
        {error && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="min-h-11 w-full rounded-md bg-[#0b1d35] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16345c]"
        >
          Submit Partnership Inquiry
        </button>
      </form>
    </ModalContainer>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateInquiry({ name, email, topic, message });
    if (!check.valid) {
      setError(check.error ?? 'Please review your message.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <ModalContainer
      title="Contact & Prayer Requests"
      subtitle="We welcome your questions, fellowship inquiries, and prayer requests."
      onClose={onClose}
    >
      {submitted ? (
        <div className="py-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f6f3ee] text-[#b18b3f]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-serif text-xl font-semibold text-[#0b1d35]">
            Message Received
          </h3>
          <p className="mt-2 text-sm text-[#4c5767]">
            Thank you, {name}. Our team will respond promptly to {email}.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 min-h-10 rounded-md bg-[#0b1d35] px-6 py-2 text-sm font-semibold text-white"
          >
            Done
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid gap-3 rounded-xl bg-[#faf8f4] p-4 text-xs text-[#4c5767] sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#b18b3f]" aria-hidden="true" />
              <span>info@christheritage.org</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#b18b3f]" aria-hidden="true" />
              <span className="tabular-nums">+1 (800) 555-0190</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#b18b3f]" aria-hidden="true" />
              <span>104 Global Heritage Way</span>
            </div>
          </div>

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
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#313d4f]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 min-h-10 w-full rounded-md border border-[#dcd5c9] px-3.5 py-2 text-sm focus:border-[#c9a55c] focus:outline-none"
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
                <option>General Inquiry</option>
                <option>Prayer Request</option>
                <option>Ministry & Fellowship</option>
                <option>Media & Resources</option>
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
              className="min-h-11 w-full rounded-md bg-[#c9a55c] px-6 py-2.5 text-sm font-semibold text-[#0b1d35] transition-colors hover:bg-[#b89347]"
            >
              Send Message
            </button>
          </form>
        </div>
      )}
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
      subtitle="Explore sections, ministries, funding pathways, and resources."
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
          placeholder="Search vision, grants, ministries, events..."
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
