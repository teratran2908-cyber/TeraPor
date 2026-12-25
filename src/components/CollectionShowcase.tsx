import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  Album,
  COLLECTIONS,
  EditorialCollection,
  getAlbumsForCollection,
} from '../data/portfolioData';
import { DriveImage } from './DriveImage';
import { CornerBrackets, CrosshairMark, EditorialRule } from './EditorialMarks';
import {
  EditorialSeal,
  FineArtBotanical,
  LuminousMotes,
  OrbitalRings,
  SilkCurve,
  StarCompass,
} from './AtmosphereLayers';
import { Reveal } from './Reveal';

interface CollectionShowcaseProps {
  onOpenAlbum: (albumId: string) => void;
}

interface AlbumPlateProps {
  album: Album;
  onOpen: (id: string) => void;
  tone: 'dark' | 'light';
  aspectClass?: string;
  accentHex?: string;
  showSecondaryInset?: boolean;
  insetPosition?: 'left' | 'right';
  showEchoLayer?: boolean;
  sizeLabel?: string;
  frostedCaption?: boolean;
}

const AlbumPlate: React.FC<AlbumPlateProps> = ({
  album,
  onOpen,
  tone,
  aspectClass = 'aspect-[3/4]',
  accentHex = '#C8B598',
  showSecondaryInset = false,
  insetPosition = 'right',
  showEchoLayer = false,
  sizeLabel,
  frostedCaption = false,
}) => {
  const isLight = tone === 'light';
  const secondaryFrame = album.media[1] || album.media[0];
  const echoFrame = album.media[2] || album.media[0];

  const titleColor = isLight ? 'text-[#1D1916]' : 'text-[#F4EFE6]';
  const bodyColor = isLight ? 'text-[#4F473E]' : 'text-[#BEB6AA]';
  const ruleColor = isLight ? 'border-[#2C2520]/22' : 'border-[#C8B598]/26';
  const frameBg = isLight ? 'bg-[#E5DEC9]' : 'bg-[#1B1715]';

  return (
    <button
      type="button"
      onClick={() => onOpen(album.id)}
      className="group relative block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B598]"
    >
      <div className="relative isolate">
        {/* Optional subtle surreal double-exposure echo frame strictly behind main photo */}
        {showEchoLayer && echoFrame && (
          <div
            className={`hidden md:block pointer-events-none absolute -top-4 ${
              insetPosition === 'left' ? 'right-3' : 'left-3'
            } -z-10 w-[72%] h-[76%] overflow-hidden opacity-24 border ${
              isLight ? 'border-[#5B6D78]/35' : 'border-[#C8B598]/25'
            } transition-transform duration-700 group-hover:-translate-y-1`}
            aria-hidden="true"
          >
            <DriveImage
              driveId={echoFrame.driveId}
              alt=""
              size={520}
              tone={tone}
              objectPosition="50% 22%"
              containerClassName="w-full h-full"
              className="blur-[0.5px] opacity-80"
            />
          </div>
        )}

        {/* Fine offset hairline frame strictly behind photo */}
        <div
          className={`pointer-events-none absolute inset-0 translate-x-2 translate-y-2 -z-10 border transition-transform duration-700 group-hover:translate-x-3 group-hover:translate-y-3 ${
            isLight ? 'border-[#2C2520]/16' : 'border-[#C8B598]/22'
          }`}
          aria-hidden="true"
        />

        {/* Delicate corner registration marks */}
        <div className="opacity-75 group-hover:opacity-100 transition-opacity duration-500">
          <CornerBrackets
            colorClass={isLight ? 'border-[#2C2520]/40' : 'border-[#C8B598]/58'}
            sizeClass="w-4 h-4"
            offsetClass="-inset-1.5"
          />
        </div>

        <div
          className={`relative z-10 w-full ${aspectClass} overflow-hidden ${frameBg} shadow-[0_24px_60px_rgba(0,0,0,0.28)]`}
        >
          <DriveImage
            driveId={album.cover.driveId}
            alt={album.cover.alt}
            size={1200}
            tone={tone}
            objectPosition={album.cover.objectPosition}
            containerClassName="w-full h-full"
            className="transition-transform duration-800 ease-out group-hover:scale-[1.05]"
          />

          {/* Metallic light sweep on hover */}
          <div className="hover-light-sweep pointer-events-none absolute inset-y-0 z-20 w-1/2 bg-gradient-to-r from-transparent via-white/22 to-transparent" />

          <div
            className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-500 ${
              isLight
                ? 'bg-gradient-to-t from-[#1A1612]/38 via-transparent to-transparent opacity-0 group-hover:opacity-100'
                : 'bg-gradient-to-t from-[#0C0909]/58 via-transparent to-transparent opacity-28 group-hover:opacity-65'
            }`}
          />

          {/* Top-left editorial issue number */}
          <div
            className={`absolute top-3 left-3 z-20 flex items-center gap-2 px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase backdrop-blur-md border ${
              isLight
                ? 'bg-[#F6F4EF]/88 text-[#1D1916] border-[#2C2520]/20'
                : 'bg-[#0F0D0C]/72 text-[#F4EFE6] border-[#C8B598]/38'
            }`}
          >
            <span className="font-condensed text-sm leading-none tabular-nums">
              {album.issueNumber}
            </span>
            {sizeLabel && (
              <>
                <span className="opacity-45">/</span>
                <span>{sizeLabel}</span>
              </>
            )}
          </div>

          {/* Top-right open affordance so it never collides with bottom detail inset */}
          <div
            className={`absolute top-3 right-3 z-20 px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase flex items-center gap-1.5 transition-all duration-300 -translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 backdrop-blur-md ${
              isLight
                ? 'bg-[#1D1916]/92 text-[#F4EFE6]'
                : 'bg-[#F4EFE6]/92 text-[#0F0D0C]'
            }`}
          >
            <span>Mở bộ ảnh</span>
            <ArrowUpRight size={13} />
          </div>
        </div>

        {/* Overlapping secondary real photograph tucked cleanly inside column width */}
        {showSecondaryInset && secondaryFrame && (
          <div
            className={`hidden sm:block absolute -bottom-10 z-30 w-24 md:w-28 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.36)] backdrop-blur-md border transition-transform duration-700 group-hover:-translate-y-1.5 ${
              insetPosition === 'left' ? 'left-4' : 'right-4'
            } ${
              isLight
                ? 'bg-[#F6F4EF]/92 border-[#2C2520]/24'
                : 'bg-[#14110F]/92 border-[#C8B598]/45'
            }`}
          >
            <div className="aspect-[3/4] overflow-hidden">
              <DriveImage
                driveId={secondaryFrame.driveId}
                alt={secondaryFrame.alt}
                size={420}
                tone={tone}
                objectPosition="50% 22%"
                containerClassName="w-full h-full"
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between pt-1 px-0.5 text-[8px] tracking-[0.18em] uppercase opacity-75">
              <span>Chi tiết</span>
              <span className="font-condensed">02</span>
            </div>
          </div>
        )}
      </div>

      {/* Editorial Metadata Footer with guaranteed clearance below inset card */}
      <div
        className={
          frostedCaption
            ? `mt-6 ${showSecondaryInset ? 'sm:mt-16' : ''} p-4 sm:p-5 border border-[#5B6D78]/20 bg-white/55 backdrop-blur-md`
            : `mt-6 pt-3.5 border-t ${ruleColor} ${showSecondaryInset ? 'sm:mt-16' : ''}`
        }
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p
              className="text-[10px] tracking-[0.2em] uppercase truncate"
              style={{ color: accentHex }}
            >
              {album.category} · {album.media.length} Ảnh
            </p>
            <h3
              className={`font-editorial text-2xl sm:text-3xl leading-[1.08] mt-1.5 ${titleColor} group-hover:italic transition-all`}
            >
              {album.title}
            </h3>
            <p className={`font-editorial italic text-sm opacity-75 mt-0.5 ${titleColor}`}>
              {album.subtitle}
            </p>
          </div>
          <ArrowUpRight
            size={18}
            className="shrink-0 mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: accentHex }}
          />
        </div>
        <p className={`text-[13px] leading-relaxed mt-2.5 line-clamp-2 ${bodyColor}`}>
          {album.excerpt}
        </p>
      </div>
    </button>
  );
};

