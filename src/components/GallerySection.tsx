import { useEffect, useState } from 'react';
import { Camera, Expand, RotateCcw, Upload, X } from 'lucide-react';
import { DEMO_MEDIA_ASSETS } from '../data/siteContent';
import { deletePhoto, loadPhoto, savePhoto } from '../utils/photoStore';
import { validateImageFile } from '../utils/validation';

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
    caption: 'Gathered together in joyful worship and unity.',
    defaultUrl: DEMO_MEDIA_ASSETS.heroCongregation,
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-[center_22%]',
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
  replaceText: string;
  onInspect: (title: string, caption: string, src: string) => void;
}

function GalleryCard({ slot, replaceText, onInspect }: GalleryCardProps) {
  const [customUrl, setCustomUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    loadPhoto(slot.id).then((stored) => {
      if (active && stored) setCustomUrl(stored);
    });
    return () => {
      active = false;
    };
  }, [slot.id]);

  const activeSrc = customUrl || slot.defaultUrl;

  const handleFile = (file: File | null | undefined) => {
    if (!file) return;
    setError(null);
    const check = validateImageFile(file);
    if (!check.valid) {
      setError(check.error ?? 'Unable to load image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') {
        setError('Could not read the selected image.');
        return;
      }
      setCustomUrl(reader.result);
      await savePhoto(slot.id, reader.result);
    };
    reader.onerror = () => setError('Could not read the selected image.');
    reader.readAsDataURL(file);
  };

  const handleReset = async () => {
    setError(null);
    setCustomUrl(null);
    await deletePhoto(slot.id);
  };

  const inputId = `gallery-input-${slot.id}`;

  return (
    <figure
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#e9e2d5] bg-white shadow-[0_6px_22px_rgba(10,27,48,0.04)] transition-shadow duration-200 hover:shadow-[0_12px_30px_rgba(10,27,48,0.08)]"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        setIsDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFile(e.dataTransfer.files?.[0]);
      }}
    >
      <input
        id={inputId}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
        className="sr-only"
        aria-label={`Upload photo for ${slot.title}`}
      />

      <div
        className={`relative ${slot.aspectClass} w-full overflow-hidden bg-[#f5f1e9] ${
          isDragging ? 'ring-2 ring-inset ring-[#c7a359]' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => onInspect(slot.title, slot.caption, activeSrc)}
          className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#c7a359]"
          aria-label={`View ${slot.title} full size`}
        >
          <img
            src={activeSrc}
            alt={slot.title}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${slot.objectPositionClass}`}
          />
        </button>

        {isDragging && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[#0a1b30]/70 text-white backdrop-blur-[2px]">
            <Upload className="h-5 w-5 text-[#d5b672]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wide">Drop photo to replace</span>
          </div>
        )}

        <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => onInspect(slot.title, slot.caption, activeSrc)}
            aria-label={`Enlarge ${slot.title}`}
            title="View photo"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0a1b30]/82 text-white backdrop-blur-xs transition-colors hover:bg-[#c7a359] hover:text-[#0a1b30]"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <label
            htmlFor={inputId}
            title={`${replaceText} ${slot.title}`}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-md bg-[#0a1b30]/82 px-2.5 text-[11px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-[#c7a359] hover:text-[#0a1b30]"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{replaceText}</span>
          </label>

          {customUrl && (
            <button
              type="button"
              onClick={handleReset}
              aria-label={`Reset ${slot.title}`}
              title="Restore default photo"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/92 text-[#0a1b30] backdrop-blur-xs transition-colors hover:bg-red-700 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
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
        {error && (
          <p role="alert" className="mt-2 text-xs font-medium text-red-700">
            {error}
          </p>
        )}
      </figcaption>
    </figure>
  );
}

interface GallerySectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  emptyHint: string;
  replaceText: string;
}

export function GallerySection({
  eyebrow,
  heading,
  subheading,
  emptyHint,
  replaceText,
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
              replaceText={replaceText}
              onInspect={(title, caption, src) => setSelected({ title, caption, src })}
            />
          ))}
        </div>

        <p className="mt-6 text-center text-[12px] text-[#737b87]">{emptyHint}</p>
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
