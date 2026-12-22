import { FormEvent, useState } from 'react';
import { Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { ModalKey } from '../data/siteContent';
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

  return (
    <footer
      id="contact"
      className="border-t border-[#c7a359]/60 bg-[#071424] text-slate-300"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1.1fr] lg:gap-12">
          {/* Column 1: Brand & Contact */}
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

            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-slate-400">
              {copy.footer.tagline}
            </p>

            <ul className="mt-6 space-y-2.5 text-[13px] text-slate-300">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#c9a55c]" aria-hidden="true" />
                <a
                  href="mailto:info@christheritage.org"
                  className="transition-colors hover:text-[#d6b672]"
                >
                  info@christheritage.org
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#c9a55c]" aria-hidden="true" />
                <a
                  href="tel:+18005550190"
                  className="tabular-nums transition-colors hover:text-[#d6b672]"
                >
                  +1 (800) 555-0190
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#c9a55c]" aria-hidden="true" />
                <span>104 Global Heritage Way</span>
              </li>
            </ul>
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
              onClick={() => onNavigateSection('funding')}
              className="w-fit text-left text-[13.5px] text-slate-300 transition-colors hover:text-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              {copy.footer.links.funding}
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('ministries')}
              className="w-fit text-left text-[13.5px] text-slate-300 transition-colors hover:text-[#d6b672] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              {copy.footer.links.ministries}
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

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('contact')}
                aria-label="Connect on Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-[#112743] hover:text-[#d6b672]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V10H7.5v3h2.8v8h3.2z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('contact')}
                aria-label="Connect on X"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-[#112743] hover:text-[#d6b672]"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.6L6.2 22H3.1l7.3-8.4L.8 2h6.4l4.5 6 5.2-6zm-1.1 18.2h1.7L6.3 3.7H4.5l13.3 16.5z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('contact')}
                aria-label="Connect on Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-[#112743] hover:text-[#d6b672]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('contact')}
                aria-label="Watch on YouTube"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-[#112743] hover:text-[#d6b672]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
                </svg>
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
