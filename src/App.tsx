import { useEffect, useState } from 'react';
import { ArrowRight, Copy, Landmark, MessageCircle, Phone } from 'lucide-react';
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
import { PartnershipForm } from './components/PartnershipForm';
import { PhotoUploadSlot } from './components/PhotoUploadSlot';
import {
  DEMO_MEDIA_ASSETS,
  ModalKey,
  ORGANIZATION_INFO,
  PARTNER_GROUPS,
  PARTNERSHIP_AREAS,
} from './data/siteContent';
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
  const [copiedAccount, setCopiedAccount] = useState(false);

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

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(ORGANIZATION_INFO.bankAccount.accountNumber);
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  };

  useEffect(() => {
    const sectionIds = ['home', 'about', 'vision-mission', 'partnership', 'funding'];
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
          className="relative overflow-hidden bg-gradient-to-br from-[#08172a] via-[#0b1f38] to-[#0a1b30] pt-6 pb-9 text-white sm:py-14 lg:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_38%,rgba(30,66,116,0.5),transparent_56%)]"
            aria-hidden="true"
          />
          <HeroCrossWatermark className="pointer-events-none absolute -right-24 top-1/2 hidden h-[460px] w-[460px] -translate-y-1/2 lg:block xl:-right-8 xl:h-[520px] xl:w-[520px]" />

          <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div className="max-w-xl">
                <p className="text-[10.5px] font-medium tracking-[0.2em] text-[#d5b672] sm:text-[11px] sm:tracking-[0.22em]">
                  {copy.hero.eyebrow}
                </p>

                <h1 className="mt-2.5 font-serif text-[clamp(2.1rem,4.2vw,3.45rem)] leading-[1.06] font-semibold tracking-[-0.015em] text-white [text-wrap:balance] sm:mt-4">
                  <span className="block">{copy.hero.titleLine1}</span>
                  <span className="block text-[#d5b672]">{copy.hero.titleAccent}</span>
                  <span className="block">{copy.hero.titleLine3}</span>
                </h1>

                <p className="mt-3.5 max-w-[46ch] text-[14.5px] leading-[1.62] text-slate-200/85 sm:mt-5 sm:text-[16px] sm:leading-[1.68]">
                  {copy.hero.subtitle}
                </p>

                <div className="mt-5 flex flex-col items-stretch gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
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
                  defaultPhotoUrl={DEMO_MEDIA_ASSETS.heroCongregation}
                  replaceButtonText={copy.photoSlot.replaceButton}
                  variant="hero"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Heritage & Purpose Section */}
        <section id="about" className="scroll-mt-[72px] bg-white py-11 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div>
                <div className="h-[2px] w-8 bg-[#c7a359]" aria-hidden="true" />

                <h2 className="mt-3.5 font-serif text-[clamp(1.8rem,2.9vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.015em] text-[#0a1b30] [text-wrap:balance]">
                  {copy.heritage.heading}
                </h2>

                <p className="mt-1.5 text-[14.5px] font-medium text-[#4a5565]">
                  {copy.heritage.subheading}
                </p>

                <div className="mt-5 space-y-3.5 text-[14.5px] leading-[1.72] text-[#4a5565]">
                  <p>{copy.heritage.paragraph1}</p>
                  <p>{copy.heritage.paragraph2}</p>
                  <p>{copy.heritage.paragraph3}</p>
                </div>

                <blockquote className="mt-6 max-w-[50ch] border-l border-[#c7a359] pl-4 font-serif text-[15.5px] leading-[1.6] italic text-[#182738] sm:text-[16px]">
                  {copy.heritage.quote}
                </blockquote>
              </div>

              <div className="w-full">
                <PhotoUploadSlot
                  slotId="heritage-community"
                  label={copy.heritage.photoLabel}
                  defaultPhotoUrl={DEMO_MEDIA_ASSETS.heritageCommunity}
                  replaceButtonText={copy.photoSlot.replaceButton}
                  variant="heritage"
                />
              </div>
            </div>

            {/* Institutional Leadership & Spiritual Covering Portrait Cards */}
            <div className="mt-10 border-t border-[#e9e2d5] pt-8 sm:mt-12 sm:pt-10">
              <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
                {/* Visioner Portrait Card — Pastor Sa'amo Shagbaor James */}
                <article className="flex items-start gap-4 rounded-2xl border border-[#ece5d8] bg-[#faf8f4] p-4 shadow-[0_8px_24px_rgba(10,27,48,0.04)] sm:gap-5 sm:p-5">
                  <div className="w-[100px] shrink-0 sm:w-[126px]">
                    <PhotoUploadSlot
                      slotId="leader-visioner"
                      label={copy.heritage.visionerName}
                      defaultPhotoUrl={DEMO_MEDIA_ASSETS.visionerPortrait}
                      replaceButtonText={copy.photoSlot.replaceButton}
                      variant="portrait"
                    />
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-[#a88339] sm:text-[10.5px]">
                      {copy.heritage.visionerLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[18px] leading-snug font-semibold text-[#0a1b30] sm:text-[20px]">
                      {copy.heritage.visionerName}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-[#5c6573] sm:text-[13px]">
                      {copy.heritage.visionerMeta}
                    </p>
                  </div>
                </article>

                {/* Spiritual Father & Mentor Portrait Card — Pastor John Wanda */}
                <article className="flex items-start gap-4 rounded-2xl border border-[#ece5d8] bg-[#faf8f4] p-4 shadow-[0_8px_24px_rgba(10,27,48,0.04)] sm:gap-5 sm:p-5">
                  <div className="w-[100px] shrink-0 sm:w-[126px]">
                    <PhotoUploadSlot
                      slotId="leader-mentor"
                      label={copy.heritage.spiritualFatherName}
                      defaultPhotoUrl={DEMO_MEDIA_ASSETS.mentorPortrait}
                      replaceButtonText={copy.photoSlot.replaceButton}
                      variant="portrait"
                    />
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-[#a88339] sm:text-[10.5px]">
                      {copy.heritage.spiritualFatherLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[18px] leading-snug font-semibold text-[#0a1b30] sm:text-[20px]">
                      {copy.heritage.spiritualFatherName}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-[#5c6573] sm:text-[13px]">
                      {copy.heritage.spiritualFatherMeta}
                    </p>
                  </div>
                </article>
              </div>
              <p className="mt-3.5 text-center text-[11.5px] text-[#737b87]">
                Representative photographs shown — select the camera icon on any image to upload your official photograph.
              </p>
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section
          id="vision-mission"
          className="scroll-mt-[72px] border-y border-[#eee8dc] bg-[#f5f1e9] py-11 sm:py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-[clamp(1.85rem,2.9vw,2.35rem)] leading-[1.18] font-semibold tracking-[-0.015em] text-[#0a1b30]">
                {copy.visionMission.heading}
              </h2>
              <p className="mt-2 text-[14.5px] text-[#5c6573]">
                {copy.visionMission.subheading}
              </p>
            </div>

            <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:gap-8">
              {/* Our Vision Card */}
              <article className="flex h-full flex-col items-center rounded-xl border border-[#e9e2d5] bg-white px-7 py-10 text-center shadow-[0_14px_38px_rgba(10,27,48,0.06)] sm:px-10 sm:py-11">
                <VisionIcon className="h-14 w-16" />
                <span className="mt-4 h-[1.5px] w-7 bg-[#c7a359]/70" aria-hidden="true" />
                <h3 className="mt-3.5 font-serif text-[18px] font-semibold tracking-[0.08em] text-[#0a1b30]">
                  {copy.visionMission.visionTitle}
                </h3>
                <p className="mt-2 text-[11.5px] font-medium tracking-[0.06em] text-[#a88339]">
                  {copy.visionMission.visionScriptures}
                </p>
                <p className="mt-3.5 max-w-[48ch] text-[14.5px] leading-[1.7] text-[#4a5565] [text-wrap:balance]">
                  {copy.visionMission.visionStatement}
                </p>
                <ul className="mx-auto mt-6 w-full max-w-[390px] space-y-2.5 text-left text-[13.5px] leading-relaxed text-[#5c6573]">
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
              <article className="flex h-full flex-col items-center rounded-xl border border-[#e9e2d5] bg-white px-7 py-10 text-center shadow-[0_14px_38px_rgba(10,27,48,0.06)] sm:px-10 sm:py-11">
                <MissionIcon className="h-14 w-16" />
                <span className="mt-4 h-[1.5px] w-7 bg-[#c7a359]/70" aria-hidden="true" />
                <h3 className="mt-3.5 font-serif text-[18px] font-semibold tracking-[0.08em] text-[#0a1b30]">
                  {copy.visionMission.missionTitle}
                </h3>
                <p className="mt-2 text-[11.5px] font-medium tracking-[0.06em] text-[#a88339]">
                  {copy.visionMission.missionScriptures}
                </p>
                <p className="mt-3.5 max-w-[48ch] text-[14.5px] leading-[1.7] text-[#4a5565] [text-wrap:balance]">
                  {copy.visionMission.missionStatement}
                </p>
                <ul className="mx-auto mt-6 w-full max-w-[390px] space-y-2.5 text-left text-[13.5px] leading-relaxed text-[#5c6573]">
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

            {/* Living as Christlike — James 1:27 Feature Statement */}
            <div className="mx-auto mt-10 max-w-3xl border-t border-[#ddd4c3] pt-8 text-center">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#a88339]">
                {copy.visionMission.christlikeLabel}
              </p>
              <blockquote className="mt-3 font-serif text-[clamp(1.08rem,1.8vw,1.25rem)] leading-[1.6] italic text-[#182738] [text-wrap:balance]">
                {copy.visionMission.christlikeQuote}
              </blockquote>
            </div>
          </div>
        </section>

        {/* What We Do & Partnership Section */}
        <section id="partnership" className="scroll-mt-[72px] bg-white py-11 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#a88339]">
                {copy.partnership.whatWeDoLabel}
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.85rem,2.9vw,2.35rem)] leading-[1.18] font-semibold tracking-[-0.015em] text-[#0a1b30]">
                {copy.partnership.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.72] text-[#4a5565] [text-wrap:balance]">
                {copy.partnership.whatWeDoBody}
              </p>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              {/* Left: Who We Partner With & Areas of Partnership */}
              <div className="space-y-8">
                <div className="border-t border-[#e9e2d5] pt-6">
                  <h3 className="font-serif text-[20px] font-semibold text-[#0a1b30]">
                    {copy.partnership.whoTitle}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-[#4a5565]">
                    {PARTNER_GROUPS.map((group) => (
                      <li key={group} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c7a359]"
                          aria-hidden="true"
                        />
                        <span>{group}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#e9e2d5] pt-6">
                  <h3 className="font-serif text-[20px] font-semibold text-[#0a1b30]">
                    {copy.partnership.areasTitle}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-[#4a5565]">
                    {PARTNERSHIP_AREAS.map((area) => (
                      <li key={area} className="flex items-start gap-2.5">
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

              {/* Right: Express How You Would Like to Partner Form */}
              <div className="rounded-2xl border border-[#e9e2d5] bg-[#faf8f4] p-6 shadow-[0_12px_32px_rgba(10,27,48,0.05)] sm:p-8">
                <h3 className="font-serif text-[21px] font-semibold text-[#0a1b30]">
                  {copy.partnership.formTitle}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5c6573]">
                  {copy.partnership.formSubtitle}
                </p>
                <div className="mt-5">
                  <PartnershipForm source="partnership" compact />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How We Are Funded & Financial Partnership Section */}
        <section
          id="funding"
          className="scroll-mt-[72px] border-t border-[#eee8dc] bg-[#f5f1e9]/60 py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-serif text-[clamp(1.85rem,2.9vw,2.35rem)] leading-[1.18] font-semibold tracking-[-0.015em] text-[#0a1b30]">
                {copy.funding.heading}
              </h2>
              <p className="mt-2 text-[14.5px] font-medium text-[#a88339]">
                {copy.funding.subheading}
              </p>
              <p className="mt-4 text-[14.5px] leading-[1.72] text-[#4a5565] [text-wrap:balance]">
                {copy.funding.identityLead}
              </p>
            </div>

            <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3 lg:gap-6">
              {/* Gifts & Donations Card */}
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
                    <p className="mt-auto flex items-center gap-2 pt-3 text-xs font-medium text-[#4c5767] tabular-nums">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a55c]"
                        aria-hidden="true"
                      />
                      <span>{copy.funding.donationsNote}</span>
                    </p>
                  </div>
                </div>
              </button>

              {/* Faith Partnerships Card */}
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

              {/* Material & Outreach Support Card */}
              <button
                type="button"
                onClick={() => setActiveModal('events')}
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

            {/* Navy Financial Partnership & Official Bank Account Card */}
            <div className="mt-9 rounded-2xl bg-gradient-to-r from-[#0a1b30] via-[#0e223d] to-[#0b1f38] p-6 text-white shadow-[0_16px_38px_rgba(7,20,36,0.18)] ring-1 ring-[#c7a359]/25 sm:p-9">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d5b672]">
                    {copy.funding.financialPromiseLabel}
                  </p>
                  <blockquote className="mt-2.5 font-serif text-[clamp(1.2rem,2.1vw,1.5rem)] leading-[1.45] text-white [text-wrap:balance]">
                    {copy.funding.financialPromiseQuote}
                  </blockquote>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-200">
                    <a
                      href={ORGANIZATION_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-[#d5b672]"
                    >
                      <Phone className="h-4 w-4 text-[#d5b672]" aria-hidden="true" />
                      <span>Phone: {ORGANIZATION_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={ORGANIZATION_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-[#d5b672]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#d5b672]" aria-hidden="true" />
                      <span>WhatsApp: {ORGANIZATION_INFO.whatsappDisplay}</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-[#c7a359]/30 bg-[#081629]/70 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-[#d5b672]">
                    <Landmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>FINANCIAL CONTRIBUTIONS</span>
                  </div>

                  <dl className="mt-3.5 space-y-2.5 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2">
                      <dt className="text-xs text-slate-400">Account Name</dt>
                      <dd className="font-serif text-[16px] font-semibold text-white">
                        {ORGANIZATION_INFO.bankAccount.accountName}
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2">
                      <dt className="text-xs text-slate-400">Bank Name</dt>
                      <dd className="font-serif text-[16px] font-semibold text-white">
                        {ORGANIZATION_INFO.bankAccount.bankName}
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <dt className="text-xs text-slate-400">Bank A/C</dt>
                      <dd className="flex items-center gap-2.5">
                        <span className="font-serif text-[20px] font-semibold tracking-wider text-[#d5b672] tabular-nums">
                          {ORGANIZATION_INFO.bankAccount.accountNumber}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyAccount}
                          className="inline-flex min-h-8 items-center gap-1 rounded-md border border-[#d5b672]/40 bg-[#193355] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:border-[#d5b672] hover:bg-[#20406a]"
                        >
                          <Copy className="h-3 w-3 text-[#d5b672]" aria-hidden="true" />
                          <span>{copiedAccount ? 'Copied' : 'Copy'}</span>
                        </button>
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setActiveModal('donate')}
                    className="mt-5 inline-flex min-h-10 w-full items-center justify-center rounded-md bg-gradient-to-b from-[#d1b069] to-[#c09b51] px-5 py-2 text-[13px] font-semibold text-[#0a1b30] transition-all hover:from-[#dcc07f] hover:to-[#caa558] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359]"
                  >
                    {copy.funding.bannerCta}
                  </button>
                </div>
              </div>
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
