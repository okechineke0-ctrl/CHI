interface PhotoUploadSlotProps {
  slotId: string;
  label: string;
  defaultPhotoUrl: string;
  replaceButtonText?: string;
  resetButtonText?: string;
  variant: 'hero' | 'heritage' | 'portrait';
}

/**
 * Clean, editorial photograph frame with no edit/camera overlays.
 */
export function PhotoUploadSlot({
  slotId,
  label,
  defaultPhotoUrl,
  variant,
}: PhotoUploadSlotProps) {
  const isHero = variant === 'hero';
  const isPortrait = variant === 'portrait';

  const frameClass = isHero
    ? 'aspect-[16/10] w-full rounded-2xl bg-[#0e233e]/80 p-1.5 ring-1 ring-[#d5b672]/35 shadow-[0_24px_56px_rgba(3,10,20,0.52)] sm:p-2'
    : isPortrait
      ? 'aspect-[4/5] w-full rounded-xl bg-white p-1 ring-1 ring-[#dfd7c8] shadow-[0_10px_26px_rgba(10,27,48,0.08)]'
      : 'aspect-[16/11] w-full rounded-2xl bg-white p-1.5 ring-1 ring-[#e4ddd0] shadow-[0_18px_46px_rgba(10,27,48,0.09)]';

  return (
    <div className="w-full" data-testid={`photo-slot-${slotId}`}>
      <div className={`relative overflow-hidden ${frameClass}`}>
        <div
          className={`relative h-full w-full overflow-hidden ${
            isPortrait ? 'rounded-[8px]' : 'rounded-[10px]'
          }`}
        >
          <img
            src={defaultPhotoUrl}
            alt={label}
            className={`h-full w-full object-cover ${
              isPortrait ? 'object-[center_18%]' : 'object-[center_24%]'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
