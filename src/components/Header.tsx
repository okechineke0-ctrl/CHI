import { useEffect, useRef, useState } from 'react';
import { Globe, Menu, Search, X } from 'lucide-react';
import { ModalKey } from '../data/siteContent';
import { LOCALE_OPTIONS, SiteCopy, SupportedLocale } from '../utils/i18n';
import { BrandLogo } from './Icons';

interface HeaderProps {
  copy: SiteCopy;
  locale: SupportedLocale;
  onLocaleChange: (locale: SupportedLocale) => void;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onOpenModal: (modal: ModalKey) => void;
}

export function Header({
  copy,
  locale,
  onLocaleChange,
  activeSection,
  onNavigateSection,
  onOpenModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const navItems: Array<
    | { id: string; label: string; kind: 'section' }
    | { id: string; label: string; kind: 'modal'; modal: ModalKey }
  > = [
    { id: 'home', label: copy.nav.home, kind: 'section' },
    { id: 'about', label: copy.nav.about, kind: 'section' },
    { id: 'vision-mission', label: copy.nav.visionMission, kind: 'section' },
    { id: 'funding', label: copy.nav.funding, kind: 'section' },
    { id: 'ministries', label: copy.nav.ministries, kind: 'modal', modal: 'ministries' },
    { id: 'contact', label: copy.nav.contact, kind: 'modal', modal: 'contact' },
  ];

  const handleNavClick = (item: (typeof navItems)[number]) => {
    setMobileMenuOpen(false);
    if (item.kind === 'section') {
      onNavigateSection(item.id);
    } else {
      onOpenModal(item.modal);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#ebe5db] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-2 px-4 sm:px-6 lg:gap-4 lg:px-6 xl:gap-6 xl:px-8">
        {/* Brand Lockup */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateSection('home');
          }}
          className="inline-flex h-11 shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359]"
          aria-label="Christ Heritage International Home"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Centered Desktop Navigation (visible from 1024px / lg and up) */}
        <nav
          aria-label="Primary navigation"
          className="hidden flex-1 items-center justify-center gap-3.5 lg:flex xl:gap-6"
        >
          {navItems.map((item) => {
            const isActive = item.kind === 'section' && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap text-[12.5px] leading-none font-medium tracking-[0.005em] transition-colors xl:text-[13.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359] ${
                  isActive
                    ? 'text-[#a88339]'
                    : 'text-[#2c384a] hover:text-[#0a1b30]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute right-0 bottom-2 left-0 h-[1px] bg-[#c7a359]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions Cluster */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2 xl:gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenModal('donate');
            }}
            className="hidden h-9 shrink-0 items-center justify-center rounded-md bg-[#c9a55c] px-3.5 text-[12.5px] leading-none font-semibold text-[#0b1d35] whitespace-nowrap transition-colors hover:bg-[#b89347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1d35] sm:inline-flex xl:h-10 xl:px-5 xl:text-[13px]"
          >
            {copy.nav.donateNow}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenModal('search');
            }}
            aria-label="Search site"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#313d4f] transition-colors hover:bg-[#f6f3ee] hover:text-[#0b1d35] xl:h-10 xl:w-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
          >
            <Search className="h-[17px] w-[17px] xl:h-[18px] xl:w-[18px]" aria-hidden="true" />
          </button>

          <div ref={langRef} className="relative flex items-center">
            <button
              type="button"
              onClick={() => setLangMenuOpen((open) => !open)}
              aria-label="Select language"
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#313d4f] transition-colors hover:bg-[#f6f3ee] hover:text-[#0b1d35] xl:h-10 xl:w-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
            >
              <Globe className="h-[17px] w-[17px] xl:h-[18px] xl:w-[18px]" aria-hidden="true" />
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                aria-label="Language options"
                className="absolute top-full right-0 mt-2 w-44 rounded-lg border border-[#e5dfd4] bg-white py-1.5 shadow-lg"
              >
                {LOCALE_OPTIONS.map((option) => {
                  const selected = option.code === locale;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        onLocaleChange(option.code);
                        setLangMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors ${
                        selected
                          ? 'bg-[#f6f3ee] font-semibold text-[#0b1d35]'
                          : 'text-[#4c5767] hover:bg-[#faf8f4] hover:text-[#0b1d35]'
                      }`}
                    >
                      <span>{option.nativeLabel}</span>
                      <span className="text-[11px] uppercase tracking-wider text-[#b18b3f]">
                        {option.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile / Tablet Hamburger Toggle (below 1024px / lg) */}
          <button
            type="button"
            onClick={() => {
              setLangMenuOpen(false);
              setMobileMenuOpen((open) => !open);
            }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#e6e1d7] text-[#0b1d35] transition-colors hover:bg-[#f6f3ee] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#ece7df] bg-white px-4 pt-3 pb-5 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1240px] flex-col space-y-1 sm:px-2">
            {navItems.map((item) => {
              const isActive = item.kind === 'section' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`flex min-h-11 w-full items-center justify-between rounded-md px-3.5 text-left text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#f6f3ee] text-[#b18b3f]'
                      : 'text-[#182433] hover:bg-[#faf8f4]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#c9a55c]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('donate');
              }}
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#c9a55c] px-5 py-2.5 text-sm font-semibold text-[#0b1d35] transition-colors hover:bg-[#b89347] sm:hidden"
            >
              {copy.nav.donateNow}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
