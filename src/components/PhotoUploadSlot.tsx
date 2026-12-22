import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react';
import { Camera, ImagePlus, Trash2, Upload } from 'lucide-react';
import { deletePhoto, loadPhoto, savePhoto } from '../utils/photoStore';
import { validateImageFile } from '../utils/validation';

interface PhotoUploadSlotProps {
  slotId: string;
  label: string;
  hint: string;
  uploadButtonText: string;
  replaceButtonText: string;
  removeButtonText: string;
  formatsHint: string;
  variant: 'hero' | 'heritage';
}

export function PhotoUploadSlot({
  slotId,
  label,
  hint,
  uploadButtonText,
  replaceButtonText,
  removeButtonText,
  formatsHint,
  variant,
}: PhotoUploadSlotProps) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const userTouchedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    loadPhoto(slotId).then((stored) => {
      if (!active || userTouchedRef.current) return;
      if (stored) setPhotoUrl(stored);
    });
    return () => {
      active = false;
    };
  }, [slotId]);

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
      userTouchedRef.current = true;
      setPhotoUrl(reader.result);
      await savePhoto(slotId, reader.result);
    };
    reader.onerror = () => {
      setError('Could not read the selected image. Please try another file.');
    };
    reader.readAsDataURL(file);
  };

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setIsDragging(false);
  };

  const handleRemove = async () => {
    userTouchedRef.current = true;
    setError(null);
    setPhotoUrl(null);
    await deletePhoto(slotId);
  };

  const openPicker = () => {
    inputRef.current?.click();
  };

  const isHero = variant === 'hero';
  const outerFrameClass = isHero
    ? 'rounded-2xl bg-[#0e233e]/80 p-2 ring-1 ring-[#d5b672]/30 shadow-[0_24px_60px_rgba(3,10,20,0.52)]'
    : 'rounded-2xl bg-white p-1.5 ring-1 ring-[#e4ddd0] shadow-[0_18px_46px_rgba(10,27,48,0.09)]';

  const innerSurfaceClass = isHero
    ? isDragging
      ? 'bg-gradient-to-br from-[#16365e] via-[#112a4a] to-[#0a1b30] ring-1 ring-[#d5b672]/70'
      : 'bg-gradient-to-br from-[#142c4c] via-[#0e213a] to-[#09182c] ring-1 ring-[#d5b672]/20'
    : isDragging
      ? 'bg-gradient-to-br from-[#f6f0e4] via-[#efe8da] to-[#e9e0cf] ring-1 ring-[#c7a359]'
      : 'bg-gradient-to-br from-[#faf8f3] via-[#f4efe6] to-[#ece5d8] ring-1 ring-[#dbd1c0]';

  return (
    <div className="w-full" data-testid={`photo-slot-${slotId}`}>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={onInputChange}
        className="sr-only"
        aria-label={`Upload image for ${label}`}
        data-testid={`photo-input-${slotId}`}
      />

      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={`relative aspect-[16/11] w-full overflow-hidden transition-colors ${outerFrameClass}`}
      >
        {photoUrl ? (
          <div className="group relative h-full w-full overflow-hidden rounded-[10px]">
            <img
              src={photoUrl}
              alt={label}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071424]/70 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100" />
            <div className="absolute right-3 bottom-3 flex items-center gap-2 opacity-95 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
              <button
                type="button"
                onClick={openPicker}
                aria-label={`${replaceButtonText} ${label}`}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0a1b30] shadow-md backdrop-blur-sm transition-colors hover:bg-[#c7a359] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359]"
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{replaceButtonText}</span>
              </button>
              <button
                type="button"
                onClick={handleRemove}
                aria-label={`${removeButtonText} ${label}`}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[#0a1b30]/90 px-3 py-1.5 text-xs font-medium text-white shadow-md backdrop-blur-sm transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{removeButtonText}</span>
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={openPicker}
            aria-label={`${uploadButtonText}: ${label}`}
            className={`group relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[10px] px-4 py-4 text-center transition-all sm:px-8 sm:py-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359] ${innerSurfaceClass}`}
          >
            {/* Subtle corner architectural framing marks */}
            <span
              className={`pointer-events-none absolute top-3.5 left-3.5 h-5 w-5 border-t border-l ${
                isHero ? 'border-[#d5b672]/40' : 'border-[#b89755]/45'
              }`}
              aria-hidden="true"
            />
            <span
              className={`pointer-events-none absolute top-3.5 right-3.5 h-5 w-5 border-t border-r ${
                isHero ? 'border-[#d5b672]/40' : 'border-[#b89755]/45'
              }`}
              aria-hidden="true"
            />
            <span
              className={`pointer-events-none absolute bottom-3.5 left-3.5 h-5 w-5 border-b border-l ${
                isHero ? 'border-[#d5b672]/40' : 'border-[#b89755]/45'
              }`}
              aria-hidden="true"
            />
            <span
              className={`pointer-events-none absolute right-3.5 bottom-3.5 h-5 w-5 border-r border-b ${
                isHero ? 'border-[#d5b672]/40' : 'border-[#b89755]/45'
              }`}
              aria-hidden="true"
            />

            <span
              className={`mb-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 transition-transform duration-200 group-hover:-translate-y-0.5 sm:mb-4 sm:h-13 sm:w-13 ${
                isHero
                  ? 'bg-[#1a3558]/80 text-[#d5b672] ring-[#d5b672]/35'
                  : 'bg-white/90 text-[#a88339] ring-[#c7a359]/35 shadow-sm'
              }`}
            >
              {isDragging ? (
                <Upload className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ImagePlus className="h-5 w-5" aria-hidden="true" />
              )}
            </span>

            <span
              className={`font-serif text-base font-medium tracking-[0.01em] sm:text-[21px] ${
                isHero ? 'text-[#f8f5ef]' : 'text-[#0a1b30]'
              }`}
            >
              {label}
            </span>

            <span
              className={`mt-1 max-w-[30ch] text-xs leading-relaxed sm:mt-2 sm:text-[13.5px] ${
                isHero ? 'text-slate-300/85' : 'text-[#5a6370]'
              }`}
            >
              {hint}
            </span>

            <span
              className={`mt-3 inline-flex shrink-0 items-center gap-2 rounded-md px-4 py-2 text-[12px] font-semibold tracking-[0.02em] transition-colors sm:mt-5 ${
                isHero
                  ? 'bg-[#c7a359] text-[#0a1b30] shadow-sm group-hover:bg-[#d5b672]'
                  : 'bg-[#0a1b30] text-white shadow-sm group-hover:bg-[#16345c]'
              }`}
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{uploadButtonText}</span>
            </span>

            <span
              className={`mt-2 text-[10.5px] tracking-[0.04em] sm:mt-2.5 sm:text-[11px] ${
                isHero ? 'text-slate-400/85' : 'text-[#737b87]'
              }`}
            >
              {formatsHint}
            </span>
          </button>
        )}
      </div>

      {error && (
        <p
          role="alert"
          className={`mt-2 text-xs font-medium ${
            isHero ? 'text-amber-300' : 'text-red-700'
          }`}
        >
          {error}
        </p>
      )}
    </div>
  );
}
