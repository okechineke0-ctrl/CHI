import { useEffect, useState } from 'react';
import { ArrowRight, Expand, Images, X } from 'lucide-react';
import { DEMO_MEDIA_ASSETS } from '../data/siteContent';

export interface GallerySlotConfig {
  id: string;
  title: string;
  caption: string;
  defaultUrl: string;
  aspectClass: string;
  objectPositionClass: string;
}

const GALLERY_SLOTS: GallerySlotConfig[] = [
  {
    id: 'gallery-1',
    title: 'Worship & Fellowship',
    caption: 'Gathered together in heartfelt worship and unity.',
    defaultUrl: DEMO_MEDIA_ASSETS.galleryWorship,
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-[center_20%]',
  },
  {
    id: 'gallery-2',
    title: 'Prayer & Intercession',
    caption: 'Seeking the face of God in fervent corporate prayer.',
    defaultUrl: DEMO_MEDIA_ASSETS.galleryPrayer,
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-[center_25%]',
  },
  {
    id: 'gallery-3',
    title: 'Children & Community Outreach',
    caption: 'Extending love and practical care to the next generation.',
    defaultUrl: DEMO_MEDIA_ASSETS.heritageCommunity,
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-[center_25%]',
  },
  {
    id: 'gallery-4',
    title: 'Ministry Fellowship',
    caption: 'Walking in unity, spiritual heritage, and mutual honour.',
    defaultUrl: DEMO_MEDIA_ASSETS.galleryFellowship,
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-[center_18%]',
  },
  {
    id: 'gallery-5',
    title: 'Care & Compassion',
    caption: 'Visiting families and sharing Christlike love (James 1:27).',
    defaultUrl: DEMO_MEDIA_ASSETS.galleryChildren,
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-[center_22%]',
  },
  {
    id: 'gallery-6',
    title: 'Preaching & Teaching',
    caption: 'Equipping believers through the Word and truth.',
    defaultUrl: DEMO_MEDIA_ASSETS.galleryPreaching,
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-[center_20%]',
  },
];

interface GalleryCardProps {
  slot: GallerySlotConfig;
  onInspect: (title: string, caption: string, src: string) => void;
}

function GalleryCard({ slot, onInspect }: GalleryCardProps) {
  return (
    <figure className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#e9e2d5] bg-white shadow-[0_6px_22px_rgba(10,27,48,0.04)] transition-shadow duration-200 hover:shadow-[0_12px_30px_rgba(10,27,48,0.08)]">
      <div className={`relative ${slot.aspectClass} w-full overflow-hidden bg-[#f5f1e9]`}>
        <button
          type="button"
          onClick={() => onInspect(slot.title, slot.caption, slot.defaultUrl)}
          className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c7a359]"
          aria-label={`View ${slot.title} full size`}
        >
          <img
            src={slot.defaultUrl}
            alt={slot.title}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${slot.objectPositionClass}`}
          />
          <span
            className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0a1b30]/75 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
            aria-hidden="true"
          >
            <Expand className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>

      <figcaption className="flex flex-1 flex-col justify-between px-4 py-3.5">
        <div>
          <h3 className="font-serif text-[16px] font-semibold text-[#0a1b30]">
            {slot.title}
          </h3>
          <p className="mt-1 text-[12.5px] leading-relaxed text-[#5c6573]">
            {slot.caption}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

interface GallerySectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  emptyHint?: string;
  replaceText?: string;
  onExplore?: () => void;
}

export function GallerySection({
  eyebrow,
  heading,
  subheading,
  onExplore,
}: GallerySectionProps) {
  const [selected, setSelected] = useState<{
    title: string;
    caption: string;
    src: string;
  } | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="gallery"
      className="scroll-mt-[72px] border-t border-[#eee8dc] bg-[#faf8f4] py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#a88339]">
            {eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.85rem,2.9vw,2.35rem)] leading-[1.18] font-semibold tracking-[-0.015em] text-[#0a1b30]">
            {heading}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#5c6573]">
            {subheading}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {GALLERY_SLOTS.map((slot) => (
            <GalleryCard
              key={slot.id}
              slot={slot}
              onInspect={(title, caption, src) => setSelected({ title, caption, src })}
            />
          ))}
        </div>

        {onExplore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-md bg-[#0a1b30] px-7 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_22px_rgba(10,27,48,0.16)] transition-all hover:bg-[#16345c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359]"
            >
              <Images className="h-4 w-4 text-[#d5b672]" aria-hidden="true" />
              <span>Explore</span>
              <ArrowRight
                className="h-4 w-4 text-[#d5b672] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071424]/88 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b1f38] shadow-2xl">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo view"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#071424]/75 text-white transition-colors hover:bg-[#c7a359] hover:text-[#0a1b30]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="flex max-h-[75vh] items-center justify-center bg-[#071424]">
              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            <div className="border-t border-white/10 px-6 py-4 text-white">
              <h3 className="font-serif text-lg font-semibold">{selected.title}</h3>
              <p className="mt-0.5 text-sm text-slate-300">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
