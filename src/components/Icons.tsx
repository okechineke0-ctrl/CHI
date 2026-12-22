import { LOGO_ASSET_PATH } from '../data/siteContent';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  customLogoUrl?: string | null;
}

/**
 * Renders the user-uploaded Christ Heritage International logo directly from
 * /assets/aistudio/grok_1797948166317_65e0f5ad.jpg.
 */
export function BrandLogo({ variant = 'header', customLogoUrl }: BrandLogoProps) {
  const src = customLogoUrl || LOGO_ASSET_PATH;

  if (variant === 'footer') {
    return (
      <div className="inline-flex items-center gap-3.5">
        <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-[#c9a55c]/40">
          <img
            src={src}
            alt="Christ Heritage International emblem"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-serif text-[16px] font-semibold tracking-[0.06em] text-white whitespace-nowrap">
            CHRIST HERITAGE
          </span>
          <span className="mt-1.5 text-[10px] font-medium tracking-[0.28em] text-[#c9a55c] whitespace-nowrap">
            INTERNATIONAL
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 xl:gap-3 shrink-0">
      <div className="flex h-9 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white sm:h-10 sm:w-12 xl:h-11 xl:w-14">
        <img
          src={src}
          alt="Christ Heritage International logo"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-serif text-[13.5px] font-semibold tracking-[0.04em] text-[#0b1d35] whitespace-nowrap sm:text-[14.5px] xl:text-[17px] xl:tracking-[0.05em]">
          CHRIST HERITAGE
        </span>
        <span className="mt-1 text-[8.5px] font-medium tracking-[0.24em] text-[#b18b3f] whitespace-nowrap sm:text-[9px] xl:text-[10px] xl:tracking-[0.28em]">
          INTERNATIONAL
        </span>
      </div>
    </div>
  );
}

export function VisionIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 6V11M32 45V50" stroke="#c9a55c" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 14L19 17M48 14L45 17" stroke="#c9a55c" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M8 28C14.5 18 22.8 13.5 32 13.5C41.2 13.5 49.5 18 56 28C49.5 38 41.2 42.5 32 42.5C22.8 42.5 14.5 38 8 28Z"
        stroke="#1b3a63"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="28" r="9.5" stroke="#1b3a63" strokeWidth="2" />
      <path d="M32 22.5V33.5M27.5 27.2H36.5" stroke="#c9a55c" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function MissionIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 14C18 11.5 25.5 12.5 32 17V44C25.5 39.8 18 39 10 41.5V14Z"
        stroke="#1b3a63"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M54 14C46 11.5 38.5 12.5 32 17V44C38.5 39.8 46 39 54 41.5V14Z"
        stroke="#1b3a63"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M6 19V46C15 43.2 24 43.8 32 47.5C40 43.8 49 43.2 58 46V19" stroke="#1b3a63" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 6V14.5M28.5 9.8H35.5" stroke="#c9a55c" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 21C20 20 24 20.5 27 22M16 27C20 26 24 26.5 27 28M48 21C44 20 40 20.5 37 22M48 27C44 26 40 26.5 37 28" stroke="#9aa5b4" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function DonationsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="29" cy="14" r="8" stroke="#c9a55c" strokeWidth="2" />
      <path d="M29 9.5V18.5M26.5 12.2C26.5 10.9 31.5 10.9 31.5 12.2C31.5 13.7 26.5 13.9 26.5 15.6C26.5 17 31.5 17 31.5 15.6" stroke="#c9a55c" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M8 29H15L22 25.5C23.5 24.8 25.2 25.2 26 26.4C26.8 27.6 26.1 29.2 24.7 29.9L20 32H29L35.5 28.5C37.1 27.6 39 28.3 39.6 29.9C40.1 31.2 39.4 32.7 38.1 33.4L27.5 39C25.7 40 23.5 40.2 21.5 39.6L14 37.5H8V29Z"
        stroke="#1b3a63"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="6" y="27" width="6" height="12" rx="1.5" stroke="#1b3a63" strokeWidth="2" />
    </svg>
  );
}

export function PartnershipsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="14" stroke="#1b3a63" strokeWidth="2" />
      <ellipse cx="24" cy="24" rx="6.5" ry="14" stroke="#1b3a63" strokeWidth="1.8" />
      <path d="M10.5 24H37.5" stroke="#1b3a63" strokeWidth="1.8" />
      <path d="M13 17H35M13 31H35" stroke="#1b3a63" strokeWidth="1.4" opacity="0.65" />
      <circle cx="15" cy="14" r="3" fill="#c9a55c" />
      <circle cx="34" cy="15" r="3" fill="#c9a55c" />
      <circle cx="24" cy="36" r="3" fill="#c9a55c" />
    </svg>
  );
}

export function GrantsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="11" y="7" width="26" height="34" rx="2.5" stroke="#1b3a63" strokeWidth="2" />
      <path d="M17 15H31M17 21H31M17 27H25" stroke="#1b3a63" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="30" cy="32" r="5" fill="#fffaf0" stroke="#c9a55c" strokeWidth="2" />
      <path d="M27.8 36.2L26.5 43L30 41L33.5 43L32.2 36.2" stroke="#c9a55c" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

/** Subtle architectural cross-shield crest linework on the right edge of the hero banner. */
export function HeroCrossWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="210" cy="210" r="192" stroke="#d6b672" strokeWidth="1.5" opacity="0.14" />
      <circle cx="210" cy="210" r="154" stroke="#d6b672" strokeWidth="1" opacity="0.12" />
      <path
        d="M210 38L332 96V214C332 292 279 354 210 384C141 354 88 292 88 214V96L210 38Z"
        stroke="#e5cea0"
        strokeWidth="2"
        opacity="0.16"
      />
      <path
        d="M192 92H228V166H294V202H228V316H192V202H126V166H192V92Z"
        stroke="#e5cea0"
        strokeWidth="2"
        opacity="0.16"
      />
    </svg>
  );
}
