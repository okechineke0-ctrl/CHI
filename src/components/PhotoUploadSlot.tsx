import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react';
import { Camera, RotateCcw, Upload } from 'lucide-react';
import { deletePhoto, loadPhoto, savePhoto } from '../utils/photoStore';
import { validateImageFile } from '../utils/validation';

interface PhotoUploadSlotProps {
  slotId: string;
  label: string;
  defaultPhotoUrl: string;
  replaceButtonText?: string;
  resetButtonText?: string;
  variant: 'hero' | 'heritage' | 'portrait';
}

export function PhotoUploadSlot({
  slotId,
  label,
  defaultPhotoUrl,
  replaceButtonText = 'Replace Photo',
  resetButtonText = 'Reset',
  variant,
}: PhotoUploadSlotProps) {
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const userTouchedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    loadPhoto(slotId).then((stored) => {
      if (!active || userTouchedRef.current) return;
      if (stored) setCustomPhotoUrl(stored);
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
      setCustomPhotoUrl(reader.result);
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

  const handleReset = async () => {
    userTouchedRef.current = true;
    setError(null);
    setCustomPhotoUrl(null);
    await deletePhoto(slotId);
  };

  const openPicker = () => {
    inputRef.current?.click();
  };

  const activeSrc = customPhotoUrl || defaultPhotoUrl;
  const isHero = variant === 'hero';
  const isPortrait = variant === 'portrait';

  const frameClass = isHero
    ? 'aspect-[16/10] w-full rounded-2xl bg-[#0e233e]/80 p-1.5 ring-1 ring-[#d5b672]/35 shadow-[0_24px_56px_rgba(3,10,20,0.52)] sm:p-2'
    : isPortrait
      ? 'aspect-[4/5] w-full rounded-xl bg-white p-1 ring-1 ring-[#dfd7c8] shadow-[0_10px_26px_rgba(10,27,48,0.08)]'
      : 'aspect-[16/11] w-full rounded-2xl bg-white p-1.5 ring-1 ring-[#e4ddd0] shadow-[0_18px_46px_rgba(10,27,48,0.09)]';

  const dragRingClass = isDragging ? 'ring-2 ring-[#c7a359]' : '';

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
        className={`group relative overflow-hidden transition-all ${frameClass} ${dragRingClass}`}
      >
        <div
          className={`relative h-full w-full overflow-hidden ${
            isPortrait ? 'rounded-[8px]' : 'rounded-[10px]'
          }`}
        >
          <img
            src={activeSrc}
            alt={label}
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
              isPortrait ? 'object-[center_18%]' : 'object-[center_24%]'
            }`}
          />

          {/* Subtle bottom gradient scrim on hover for clean legibility */}
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071424]/70 via-[#071424]/20 to-transparent transition-opacity duration-200 ${
              isDragging ? 'opacity-100' : 'opacity-65 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100'
            }`}
            aria-hidden="true"
          />

          {/* Drag-over feedback overlay */}
          {isDragging && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[#0a1b30]/70 text-white backdrop-blur-[2px]">
              <Upload className="h-5 w-5 text-[#d5b672]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wide">Drop photo to replace</span>
            </div>
          )}

          {/* Discreet photo replacement controls */}
          <div
            className={`absolute flex items-center gap-1.5 transition-opacity duration-200 ${
              isPortrait
                ? 'right-1.5 bottom-1.5'
                : 'right-2.5 bottom-2.5 sm:right-3 sm:bottom-3 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100'
            }`}
          >
            <button
              type="button"
              onClick={openPicker}
              aria-label={`${replaceButtonText} ${label}`}
              title={`Replace ${label}`}
              className={`inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0a1b30]/85 text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-[#c7a359] hover:text-[#0a1b30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359] ${
                isPortrait
                  ? 'h-7 w-7 sm:h-8 sm:w-8'
                  : 'min-h-8 px-2.5 py-1 text-[11px] font-semibold'
              }`}
            >
              <Camera className={isPortrait ? 'h-3.5 w-3.5' : 'h-3.5 w-3.5'} aria-hidden="true" />
              {!isPortrait && <span>{replaceButtonText}</span>}
            </button>

            {customPhotoUrl && (
              <button
                type="button"
                onClick={handleReset}
                aria-label={`${resetButtonText} ${label}`}
                title={`Restore default photo for ${label}`}
                className={`inline-flex items-center justify-center gap-1 rounded-md bg-white/92 text-[#0a1b30] shadow-sm backdrop-blur-sm transition-colors hover:bg-red-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a359] ${
                  isPortrait
                    ? 'h-7 w-7 sm:h-8 sm:w-8'
                    : 'min-h-8 px-2.5 py-1 text-[11px] font-semibold'
                }`}
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                {!isPortrait && <span>{resetButtonText}</span>}
              </button>
            )}
          </div>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className={`mt-1.5 text-xs font-medium ${
            isHero ? 'text-amber-300' : 'text-red-700'
          }`}
        >
          {error}
        </p>
      )}
    </div>
  );
}
