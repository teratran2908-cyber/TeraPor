import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getDriveImageUrls } from '../data/portfolioData';

interface DriveImageProps {
  driveId: string;
  alt: string;
  size?: number;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  eager?: boolean;
  fallbackLabel?: string;
  tone?: 'dark' | 'light';
}

export const DriveImage: React.FC<DriveImageProps> = ({
  driveId,
  alt,
  size = 1400,
  className = '',
  containerClassName = '',
  objectPosition = '50% 22%',
  eager = false,
  fallbackLabel,
  tone = 'dark',
}) => {
  const urls = useMemo(() => getDriveImageUrls(driveId, size), [driveId, size]);
  const [urlIndex, setUrlIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Reset only when driveId changes
  useEffect(() => {
    setUrlIndex(0);
    setFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [driveId]);

  // Safety check in case image finishes loading before listener binds
  const setRef = useCallback((el: HTMLImageElement | null) => {
    imgRef.current = el;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  const handleLoad = () => {
    setLoaded(true);
    setFailed(false);
  };

  const handleError = () => {
    if (urlIndex + 1 < urls.length) {
      setUrlIndex((prev) => prev + 1);
      setLoaded(false);
    } else {
      setFailed(true);
      setLoaded(true);
    }
  };

  const bgClass =
    tone === 'light'
      ? 'bg-[#E7E0D4] text-[#4C453E]'
      : 'bg-[#1D1917] text-[#C8B598]';

  return (
    <div className={`relative overflow-hidden ${bgClass} ${containerClassName}`}>
      {/* Loading shimmer behind image only while waiting for network */}
      {!loaded && !failed && (
        <div
          className="absolute inset-0 z-0 animate-pulse opacity-45 pointer-events-none"
          style={{
            background:
              tone === 'light'
                ? 'linear-gradient(120deg, #E7E0D4 20%, #F4EFE6 50%, #E7E0D4 80%)'
                : 'linear-gradient(120deg, #171412 20%, #2B2520 50%, #171412 80%)',
          }}
        />
      )}

      {!failed ? (
        <img
          ref={setRef}
          src={urls[urlIndex]}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={handleLoad}
          onError={handleError}
          style={{ objectPosition }}
          className={`relative z-10 block w-full h-full object-cover ${className}`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-8 h-px bg-current opacity-40 mb-3" />
          <span className="font-editorial italic text-lg opacity-85">
            {fallbackLabel || alt}
          </span>
          <span className="text-[11px] tracking-[0.2em] uppercase opacity-55 mt-2">
            Khung hình lưu trữ
          </span>
        </div>
      )}
    </div>
  );
};
