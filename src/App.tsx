import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  DonationsIcon,
  GrantsIcon,
  HeroCrossWatermark,
  MissionIcon,
  PartnershipsIcon,
  VisionIcon,
} from './components/Icons';
import { SiteModals } from './components/Modals';
import { PhotoUploadSlot } from './components/PhotoUploadSlot';
import { ModalKey } from './data/siteContent';
import { getCopy, SupportedLocale } from './utils/i18n';

const LOCALE_STORAGE_KEY = 'chi_locale';

function readInitialLocale(): SupportedLocale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'en' || saved === 'fr' || saved === 'es' || saved === 'pt') {
      return saved;
    }
  } catch {
    // Fallback to English if storage is unavailable.
  }
  return 'en';
}

export default function App() {
  const [locale, setLocale] = useState<SupportedLocale>(() => readInitialLocale());
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeModal, setActiveModal] = useState<ModalKey | null>(null);

  const copy = getCopy(locale);

  const handleLocaleChange = (nextLocale: SupportedLocale) => {
    setLocale(nextLocale);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors.
    }
  };

  const navigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const sectionIds = ['home', 'about', 'vision-mission', 'funding'];
    const handleScroll = () => {
      const marker = window.scrollY + 180;
      let current = 'home';
      for (const id of sectionIds) {
        const node = document.getElementById(id);
        if (node && node.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#182433]">
      <Header
        copy={copy}
        locale={locale}
        onLocaleChange={handleLocaleChange}
        activeSection={activeSection}
        onNavigateSection={navigateToSection}
        onOpenModal={setActiveModal}
      />

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-br from-[#08172a] via-[#0b1f38] to-[#0a1b30] py-14 text-white sm:py-16 lg:py-20"
        >
          {/* Subtle atmospheric radial light and architectural cross crest watermark */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_38%,rgba(30,66,116,0.5),transparent_56%)]"
            aria-hidden="true"
          />
          <HeroCrossWatermark className="pointer-events-none absolute -right-24 top-1/2 hidden h-[460px] w-[460px] -translate-y-1/2 lg:block xl:-right-8 xl:h-[520px] xl:w-[520px]" />

          <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div className="max-w-xl">
                <p className="text-[11px] font-medium tracking-[0.24em] text-[#d5b672]">
                  {copy.hero.eyebrow}
                </p>

                <h1 className="mt-4 font-serif text-[clamp(2.25rem,4.2vw,3.45rem)] leading-[1.07] font-semibold tracking-[-0.015em] text-white [text-wrap:balance]">
                  <span className="block">{copy.hero.titleLine1}</span>
                  <span className="block text-[#d5b672]">{copy.hero.titleAccent}</span>
                  <span className="block">{copy.hero.titleLine3}</span>
                </h1>

                <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.68] text-slate-200/85 sm:text-[16px]">
                  {copy.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveModal('donate')}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-gradient-to-b from-[#d1b069] to-[#c09b51] px-6 py-2.5 text-[13px] leading-none font-semibold text-[#0a1b30] shadow-md shadow-black/20 transition-all hover:from-[#dcc07f] hover:to-[#caa558] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359]"
                  >
                    <span>{copy.hero.primaryCta}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToSection('about')}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-white/15 bg-[#193355]/85 px-6 py-2.5 text-[13px] leading-none font-medium text-white/95 backdrop-blur-xs transition-colors hover:border-[#d5b672]/60 hover:bg-[#20406a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359]"
                  >
                    {copy.hero.secondaryCta}
                  </button>
                </div>
              </div>

              <div className="w-full">
                <PhotoUploadSlot
                  slotId="hero-congregation"
                  label={copy.hero.photoLabel}
                  hint={copy.hero.photoHint}
                  uploadButtonText={copy.photoSlot.uploadButton}
                  replaceButtonText={copy.photoSlot.replaceButton}
                  removeButtonText={copy.photoSlot.removeButton}
                  formatsHint={copy.photoSlot.formatsHint}
                  variant="hero"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Heritage & Purpose Section */}
        <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              <div>
                <div className="h-[2px] w-8 bg-[#c7a359]" aria-hidden="true" />

                <h2 className="mt-4 font-serif text-[clamp(1.85rem,2.9vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.015em] text-[#0a1b30] [text-wrap:balance]">
                  {copy.heritage.heading}
                </h2>

                <p className="mt-2 text-[14.5px] font-medium text-[#4a5565]">
                  {copy.heritage.subheading}
                </p>

                <div className="mt-6 space-y-4 text-[14.5px] leading-[1.74] text-[#4a5565]">
                  <p>{copy.heritage.paragraph1}</p>
                  <p>{copy.heritage.paragraph2}</p>
                  <p>{copy.heritage.paragraph3}</p>
                </div>

                <blockquote className="mt-7 max-w-[44ch] border-l border-[#c7a359] pl-4 font-serif text-[16.5px] leading-[1.58] italic text-[#182738] [text-wrap:balance]">
                  {copy.heritage.quote}
                </blockquote>
              </div>

              <div className="w-full">
                <PhotoUploadSlot
                  slotId="heritage-community"
                  label={copy.heritage.photoLabel}
                  hint={copy.heritage.photoHint}
                  uploadButtonText={copy.photoSlot.uploadButton}
                  replaceButtonText={copy.photoSlot.replaceButton}
                  removeButtonText={copy.photoSlot.removeButton}
                  formatsHint={copy.photoSlot.formatsHint}
                  variant="heritage"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section id="vision-mission" className="border-y border-[#eee8dc] bg-[#f5f1e9] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-[clamp(1.85rem,2.9vw,2.35rem)] leading-[1.18] font-semibold tracking-[-0.015em] text-[#0a1b30]">
                {copy.visionMission.heading}
              </h2>
              <p className="mt-2 text-[14.5px] text-[#5c6573]">
                {copy.visionMission.subheading}
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
              {/* Our Vision Card */}
              <article className="flex flex-col items-center rounded-xl border border-[#e9e2d5] bg-white px-7 py-10 text-center shadow-[0_14px_38px_rgba(10,27,48,0.06)] sm:px-10 sm:py-11">
                <VisionIcon className="h-14 w-16" />
                <span className="mt-4 h-[1.5px] w-7 bg-[#c7a359]/70" aria-hidden="true" />
                <h3 className="mt-3.5 font-serif text-[18px] font-semibold tracking-[0.08em] text-[#0a1b30]">
                  {copy.visionMission.visionTitle}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.68] text-[#4a5565] [text-wrap:balance]">
                  {copy.visionMission.visionStatement}
                </p>
                <ul className="mx-auto mt-5 w-full max-w-[340px] space-y-2 text-left text-[13.5px] leading-relaxed text-[#5c6573]">
                  {copy.visionMission.visionBullets.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c7a359]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Our Mission Card */}
              <article className="flex flex-col items-center rounded-xl border border-[#e9e2d5] bg-white px-7 py-10 text-center shadow-[0_14px_38px_rgba(10,27,48,0.06)] sm:px-10 sm:py-11">
                <MissionIcon className="h-14 w-16" />
                <span className="mt-4 h-[1.5px] w-7 bg-[#c7a359]/70" aria-hidden="true" />
                <h3 className="mt-3.5 font-serif text-[18px] font-semibold tracking-[0.08em] text-[#0a1b30]">
                  {copy.visionMission.missionTitle}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[14.5px] leading-[1.68] text-[#4a5565] [text-wrap:balance]">
                  {copy.visionMission.missionStatement}
                </p>
                <ul className="mx-auto mt-5 w-full max-w-[340px] space-y-2 text-left text-[13.5px] leading-relaxed text-[#5c6573]">
                  {copy.visionMission.missionBullets.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c7a359]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* How We Get Funded Section */}
        <section id="funding" className="bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-[clamp(1.85rem,2.9vw,2.35rem)] leading-[1.18] font-semibold tracking-[-0.015em] text-[#0a1b30]">
                {copy.funding.heading}
              </h2>
              <p className="mt-2 text-[14.5px] text-[#5c6573]">
                {copy.funding.subheading}
              </p>
            </div>

            <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3 lg:gap-6">
              {/* Donations Card */}
              <button
                type="button"
                onClick={() => setActiveModal('donate')}
                className="group flex h-full flex-col rounded-xl border border-[#e5dfd4] bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c9a55c] hover:shadow-[0_10px_28px_rgba(11,29,53,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
              >
                <div className="flex flex-1 items-start gap-3.5">
                  <DonationsIcon className="h-11 w-11 shrink-0" />
                  <div className="flex h-full flex-col">
                    <h3 className="font-serif text-[18px] font-semibold text-[#0b1d35] transition-colors group-hover:text-[#b18b3f]">
                      {copy.funding.donationsTitle}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5b6472]">
                      {copy.funding.donationsBody}
                    </p>
                    <p className="mt-auto flex items-center gap-2 pt-3 text-xs font-medium text-[#4c5767]">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a55c]"
                        aria-hidden="true"
                      />
                      <span>{copy.funding.donationsNote}</span>
                    </p>
                  </div>
                </div>
              </button>

              {/* Partnerships Card */}
              <button
                type="button"
                onClick={() => setActiveModal('partner')}
                className="group flex h-full flex-col rounded-xl border border-[#e5dfd4] bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c9a55c] hover:shadow-[0_10px_28px_rgba(11,29,53,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
              >
                <div className="flex flex-1 items-start gap-3.5">
                  <PartnershipsIcon className="h-11 w-11 shrink-0" />
                  <div className="flex h-full flex-col">
                    <h3 className="font-serif text-[18px] font-semibold text-[#0b1d35] transition-colors group-hover:text-[#b18b3f]">
                      {copy.funding.partnershipsTitle}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5b6472]">
                      {copy.funding.partnershipsBody}
                    </p>
                    <p className="mt-auto flex items-center gap-2 pt-3 text-xs font-medium text-[#4c5767]">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a55c]"
                        aria-hidden="true"
                      />
                      <span>{copy.funding.partnershipsNote}</span>
                    </p>
                  </div>
                </div>
              </button>

              {/* Grants Card */}
              <button
                type="button"
                onClick={() => setActiveModal('partner')}
                className="group flex h-full flex-col rounded-xl border border-[#e5dfd4] bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c9a55c] hover:shadow-[0_10px_28px_rgba(11,29,53,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a55c]"
              >
                <div className="flex flex-1 items-start gap-3.5">
                  <GrantsIcon className="h-11 w-11 shrink-0" />
                  <div className="flex h-full flex-col">
                    <h3 className="font-serif text-[18px] font-semibold text-[#0b1d35] transition-colors group-hover:text-[#b18b3f]">
                      {copy.funding.grantsTitle}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5b6472]">
                      {copy.funding.grantsBody}
                    </p>
                    <p className="mt-auto flex items-center gap-2 pt-3 text-xs font-medium text-[#4c5767]">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a55c]"
                        aria-hidden="true"
                      />
                      <span>{copy.funding.grantsNote}</span>
                    </p>
                  </div>
                </div>
              </button>
            </div>

            {/* Navy Partnership Call-to-Action Bar */}
            <div className="mt-9 flex flex-col items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-[#0a1b30] via-[#0e223d] to-[#0b1f38] px-6 py-5 text-center shadow-[0_14px_34px_rgba(7,20,36,0.16)] ring-1 ring-[#c7a359]/20 sm:flex-row sm:px-9 sm:py-6 sm:text-left">
              <p className="font-serif text-[clamp(1.12rem,1.9vw,1.35rem)] font-medium tracking-[0.005em] text-white">
                {copy.funding.bannerText}
              </p>
              <button
                type="button"
                onClick={() => setActiveModal('partner')}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-md bg-gradient-to-b from-[#d1b069] to-[#c09b51] px-6 py-2 text-[13px] leading-none font-semibold text-[#0a1b30] whitespace-nowrap shadow-sm transition-all hover:from-[#dcc07f] hover:to-[#caa558] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359]"
              >
                {copy.funding.bannerCta}
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer
        copy={copy}
        onNavigateSection={navigateToSection}
        onOpenModal={setActiveModal}
      />

      <SiteModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onNavigateSection={navigateToSection}
        onOpenModal={setActiveModal}
      />
    </div>
  );
}
