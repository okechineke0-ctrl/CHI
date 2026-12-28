import { FormEvent, useState } from 'react';
import { CheckCircle2, Copy, Landmark, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ModalKey, ORGANIZATION_INFO } from '../data/siteContent';
import { SiteCopy } from '../utils/i18n';
import { validateEmail } from '../utils/validation';
import { BrandLogo } from './Icons';

interface FooterProps {
  copy: SiteCopy;
  onNavigateSection: (sectionId: string) => void;
  onOpenModal: (modal: ModalKey) => void;
}

const NEWSLETTER_KEY = 'chi_newsletter_email';

function readSavedNewsletter(): string | null {
  try {
    return localStorage.getItem(NEWSLETTER_KEY);
  } catch {
    return null;
  }
}

export function Footer({ copy, onNavigateSection, onOpenModal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copiedBankId, setCopiedBankId] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    readSavedNewsletter()
  );

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const check = validateEmail(email);
    if (!check.valid) {
      setError(check.error ?? 'Please enter a valid email address.');
      return;
    }
    const clean = email.trim();
    setError(null);
    setSubscribedEmail(clean);
    setEmail('');
    try {
      localStorage.setItem(NEWSLETTER_KEY, clean);
    } catch {
      // Ignore storage failures.
    }
  };

  const handleCopyAccount = async (id: string, accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedBankId(id);
      window.setTimeout(() => setCopiedBankId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Ignore clipboard failures.
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#c7a359]/60 bg-[#071424] text-slate-300"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.55fr_1.1fr] lg:gap-12">
          {/* Column 1: Brand & Contact Details */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('home');
              }}
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a55c]"
            >
              <BrandLogo variant="footer" />
            </a>

            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-slate-400">
              {copy.footer.tagline}
            </p>

            <ul className="mt-6 space-y-2.5 text-[13px] text-slate-300">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#c9a55c]" aria-hidden="true" />
                <a
                  href={ORGANIZATION_INFO.phoneHref}
                  className="tabular-nums transition-colors hover:text-[#d6b672]"
                >
                  {ORGANIZATION_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#c9a55c]" aria-hidden="true" />
                <a
                  href={ORGANIZATION_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-[#d6b672]"
                >
                  WhatsApp: {ORGANIZATION_INFO.whatsappDisplay}
                </a>
              </li>

              <li className="flex items-start gap-2.5 pt-1">
                <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a55c]" aria-hidden="true" />
                <div className="space-y-2">
                  {ORGANIZATION_INFO.bankAccounts.map((acct) => (
                    <div key={acct.id} className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="tabular-nums">
                        {acct.bankName}: {acct.accountNumber}{' '}
                        <span className="text-slate-400">({acct.accountName})</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyAccount(acct.id, acct.accountNumber)}
                        aria-label={`Copy ${acct.bankName} account number`}
                        className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-[#d6b672] transition-colors hover:bg-[#112743]"
                      >
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>{copiedBankId === acct.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-2.5 pt-1">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a55c]" aria-hidden="true" />
                <span>
                  Spiritual Covering: {ORGANIZATION_INFO.spiritualCoveringFull}
                </span>
              </li>
            </ul>

            {/* Social / Follow Us */}
            <div className="mt-5 border-t border-white/10 pt-4 text-[12.5px] leading-relaxed text-slate-300">
              <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#c9a55c] uppercase">
                Follow Us
              </p>
              <p className="mt-1.5">
                Facebook Page:{' '}
                <span className="text-white">{ORGANIZATION_INFO.socials.facebookPage}</span>
              </p>
              <p className="mt-0.5">
                Facebook Account:{' '}
                <span className="text-white">{ORGANIZATION_INFO.socials.facebookAccount}</span>
              </p>
              <p className="mt-0.5">
                Instagram:{' '}
                <a
                  href={ORGANIZATION_INFO.socials.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-[#c9a55c]/50 underline-offset-2 transition-colors hover:text-[#d6b672]"
                >
                  {ORGANIZATION_INFO.socials.instagramHandle}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <nav aria-label="Footer navigation" className="flex flex-col space-y-2.5 lg:pt-1">
            <button
              type="button"
              onClick={() => onNavigateSection('about')}
              className="w-fit text-left text-[13.5px] text-slate-300 transition-colors hover:text-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              {copy.footer.links.about}
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('vision-mission')}
              className="w-fit text-left text-[13.5px] text-slate-300 transition-colors hover:text-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              {copy.footer.links.visionMission}
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('partnership')}
              className="w-fit text-left text-[13.5px] text-slate-300 transition-colors hover:text-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              {copy.footer.links.ministries}
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('gallery')}
              className="w-fit text-left text-[13.5px] text-slate-300 transition-colors hover:text-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              {copy.footer.links.gallery}
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('funding')}
              className="w-fit text-left text-[13.5px] text-slate-300 transition-colors hover:text-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              {copy.footer.links.funding}
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('events')}
              className="w-fit text-left text-[13.5px] text-slate-300 transition-colors hover:text-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              {copy.footer.links.events}
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('resources')}
              className="w-fit text-left text-[13.5px] text-slate-300 transition-colors hover:text-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              {copy.footer.links.resources}
            </button>
          </nav>

          {/* Column 3: Newsletter & Legal */}
          <div className="lg:pt-1">
            <h3 className="font-serif text-[17px] font-semibold text-white">
              {copy.footer.newsletterTitle}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">
              {copy.footer.newsletterBody}
            </p>

            {subscribedEmail ? (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-md border border-[#c9a55c]/40 bg-[#112743] px-3.5 py-3 text-[13px] text-slate-200"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#d6b672]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-white">{copy.footer.subscribedMessage}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{subscribedEmail}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-4">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={copy.footer.emailPlaceholder}
                    className="min-h-10 flex-1 rounded-md border border-[#243d61] bg-[#10243f] px-3.5 py-2 text-[13.5px] text-white placeholder:text-slate-400 focus:border-[#c9a55c] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-10 shrink-0 rounded-md bg-[#c9a55c] px-5 py-2 text-[13px] font-semibold text-[#081629] transition-colors hover:bg-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
                  >
                    {copy.footer.subscribe}
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-2 text-xs text-amber-300">
                    {error}
                  </p>
                )}
              </form>
            )}

            {/* Direct Connection Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <a
                href={ORGANIZATION_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#243d61] px-3 py-1.5 transition-colors hover:border-[#c9a55c] hover:text-[#d6b672]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#c9a55c]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenModal('contact')}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#243d61] px-3 py-1.5 transition-colors hover:border-[#c9a55c] hover:text-[#d6b672]"
              >
                <Phone className="h-3.5 w-3.5 text-[#c9a55c]" aria-hidden="true" />
                <span>Contact & Prayer</span>
              </button>
            </div>

            <div className="mt-5 text-[11.5px] leading-relaxed text-slate-400">
              <p>{copy.footer.copyright}</p>
              <div className="mt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenModal('privacy')}
                  className="transition-colors hover:text-[#d6b672]"
                >
                  {copy.footer.privacy}
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onOpenModal('terms')}
                  className="transition-colors hover:text-[#d6b672]"
                >
                  {copy.footer.terms}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