const CollectionHeader: React.FC<{
  collection: EditorialCollection;
  light?: boolean;
  sealText?: string;
}> = ({ collection, light = false, sealText }) => {
  const accentMap: Record<EditorialCollection['atmosphere'], string> = {
    obsidian: '#C8B598',
    heritage: '#72222A',
    'noir-asian': '#D0B084',
    alabaster: '#556873',
    'burgundy-winter': '#DEC3B4',
  };
  const accent = accentMap[collection.atmosphere];
  const primaryText = light ? 'text-[#1D1916]' : 'text-[#F4EFE6]';
  const secondaryText = light ? 'text-[#4B433B]' : 'text-[#BFB7AB]';

  return (
    <Reveal>
      <EditorialRule
        index={`NHÓM ${collection.number}`}
        label={collection.eyebrow}
        tone={
          light
            ? 'light'
            : collection.atmosphere === 'burgundy-winter'
              ? 'crimson'
              : 'dark'
        }
      />

      <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end relative">
        <div className="lg:col-span-7 flex items-start gap-5 md:gap-7">
          <span
            className="font-condensed text-6xl sm:text-7xl lg:text-[96px] font-light leading-[0.8] tabular-nums shrink-0 opacity-90"
            style={{ color: accent }}
          >
            {collection.number}
          </span>
          <div>
            <h2
              className={`font-editorial font-light text-4xl sm:text-5xl lg:text-[66px] leading-[0.94] tracking-tight ${primaryText}`}
            >
              {collection.title}
            </h2>
            <p
              className="font-editorial italic text-xl sm:text-2xl mt-2.5"
              style={{ color: accent }}
            >
              {collection.italicSubtitle}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 lg:text-right flex flex-col lg:items-end justify-end gap-3">
          {sealText && (
            <div className="hidden lg:block -mb-2">
              <EditorialSeal
                topText={`${sealText} · `}
                bottomText="TERA TRẦN · "
                centerText={collection.number}
                size={88}
                tone={
                  light
                    ? 'light'
                    : collection.atmosphere === 'burgundy-winter'
                      ? 'crimson'
                      : 'dark'
                }
              />
            </div>
          )}
          <p className={`text-sm leading-relaxed max-w-md lg:ml-auto ${secondaryText}`}>
            {collection.description}
          </p>
          <p
            className={`text-[10px] tracking-[0.22em] uppercase opacity-78 ${primaryText}`}
          >
            {collection.moodNote}
          </p>
        </div>
      </div>
    </Reveal>
  );
};

