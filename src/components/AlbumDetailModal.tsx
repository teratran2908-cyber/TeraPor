import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { ALBUMS, Album, COLLECTIONS } from '../data/portfolioData';
import { DriveImage } from './DriveImage';
import { CornerBrackets, EditorialRule } from './EditorialMarks';
import {
  EditorialSeal,
  LuminousMotes,
  SilkCurve,
} from './AtmosphereLayers';
import { Lightbox } from './Lightbox';

interface AlbumDetailModalProps {
  album: Album;
  onClose: () => void;
  onSelectAlbum: (albumId: string) => void;
}

export const AlbumDetailModal: React.FC<AlbumDetailModalProps> = ({
  album,
  onClose,
  onSelectAlbum,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const collection = COLLECTIONS.find((c) => c.id === album.collectionId);
  const currentIdx = ALBUMS.findIndex((a) => a.id === album.id);
  const prevAlbum = ALBUMS[(currentIdx - 1 + ALBUMS.length) % ALBUMS.length];
  const nextAlbum = ALBUMS[(currentIdx + 1) % ALBUMS.length];

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    setLightboxIndex(null);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [album.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) return;
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, onClose]);

  const isLightTheme =
    album.collectionId === 'vietnamese-heritage' ||
    album.collectionId === 'dreamy-portrait';

  const bgClass =
    album.collectionId === 'vietnamese-heritage'
      ? 'bg-[#F1EBE0] text-[#1D1916]'
      : album.collectionId === 'dreamy-portrait'
        ? 'bg-[#F5F3EE] text-[#1D1916]'
        : album.collectionId === 'seasonal-editorial'
          ? 'bg-[#190E11] text-[#F5EFEA]'
          : album.collectionId === 'dark-asian-editorial'
            ? 'bg-[#090708] text-[#F4EFE6]'
            : 'bg-[#110E0D] text-[#F4EFE6]';

  const borderClass = isLightTheme ? 'border-[#2C2520]/18' : 'border-[#C8B598]/24';
  const mutedClass = isLightTheme ? 'text-[#554C42]' : 'text-[#BEB6AA]';
  const accentClass = isLightTheme ? 'text-[#72222A]' : 'text-[#DECBA9]';
  const strokeHex = isLightTheme ? '#5B6D78' : '#C8B598';

  const photos = album.media;

  return (
    <div
      className={`fixed inset-0 z-50 ${bgClass} flex flex-col overflow-hidden`}
      role="dialog"
      aria-modal="true"
      aria-label={`Chương ảnh: ${album.title}`}
    >
      {/* Top sticky editorial header */}
      <div
        className={`flex items-center justify-between px-5 md:px-10 lg:px-14 py-4 border-b ${borderClass} backdrop-blur-xl shrink-0 z-20`}
      >
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.22em] uppercase hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft size={16} />
          <span>Quay lại thư viện</span>
        </button>

        <div className="hidden md:flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase">
          <span className={accentClass}>Chương {album.issueNumber}</span>
          <span className="opacity-35">·</span>
          <span className={mutedClass}>{collection?.title}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng bộ ảnh"
          className={`w-9 h-9 flex items-center justify-center border ${borderClass} hover:opacity-75 transition-opacity cursor-pointer shrink-0`}
        >
          <X size={17} />
        </button>
      </div>

      {/* Scrollable Artbook Chapter */}
      <div ref={scrollContainerRef} className="relative flex-1 overflow-y-auto overflow-x-clip">
        <SilkCurve
          variant="wave"
          stroke={strokeHex}
          opacity={isLightTheme ? 0.16 : 0.18}
          className="pointer-events-none absolute -left-24 top-48 w-[125%] h-72"
        />
        <LuminousMotes
          tone={isLightTheme ? 'mist' : 'gold'}
          count={8}
          className="fixed opacity-70"
        />

        <article className="relative max-w-[1360px] mx-auto px-5 md:px-10 lg:px-14 py-12 md:py-20">
          {/* Editorial Opening Header */}
          <EditorialRule
            index={`CHƯƠNG ${album.issueNumber}`}
            label={collection ? `${collection.number} · ${collection.title}` : album.category}
            tone={isLightTheme ? 'light' : 'dark'}
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end relative">
            <div className="lg:col-span-7 relative">
              <p className={`text-[11px] tracking-[0.24em] uppercase mb-3 ${accentClass}`}>
                {album.category} · {album.year} · {album.location}
              </p>
              <h1 className="font-editorial font-light text-5xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-tight">
                {album.title}
              </h1>
              <p className="font-editorial italic text-2xl sm:text-3xl mt-2.5 opacity-82">
                {album.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5 relative">
              <div className="hidden lg:block absolute -top-24 right-0">
                <EditorialSeal
                  topText="CHƯƠNG ARTBOOK · "
                  bottomText="TERA TRẦN · "
                  centerText={album.issueNumber}
                  size={84}
                  tone={isLightTheme ? 'light' : 'dark'}
                />
              </div>
              <p className={`text-sm sm:text-[15px] leading-relaxed ${mutedClass}`}>
                {album.description}
              </p>
              <div className={`pt-4 border-t ${borderClass} grid grid-cols-2 gap-4 text-xs`}>
                <div>
                  <span className={`block text-[10px] tracking-[0.2em] uppercase mb-1 ${accentClass}`}>
                    Concept
                  </span>
                  <span className={mutedClass}>{album.concept}</span>
                </div>
                <div>
                  <span className={`block text-[10px] tracking-[0.2em] uppercase mb-1 ${accentClass}`}>
                    Số lượng
                  </span>
                  <span className="tabular-nums font-condensed text-lg">
                    {String(photos.length).padStart(2, '0')} Khung hình
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Asymmetrical Artbook Gallery */}
          <div className="mt-16 md:mt-24 space-y-16 md:space-y-28">
            {/* Frame 01 — Full-width editorial opener with offset frame & side caption */}
            {photos[0] && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
                <div className="lg:col-span-9 relative">
                  <div
                    className={`pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 border ${borderClass}`}
                    aria-hidden="true"
                  />
                  <CornerBrackets
                    colorClass={isLightTheme ? 'border-[#2C2520]/35' : 'border-[#C8B598]/52'}
                    sizeClass="w-4 h-4"
                    offsetClass="-inset-2"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="group relative block w-full aspect-[4/5] sm:aspect-[4/3] overflow-hidden cursor-zoom-in shadow-2xl"
                  >
                    <DriveImage
                      driveId={photos[0].driveId}
                      alt={photos[0].alt}
                      size={1600}
                      eager
                      tone={isLightTheme ? 'light' : 'dark'}
                      objectPosition={album.cover.objectPosition}
                      containerClassName="w-full h-full"
                      className="transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="hover-light-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <span className="absolute bottom-4 right-4 w-9 h-9 bg-[#0F0D0C]/70 text-[#F4EFE6] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand size={15} />
                    </span>
                  </button>
                </div>
                <div className="lg:col-span-3 pb-1">
                  <span className={`font-condensed text-3xl tabular-nums ${accentClass}`}>01</span>
                  <p className="font-editorial italic text-xl leading-snug mt-2">
                    {photos[0].caption}
                  </p>
                </div>
              </div>
            )}

            {/* Frames 02 & 03 — Staggered asymmetrical diptych */}
            {(photos[1] || photos[2]) && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
                {photos[1] && (
                  <div className="md:col-span-7">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(1)}
                      className="group relative block w-full aspect-[3/4] overflow-hidden cursor-zoom-in shadow-xl"
                    >
                      <DriveImage
                        driveId={photos[1].driveId}
                        alt={photos[1].alt}
                        size={1400}
                        tone={isLightTheme ? 'light' : 'dark'}
                        objectPosition="50% 22%"
                        containerClassName="w-full h-full"
                        className="transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-4 right-4 w-9 h-9 bg-[#0F0D0C]/70 text-[#F4EFE6] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Expand size={15} />
                      </span>
                    </button>
                    <div className="mt-3.5 flex items-baseline gap-3">
                      <span className={`font-condensed text-sm tabular-nums ${accentClass}`}>02</span>
                      <p className={`text-sm ${mutedClass}`}>{photos[1].caption}</p>
                    </div>
                  </div>
                )}

                {photos[2] && (
                  <div className="md:col-span-5 md:mt-24">
                    <div className="relative">
                      <CornerBrackets
                        colorClass={isLightTheme ? 'border-[#2C2520]/28' : 'border-[#C8B598]/40'}
                        sizeClass="w-3.5 h-3.5"
                        offsetClass="-inset-1.5"
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(2)}
                        className="group relative block w-full aspect-[3/4] overflow-hidden cursor-zoom-in shadow-xl"
                      >
                        <DriveImage
                          driveId={photos[2].driveId}
                          alt={photos[2].alt}
                          size={1200}
                          tone={isLightTheme ? 'light' : 'dark'}
                          objectPosition="50% 22%"
                          containerClassName="w-full h-full"
                          className="transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-4 right-4 w-9 h-9 bg-[#0F0D0C]/70 text-[#F4EFE6] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Expand size={15} />
                        </span>
                      </button>
                    </div>
                    <div className="mt-3.5 flex items-baseline gap-3">
                      <span className={`font-condensed text-sm tabular-nums ${accentClass}`}>03</span>
                      <p className={`text-sm ${mutedClass}`}>{photos[2].caption}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Frames 04 & 05 — Offset closing spread */}
            {(photos[3] || photos[4]) && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-end">
                {photos[3] && (
                  <div className="md:col-span-5 md:mb-12">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(3)}
                      className="group relative block w-full aspect-[4/5] overflow-hidden cursor-zoom-in shadow-xl"
                    >
                      <DriveImage
                        driveId={photos[3].driveId}
                        alt={photos[3].alt}
                        size={1200}
                        tone={isLightTheme ? 'light' : 'dark'}
                        objectPosition="50% 22%"
                        containerClassName="w-full h-full"
                        className="transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-4 right-4 w-9 h-9 bg-[#0F0D0C]/70 text-[#F4EFE6] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Expand size={15} />
                      </span>
                    </button>
                    <div className="mt-3.5 flex items-baseline gap-3">
                      <span className={`font-condensed text-sm tabular-nums ${accentClass}`}>04</span>
                      <p className={`text-sm ${mutedClass}`}>{photos[3].caption}</p>
                    </div>
                  </div>
                )}

                {photos[4] && (
                  <div className="md:col-span-7 relative">
                    <div
                      className={`pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 border ${borderClass}`}
                      aria-hidden="true"
                    />
                    <CornerBrackets
                      colorClass={isLightTheme ? 'border-[#2C2520]/35' : 'border-[#C8B598]/52'}
                      sizeClass="w-4 h-4"
                      offsetClass="-inset-2"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(4)}
                      className="group relative block w-full aspect-[3/4] sm:aspect-[5/4] overflow-hidden cursor-zoom-in shadow-2xl"
                    >
                      <DriveImage
                        driveId={photos[4].driveId}
                        alt={photos[4].alt}
                        size={1400}
                        tone={isLightTheme ? 'light' : 'dark'}
                        objectPosition="50% 22%"
                        containerClassName="w-full h-full"
                        className="transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-4 right-4 w-9 h-9 bg-[#0F0D0C]/70 text-[#F4EFE6] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Expand size={15} />
                      </span>
                    </button>
                    <div className="mt-3.5 flex items-baseline gap-3">
                      <span className={`font-condensed text-sm tabular-nums ${accentClass}`}>05</span>
                      <p className={`font-editorial italic text-lg ${mutedClass}`}>
                        {photos[4].caption}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Previous / Next Album Navigation */}
          <div className={`mt-24 pt-10 border-t ${borderClass} grid grid-cols-1 sm:grid-cols-2 gap-8`}>
            <button
              type="button"
              onClick={() => onSelectAlbum(prevAlbum.id)}
              className="group text-left flex items-center gap-4 cursor-pointer"
            >
              <ArrowLeft
                size={20}
                className={`shrink-0 ${accentClass} transition-transform duration-300 group-hover:-translate-x-1`}
              />
              <div>
                <span className={`block text-[10px] tracking-[0.22em] uppercase ${mutedClass}`}>
                  Chương trước · {prevAlbum.issueNumber}
                </span>
                <span className="font-editorial text-2xl sm:text-3xl group-hover:italic transition-all">
                  {prevAlbum.title}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectAlbum(nextAlbum.id)}
              className="group text-right flex items-center justify-end gap-4 cursor-pointer"
            >
              <div>
                <span className={`block text-[10px] tracking-[0.22em] uppercase ${mutedClass}`}>
                  Chương tiếp · {nextAlbum.issueNumber}
                </span>
                <span className="font-editorial text-2xl sm:text-3xl group-hover:italic transition-all">
                  {nextAlbum.title}
                </span>
              </div>
              <ArrowRight
                size={20}
                className={`shrink-0 ${accentClass} transition-transform duration-300 group-hover:translate-x-1`}
              />
            </button>
          </div>
        </article>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          items={photos}
          currentIndex={lightboxIndex}
          albumTitle={album.title}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </div>
  );
};
