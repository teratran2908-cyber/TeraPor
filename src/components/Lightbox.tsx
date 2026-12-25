import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MediaItem } from '../data/portfolioData';
import { DriveImage } from './DriveImage';

interface LightboxProps {
  items: MediaItem[];
  currentIndex: number;
  albumTitle: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  currentIndex,
  albumTitle,
  onClose,
  onChangeIndex,
}) => {
  const touchStartX = useRef<number | null>(null);
  const current = items[currentIndex];

  const handlePrev = () => {
    onChangeIndex((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onChangeIndex((currentIndex + 1) % items.length);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#070606]/96 backdrop-blur-md text-[#F4EFE6] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`Trình xem ảnh ${albumTitle}`}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 48) {
          if (dx > 0) handlePrev();
          else handleNext();
        }
        touchStartX.current = null;
      }}
    >
      {/* Top minimal chrome */}
      <div className="flex items-center justify-between px-5 md:px-10 py-4 border-b border-[#C8B598]/15 shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <span className="font-condensed text-base tracking-[0.14em] text-[#C8B598] tabular-nums shrink-0">
            {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <span className="h-4 w-px bg-[#C8B598]/25 shrink-0" />
          <span className="font-editorial text-lg md:text-xl truncate text-[#F4EFE6]">
            {albumTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng trình xem ảnh"
          className="w-10 h-10 flex items-center justify-center border border-[#C8B598]/35 text-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#0F0D0C] transition-colors cursor-pointer shrink-0"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main media stage */}
      <div className="relative flex-1 flex items-center justify-center px-4 md:px-20 py-4 min-h-0">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Ảnh trước"
          className="hidden sm:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center border border-[#C8B598]/30 bg-[#0F0D0C]/60 text-[#F4EFE6] hover:border-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#0F0D0C] transition-colors cursor-pointer z-10"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="relative w-full h-full flex items-center justify-center max-w-5xl max-h-full">
          <DriveImage
            key={current.driveId}
            driveId={current.driveId}
            alt={current.alt}
            size={1800}
            eager
            containerClassName="w-full h-full bg-transparent flex items-center justify-center"
            className="max-w-full max-h-[74vh] w-auto h-auto object-contain mx-auto"
          />
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Ảnh tiếp theo"
          className="hidden sm:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center border border-[#C8B598]/30 bg-[#0F0D0C]/60 text-[#F4EFE6] hover:border-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#0F0D0C] transition-colors cursor-pointer z-10"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Caption & thumbnail strip */}
      <div className="px-5 md:px-10 py-4 border-t border-[#C8B598]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <p className="font-editorial italic text-base md:text-lg text-[#E5DDD0] max-w-2xl">
          {current.caption}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Ảnh trước"
            className="sm:hidden w-9 h-9 flex items-center justify-center border border-[#C8B598]/30 text-[#F4EFE6]"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex items-center gap-1.5">
            {items.map((item, idx) => (
              <button
                key={item.driveId}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`Xem khung hình ${idx + 1}`}
                className={`h-1.5 transition-all cursor-pointer ${
                  idx === currentIndex
                    ? 'w-7 bg-[#C8B598]'
                    : 'w-2 bg-[#F4EFE6]/25 hover:bg-[#F4EFE6]/60'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Ảnh tiếp"
            className="sm:hidden w-9 h-9 flex items-center justify-center border border-[#C8B598]/30 text-[#F4EFE6]"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
