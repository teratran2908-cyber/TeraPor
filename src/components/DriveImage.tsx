import React, { useState, useEffect, useMemo } from 'react';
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

  useEffect(() => {
    setUrlIndex(0);
    setLoaded(false);
    setFailed(false);
  }, [driveId, size]);

  const handleError = () => {
    if (urlIndex + 1 < urls.length) {
      setUrlIndex((prev) => prev + 1);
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
      {/* Subtle loading shimmer layer */}
      {!loaded && !failed && (
        <div
          className="absolute inset-0 animate-pulse opacity-35"
          style={{
            background:
              tone === 'light'
                ? 'linear-gradient(120deg, #E7E0D4 20%, #F4EFE6 50%, #E7E0D4 80%)'
                : 'linear-gradient(120deg, #171412 20%, #26211D 50%, #171412 80%)',
          }}
        />
      )}

      {!failed ? (
        <img
          src={urls[urlIndex]}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          style={{ objectPosition }}
          className={`w-full h-full object-cover transition-opacity duration-700 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-8 h-px bg-current opacity-40 mb-3" />
          <span className="font-editorial italic text-lg opacity-80">
            {fallbackLabel || alt}
          </span>
          <span className="text-[11px] tracking-[0.2em] uppercase opacity-50 mt-2">
            Khung hình lưu trữ
          </span>
        </div>
      )}
    </div>
  );
};