export const CollectionShowcase: React.FC<CollectionShowcaseProps> = ({
  onOpenAlbum,
}) => {
  const scrollToCollection = (id: string) => {
    const el = document.getElementById(`collection-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const c1 = COLLECTIONS[0];
  const c2 = COLLECTIONS[1];
  const c3 = COLLECTIONS[2];
  const c4 = COLLECTIONS[3];
  const c5 = COLLECTIONS[4];

  const c1Albums = getAlbumsForCollection(c1.id);
  const c2Albums = getAlbumsForCollection(c2.id);
  const c3Albums = getAlbumsForCollection(c3.id);
  const c4Albums = getAlbumsForCollection(c4.id);
  const c5Albums = getAlbumsForCollection(c5.id);

  return (
    <div id="portfolio" className="w-full overflow-x-clip">
      {/* Compact Frosted Collection Index Strip */}
      <div className="bg-[#0F0D0C]/90 border-y border-[#C8B598]/24 py-4 sticky top-[58px] md:top-[61px] z-30 backdrop-blur-xl">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 flex items-center gap-6 overflow-x-auto no-scrollbar">
          <span className="text-[10px] tracking-[0.22em] uppercase text-[#C8B598] shrink-0 hidden sm:inline">
            Mục lục bộ sưu tập
          </span>
          <span className="h-3.5 w-px bg-[#C8B598]/30 hidden sm:inline shrink-0" />
          <div className="flex items-center gap-5 md:gap-7 shrink-0">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => scrollToCollection(col.id)}
                className="inline-flex items-baseline gap-2 text-[11px] tracking-[0.16em] uppercase text-[#B8B0A4] hover:text-[#F4EFE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-condensed text-xs text-[#C8B598] tabular-nums">
                  {col.number}
                </span>
                <span>{col.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* GROUP 01 — FASHION EDITORIAL (Obsidian × Brushed Chrome × Architectural Geometry) */}
      <section
        id={`collection-${c1.id}`}
        className="relative bg-[#110E0D] text-[#F4EFE6] py-24 md:py-32 scroll-mt-28 overflow-x-clip overflow-y-hidden"
      >
        <div className="pointer-events-none absolute inset-0 editorial-grid-dark opacity-55" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-16 right-[10%] w-[540px] h-[540px] rounded-full blur-3xl animate-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(200, 181, 152, 0.16) 0%, rgba(110, 29, 39, 0.12) 48%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        <SilkCurve
          variant="double"
          stroke="#D8D4CE"
          opacity={0.14}
          className="absolute -left-16 bottom-12 w-[115%] h-64"
        />
        <LuminousMotes tone="silver" count={9} />
        <div className="pointer-events-none absolute inset-0 film-grain opacity-[0.036]" aria-hidden="true" />

        <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <CollectionHeader collection={c1} sealText={c1.sealLabel} />

          <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
            {c1Albums[0] && (
              <Reveal variant="mask" className="lg:col-span-7">
                <AlbumPlate
                  album={c1Albums[0]}
                  onOpen={onOpenAlbum}
                  tone="dark"
                  aspectClass="aspect-[4/3] sm:aspect-[16/11]"
                  accentHex="#C8B598"
                  showSecondaryInset
                  showEchoLayer
                  insetPosition="right"
                  sizeLabel="Tâm điểm"
                />
              </Reveal>
            )}

            {c1Albums[1] && (
              <Reveal delay={140} variant="mask" className="lg:col-span-5 lg:mt-24">
                <div className="relative lg:pl-8">
                  <div className="hidden lg:flex flex-col items-center gap-3 absolute -left-1 top-6">
                    <span className="w-px h-10 bg-[#C8B598]/45" />
                    <span className="writing-vertical rotate-180 text-[10px] tracking-[0.3em] uppercase text-[#C8B598]/72">
                      Editorial · Bộ 07
                    </span>
                    <span className="w-px h-10 bg-[#C8B598]/45" />
                  </div>
                  <AlbumPlate
                    album={c1Albums[1]}
                    onOpen={onOpenAlbum}
                    tone="dark"
                    aspectClass="aspect-[3/4]"
                    accentHex="#D0848C"
                    showSecondaryInset
                    insetPosition="left"
                    sizeLabel="Editorial"
                  />
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* GROUP 02 — VIETNAMESE HERITAGE (Antique Paper Ivory × Jade × Lacquer Line Art) */}
      <section
        id={`collection-${c2.id}`}
        className="relative bg-[#F1EBE0] text-[#1D1916] py-24 md:py-32 scroll-mt-28 overflow-x-clip overflow-y-hidden"
      >
        <div className="pointer-events-none absolute inset-0 heritage-lattice opacity-85" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 paper-texture" aria-hidden="true" />
        <div
          className="pointer-events-none absolute top-10 right-[5%] w-[460px] h-[460px] rounded-full blur-3xl animate-aura-delayed"
          style={{
            background:
              'radial-gradient(circle, rgba(44, 74, 67, 0.14) 0%, rgba(114, 34, 42, 0.08) 52%, transparent 74%)',
          }}
          aria-hidden="true"
        />
        {/* Monoline fine-art botanical contour echoing Vietnamese silk aesthetics */}
        <FineArtBotanical
          stroke="#2C4A43"
          opacity={0.28}
          className="hidden md:block absolute right-6 top-24 w-44 h-64"
        />
        <svg
          className="pointer-events-none hidden md:block absolute -left-24 top-24 w-80 h-80 opacity-24 animate-spin-slow"
          viewBox="0 0 260 260"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="130" cy="130" r="114" stroke="#72222A" strokeWidth="0.7" />
          <circle cx="130" cy="130" r="88" stroke="#2C4A43" strokeWidth="0.7" strokeDasharray="4 7" />
        </svg>
        <SilkCurve
          variant="wave"
          stroke="#72222A"
          opacity={0.14}
          className="absolute -left-20 bottom-6 w-[120%] h-64"
        />

        <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <CollectionHeader collection={c2} light sealText={c2.sealLabel} />

          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-14 lg:gap-10 items-start">
            {c2Albums[0] && (
              <Reveal variant="mask" className="md:col-span-5">
                <AlbumPlate
                  album={c2Albums[0]}
                  onOpen={onOpenAlbum}
                  tone="light"
                  aspectClass="aspect-[3/4]"
                  accentHex="#2C4A43"
                  showSecondaryInset
                  showEchoLayer
                  insetPosition="right"
                  sizeLabel="Cổ phục"
                />
              </Reveal>
            )}

            <div className="md:col-span-7 flex flex-col gap-16 md:gap-20">
              {c2Albums[1] && (
                <Reveal delay={110} variant="mask" className="md:pl-6">
                  <AlbumPlate
                    album={c2Albums[1]}
                    onOpen={onOpenAlbum}
                    tone="light"
                    aspectClass="aspect-[16/10]"
                    accentHex="#72222A"
                    sizeLabel="Áo dài"
                  />
                </Reveal>
              )}

              {c2Albums[2] && (
                <Reveal delay={180} className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
                  <div className="sm:col-span-8">
                    <AlbumPlate
                      album={c2Albums[2]}
                      onOpen={onOpenAlbum}
                      tone="light"
                      aspectClass="aspect-[4/5]"
                      accentHex="#72222A"
                      showSecondaryInset
                      insetPosition="left"
                      sizeLabel="Văn hóa"
                    />
                  </div>
                  <div className="sm:col-span-4 space-y-4 sm:pl-3">
                    <div className="p-5 border border-[#72222A]/24 bg-[#F7F2E9]/70 backdrop-blur-sm space-y-3">
                      <CrosshairMark className="w-5 h-5" stroke="#72222A" />
                      <p className="font-editorial italic text-xl text-[#2C4A43] leading-snug">
                        “Gìn giữ nét trang nhã, lụa xưa và thần thái Việt trong khung hình đương đại.”
                      </p>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#5C5349] pt-2 border-t border-[#2C2520]/14">
                        03 Chương Di Sản
                      </p>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* GROUP 03 — DARK ASIAN EDITORIAL (Chiaroscuro Ink × Crimson Smoke × Eclipse Rings) */}
      <section
        id={`collection-${c3.id}`}
        className="relative bg-[#090708] text-[#F4EFE6] py-24 md:py-36 scroll-mt-28 overflow-x-clip overflow-y-hidden"
      >
        <div
          className="pointer-events-none absolute top-16 left-[8%] w-[560px] h-[560px] rounded-full blur-3xl animate-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(110, 22, 34, 0.42) 0%, rgba(201, 169, 126, 0.08) 52%, transparent 74%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-10 right-[6%] w-[480px] h-[480px] rounded-full blur-3xl animate-aura-delayed"
          style={{
            background:
              'radial-gradient(circle, rgba(201, 169, 126, 0.16) 0%, rgba(78, 20, 28, 0.22) 50%, transparent 74%)',
          }}
          aria-hidden="true"
        />
        <OrbitalRings
          stroke="#C9A97E"
          opacity={0.2}
          className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px]"
        />
        <SilkCurve
          variant="loop"
          stroke="#8C2836"
          opacity={0.32}
          className="absolute -left-24 top-1/4 w-[125%] h-80"
        />
        <LuminousMotes tone="crimson" count={12} />
        <div className="pointer-events-none absolute inset-0 film-grain opacity-[0.048]" aria-hidden="true" />

        {/* Architectural vertical crimson hairline */}
        <div
          className="pointer-events-none hidden lg:block absolute left-1/2 top-36 bottom-32 w-px bg-gradient-to-b from-transparent via-[#8B2635]/60 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <CollectionHeader collection={c3} sealText={c3.sealLabel} />

          <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
            {c3Albums[0] && (
              <Reveal variant="mask" className="lg:col-span-6">
                <div className="relative">
                  <div className="flex items-center justify-between mb-4 text-[10px] tracking-[0.22em] uppercase text-[#D0B084]">
                    <span>Chương 03.A · Cảm hứng Nhật Bản</span>
                    <span className="h-px flex-1 mx-4 bg-[#8B2635]/60" />
                    <span className="font-condensed text-sm">12</span>
                  </div>
                  <AlbumPlate
                    album={c3Albums[0]}
                    onOpen={onOpenAlbum}
                    tone="dark"
                    aspectClass="aspect-[3/4]"
                    accentHex="#D0B084"
                    showSecondaryInset
                    showEchoLayer
                    insetPosition="right"
                    sizeLabel="Kimono đen"
                  />
                </div>
              </Reveal>
            )}

            {c3Albums[1] && (
              <Reveal delay={150} variant="mask" className="lg:col-span-6 lg:mt-28">
                <div className="relative">
                  <div className="flex items-center justify-between mb-4 text-[10px] tracking-[0.22em] uppercase text-[#D0B084]">
                    <span>Chương 03.B · Ánh nến cổ điển</span>
                    <span className="h-px flex-1 mx-4 bg-[#8B2635]/60" />
                    <span className="font-condensed text-sm">08</span>
                  </div>
                  <AlbumPlate
                    album={c3Albums[1]}
                    onOpen={onOpenAlbum}
                    tone="dark"
                    aspectClass="aspect-[4/5]"
                    accentHex="#D0B084"
                    showSecondaryInset
                    showEchoLayer
                    insetPosition="left"
                    sizeLabel="Chiaroscuro"
                  />
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* GROUP 04 — DREAMY & ARTISTIC PORTRAIT (Signature Dreamy Luxury Showcase) */}
      <section
        id={`collection-${c4.id}`}
        className="relative bg-[#F5F3EE] text-[#1D1916] py-24 md:py-36 scroll-mt-28 overflow-x-clip overflow-y-hidden"
      >
        {/* Luminous misty aura halos & soft bokeh wash */}
        <div
          className="pointer-events-none absolute -top-20 right-[10%] w-[620px] h-[620px] rounded-full blur-3xl animate-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(91, 109, 120, 0.2) 0%, rgba(200, 181, 152, 0.18) 48%, transparent 74%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-[6%] w-[560px] h-[560px] rounded-full blur-3xl animate-aura-delayed"
          style={{
            background:
              'radial-gradient(circle, rgba(106, 122, 104, 0.2) 0%, rgba(244, 239, 230, 0.5) 52%, transparent 74%)',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 paper-texture" aria-hidden="true" />

        {/* Flowing organza / voile SVG ribbon curves */}
        <SilkCurve
          variant="wave"
          stroke="#5B6D78"
          opacity={0.28}
          className="absolute -left-24 top-1/4 w-[130%] h-80"
        />
        <SilkCurve
          variant="double"
          stroke="#C8B598"
          opacity={0.34}
          className="absolute -right-24 bottom-10 w-[115%] h-72"
        />

        {/* Ethereal concentric orbital rings */}
        <OrbitalRings
          stroke="#5B6D78"
          opacity={0.26}
          className="hidden md:block absolute right-10 top-20 w-[440px] h-[440px]"
        />
        <FineArtBotanical
          stroke="#6A7A68"
          opacity={0.28}
          className="hidden lg:block absolute left-4 bottom-24 w-40 h-60"
        />
        <LuminousMotes tone="mist" count={12} />

        <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <CollectionHeader collection={c4} light sealText={c4.sealLabel} />

          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-14 lg:gap-10 items-start">
            {c4Albums[0] && (
              <Reveal variant="mask" className="md:col-span-4 md:mt-16">
                <AlbumPlate
                  album={c4Albums[0]}
                  onOpen={onOpenAlbum}
                  tone="light"
                  aspectClass="aspect-[3/4]"
                  accentHex="#556873"
                  showEchoLayer
                  frostedCaption
                  sizeLabel="Váy trắng"
                />
              </Reveal>
            )}

            {c4Albums[1] && (
              <Reveal delay={120} variant="mask" className="md:col-span-5">
                <AlbumPlate
                  album={c4Albums[1]}
                  onOpen={onOpenAlbum}
                  tone="light"
                  aspectClass="aspect-[3/4]"
                  accentHex="#5C6E5A"
                  showSecondaryInset
                  showEchoLayer
                  frostedCaption
                  insetPosition="right"
                  sizeLabel="Hoa cỏ"
                />
              </Reveal>
            )}

            {c4Albums[2] && (
              <Reveal delay={200} variant="mask" className="md:col-span-3 md:mt-32">
                <AlbumPlate
                  album={c4Albums[2]}
                  onOpen={onOpenAlbum}
                  tone="light"
                  aspectClass="aspect-[4/5]"
                  accentHex="#556873"
                  frostedCaption
                  sizeLabel="Nắng sớm"
                />
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* GROUP 05 — SEASONAL EDITORIAL (Velvet Burgundy Noir × Silver Frost Geometry) */}
      <section
        id={`collection-${c5.id}`}
        className="relative bg-[#190E11] text-[#F5EFEA] py-24 md:py-32 scroll-mt-28 overflow-x-clip overflow-y-hidden"
      >
        <div
          className="pointer-events-none absolute top-0 right-[12%] w-[580px] h-[540px] rounded-full blur-3xl animate-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 38, 53, 0.34) 0%, rgba(212, 184, 168, 0.1) 52%, transparent 74%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-10 left-[8%] w-[460px] h-[460px] rounded-full blur-3xl animate-aura-delayed"
          style={{
            background:
              'radial-gradient(circle, rgba(216, 212, 206, 0.12) 0%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        {/* Minimal haute-couture star compass accents (no cartoon Christmas icons) */}
        <StarCompass
          stroke="#DEC3B4"
          className="hidden md:block absolute left-10 top-36 w-9 h-9 opacity-45"
        />
        <StarCompass
          stroke="#D8D4CE"
          className="hidden md:block absolute right-12 bottom-28 w-11 h-11 opacity-40"
        />
        <SilkCurve
          variant="wave"
          stroke="#DEC3B4"
          opacity={0.18}
          className="absolute -left-20 top-1/2 w-[125%] h-64"
        />
        <LuminousMotes tone="ivory" count={12} />
        <div className="pointer-events-none absolute inset-0 film-grain opacity-[0.038]" aria-hidden="true" />

        <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <CollectionHeader collection={c5} sealText={c5.sealLabel} />

          <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-14 lg:gap-12 items-center">
            {c5Albums[0] && (
              <Reveal variant="mask" className="md:col-span-7">
                <AlbumPlate
                  album={c5Albums[0]}
                  onOpen={onOpenAlbum}
                  tone="dark"
                  aspectClass="aspect-[4/3] sm:aspect-[16/11]"
                  accentHex="#DEC3B4"
                  showSecondaryInset
                  showEchoLayer
                  insetPosition="right"
                  sizeLabel="Sắc đỏ lễ hội"
                />
              </Reveal>
            )}

            {c5Albums[1] && (
              <Reveal delay={140} variant="mask" className="md:col-span-5 md:pl-6">
                <AlbumPlate
                  album={c5Albums[1]}
                  onOpen={onOpenAlbum}
                  tone="dark"
                  aspectClass="aspect-[3/4]"
                  accentHex="#D8D4CE"
                  showSecondaryInset
                  insetPosition="left"
                  sizeLabel="Mùa đông"
                />
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
