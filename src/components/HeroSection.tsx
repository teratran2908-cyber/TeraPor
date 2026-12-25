import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight } from 'lucide-react';
import { MODEL_PROFILE } from '../data/portfolioData';
import { DriveImage } from './DriveImage';
import { CornerBrackets, CrosshairMark } from './EditorialMarks';
import {
  EditorialSeal,
  LuminousMotes,
  OrbitalRings,
  SilkCurve,
  StarCompass,
} from './AtmosphereLayers';

interface HeroSectionProps {
  onOpenAlbum: (albumId: string) => void;
  onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAlbum, onExplore }) => {
  const slides = MODEL_PROFILE.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6800);
    return () => window.clearInterval(id);
  }, [slides.length]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 1.1) {
        setParallaxY(window.scrollY);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeSlide = slides[activeIndex];
  const nextSlide = slides[(activeIndex + 1) % slides.length];
  const echoSlide = slides[(activeIndex + 2) % slides.length];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-[#0C0909] text-[#F4EFE6] overflow-x-clip overflow-y-hidden flex flex-col justify-between pt-24 md:pt-28"
    >
      {/* Multi-layer dreamlike atmospheric backdrops */}
      <div className="pointer-events-none absolute inset-0 editorial-grid-dark opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-[8%] w-[640px] h-[640px] rounded-full blur-3xl animate-aura"
        style={{
          background:
            'radial-gradient(circle, rgba(110, 29, 39, 0.34) 0%, rgba(200, 181, 152, 0.14) 44%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 -left-24 w-[520px] h-[520px] rounded-full blur-3xl animate-aura-delayed"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 181, 152, 0.18) 0%, rgba(44, 74, 67, 0.1) 50%, transparent 74%)',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 film-grain opacity-[0.04]" aria-hidden="true" />

      {/* Drifting optical starlight / dust motes */}
      <LuminousMotes tone="gold" count={14} />

      {/* Sweeping couture silk curve crossing behind hero */}
      <SilkCurve
        variant="wave"
        stroke="#C8B598"
        opacity={0.26}
        className="absolute -left-20 top-1/3 w-[125%] h-80 hidden md:block"
      />

      {/* Rotating concentric orbital ellipses framing right stage */}
      <div
        className="pointer-events-none hidden lg:block absolute right-[2%] top-14 w-[610px] h-[610px]"
        style={{ transform: `translate3d(0, ${parallaxY * 0.12}px, 0)` }}
      >
        <OrbitalRings stroke="#C8B598" opacity={0.34} className="w-full h-full" />
      </div>

      {/* Main Asymmetrical Artbook Cover Split */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 lg:px-14 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-6 md:py-10">
        {/* Left Editorial Typography Zone */}
        <div
          className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center relative"
          style={{ transform: `translate3d(0, ${parallaxY * 0.05}px, 0)` }}
        >
          {/* Top artbook dossier line */}
          <div className="flex items-center gap-3 mb-7 text-[11px] tracking-[0.24em] uppercase text-[#D8C6AB]">
            <StarCompass className="w-5 h-5 shrink-0" stroke="#C8B598" />
            <span>Lưu Trữ Giấc Mơ · Vol. 01</span>
            <span className="h-px w-10 bg-[#C8B598]/45 hidden sm:inline-block" />
            <span className="hidden sm:inline font-condensed tracking-[0.18em] text-[#F4EFE6]/80">
              {MODEL_PROFILE.estLabel}
            </span>
          </div>

          {/* Monumental Display Headline with layered metallic framing */}
          <div className="relative">
            <h1 className="font-editorial font-light text-[#F4EFE6] leading-[0.86] tracking-[0.02em] text-[clamp(3.8rem,8.8vw,7.8rem)]">
              <span className="block drop-shadow-[0_4px_24px_rgba(200,181,152,0.12)]">
                TERA
              </span>
              <span className="block italic text-[#EADBC4] pl-6 sm:pl-14 lg:pl-20">
                TRẦN
              </span>
            </h1>

            {/* Floating rotating circular publication seal */}
            <div className="hidden sm:block absolute right-0 md:right-4 -top-4">
              <EditorialSeal
                topText="LƯU TRỮ NGHỆ THUẬT · "
                bottomText="HÀ NỘI · EST. 2006 · "
                centerText={activeSlide.issue}
                size={112}
                tone="dark"
              />
            </div>
          </div>

          {/* Subtle frosted metallic rule & poetic tagline */}
          <div className="mt-7 flex items-center gap-4">
            <CrosshairMark className="w-4 h-4 shrink-0 text-[#C8B598]" stroke="#C8B598" />
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#F4EFE6]/92 leading-[1.24]">
              “{MODEL_PROFILE.tagline}”
            </p>
          </div>

          {/* Compact structured metadata lines */}
          <div className="mt-7 pt-6 border-t border-[#C8B598]/24 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] tracking-[0.22em] uppercase text-[#C4BCB1]">
            <span className="text-[#F4EFE6]">{MODEL_PROFILE.profession}</span>
            <span aria-hidden="true" className="text-[#C8B598]">·</span>
            <span>{MODEL_PROFILE.location}</span>
            <span aria-hidden="true" className="text-[#C8B598]">·</span>
            <span>{MODEL_PROFILE.estLabel}</span>
          </div>

          <p className="mt-4 text-sm text-[#BDB6AC] leading-relaxed max-w-md">
            {MODEL_PROFILE.vietnameseTagline}
          </p>

          {/* Subtle glassmorphic micro-annotation */}
          <div className="mt-5 inline-flex items-center gap-3 self-start px-3.5 py-2 border border-[#C8B598]/22 bg-[#F4EFE6]/[0.03] backdrop-blur-sm text-[10px] tracking-[0.2em] uppercase text-[#C8B598]/90 tabular-nums">
            <span>21.0285° N · 105.8542° E</span>
            <span className="w-px h-3 bg-[#C8B598]/35" />
            <span>Nghệ thuật ánh sáng</span>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="group relative overflow-hidden inline-flex items-center gap-3 bg-[#F4EFE6] text-[#0F0D0C] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase hover:bg-[#DECBA9] transition-colors cursor-pointer"
            >
              <span className="hover-light-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
              <span className="relative">Khám phá Portfolio</span>
              <ArrowRight
                size={15}
                className="relative transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              type="button"
              onClick={() => onOpenAlbum(activeSlide.albumId)}
              className="group inline-flex items-center gap-2.5 border border-[#C8B598]/50 bg-[#0F0D0C]/45 backdrop-blur-sm text-[#F4EFE6] px-6 py-3.5 text-[11px] tracking-[0.2em] uppercase hover:border-[#F4EFE6] hover:bg-[#F4EFE6]/8 transition-colors cursor-pointer"
            >
              <span>Mở bộ {activeSlide.issue}</span>
              <ArrowDownRight
                size={15}
                className="text-[#C8B598] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </button>
          </div>
        </div>

        {/* Right Multi-Layer Surreal Photographic Stage */}
        <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center lg:justify-end">
          {/* Vertical rotated margin label */}
          <div
            className="hidden xl:flex flex-col items-center gap-4 absolute -left-8 top-1/2 -translate-y-1/2 z-20"
            aria-hidden="true"
          >
            <span className="w-px h-14 bg-gradient-to-b from-transparent to-[#C8B598]/60" />
            <span className="writing-vertical rotate-180 text-[10px] tracking-[0.34em] uppercase text-[#C8B598]/85 whitespace-nowrap">
              {MODEL_PROFILE.fullName} · Tuyển tập lưu trữ
            </span>
            <span className="w-px h-14 bg-gradient-to-t from-transparent to-[#C8B598]/60" />
          </div>

          <div className="relative w-full max-w-[460px] lg:max-w-[500px] xl:max-w-[520px] pb-14 sm:pb-12 lg:pr-8">
            {/* Layer 1: Subtle translucent echo photograph shifted behind right edge */}
            <div
              className="hidden md:block pointer-events-none absolute -top-7 -right-8 w-[64%] aspect-[3/4] overflow-hidden border border-[#C8B598]/22 opacity-30"
              style={{ transform: `translate3d(0, ${parallaxY * -0.06}px, 0)` }}
              aria-hidden="true"
            >
              <DriveImage
                driveId={echoSlide.driveId}
                alt=""
                size={600}
                objectPosition={echoSlide.objectPosition}
                containerClassName="w-full h-full"
                className="grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-[#0C0909]/35" />
            </div>

            {/* Layer 2: Architectural metallic offset double frame */}
            <div
              className="pointer-events-none absolute top-5 -right-2 sm:top-6 sm:-right-4 w-[90%] h-[86%] border border-[#C8B598]/35"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-6 -left-6 hidden sm:flex items-center gap-2 z-20"
              aria-hidden="true"
            >
              <span className="font-condensed text-7xl font-light leading-none text-[#E4D3BA]/40 tabular-nums">
                {activeSlide.issue}
              </span>
            </div>

            {/* Layer 3: Primary Hero Portrait Frame */}
            <div
              className="relative z-10"
              style={{ transform: `translate3d(0, ${parallaxY * -0.03}px, 0)` }}
            >
              <CornerBrackets
                colorClass="border-[#DECBA9]/80"
                sizeClass="w-5 h-5"
                offsetClass="-inset-2.5"
              />

              <button
                type="button"
                onClick={() => onOpenAlbum(activeSlide.albumId)}
                className="group relative block w-full aspect-[3/4] overflow-hidden bg-[#171412] text-left cursor-pointer shadow-[0_28px_70px_rgba(0,0,0,0.65)]"
                aria-label={`Mở bộ ảnh ${activeSlide.title}`}
              >
                {slides.map((slide, idx) => (
                  <div
                    key={slide.driveId}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                      idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <DriveImage
                      driveId={slide.driveId}
                      alt={slide.title}
                      size={1600}
                      objectPosition={slide.objectPosition}
                      eager={idx === 0}
                      containerClassName="w-full h-full"
                      className={idx === activeIndex ? 'animate-kenburns' : ''}
                    />
                  </div>
                ))}

                {/* Delicate atmospheric glow sheen */}
                <div
                  className="pointer-events-none absolute inset-0 z-10 opacity-30 mix-blend-screen"
                  style={{
                    background:
                      'radial-gradient(circle at 80% 15%, rgba(244, 239, 230, 0.25) 0%, transparent 50%)',
                  }}
                />

                {/* Measured gradient scrim at bottom for readable caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0C0909]/92 via-[#0C0909]/48 to-transparent z-20" />

                {/* Floating frosted editorial caption bar inside main plate */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-5 md:p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.24em] uppercase text-[#DECBA9] mb-1">
                      {activeSlide.caption}
                    </p>
                    <h2 className="font-editorial text-2xl md:text-3xl font-normal text-[#F4EFE6] leading-tight">
                      {activeSlide.title}
                    </h2>
                  </div>
                  <span className="shrink-0 w-10 h-10 border border-[#F4EFE6]/40 bg-[#0F0D0C]/45 backdrop-blur-sm flex items-center justify-center text-[#F4EFE6] group-hover:bg-[#F4EFE6] group-hover:text-[#0F0D0C] transition-colors">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </button>
            </div>

            {/* Layer 4: Overlapping Frosted Secondary Frame (Next Plate Preview) */}
            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % slides.length)}
              className="hidden sm:block group absolute -left-10 lg:-left-16 bottom-3 z-30 w-36 md:w-44 bg-[#171412]/80 backdrop-blur-md p-2 border border-[#C8B598]/45 shadow-[0_20px_50px_rgba(0,0,0,0.6)] cursor-pointer transition-transform duration-500 hover:-translate-y-1.5"
              style={{ transform: `translate3d(0, ${parallaxY * -0.09}px, 0)` }}
              aria-label={`Xem ảnh bìa kế tiếp: ${nextSlide.title}`}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <DriveImage
                  driveId={nextSlide.driveId}
                  alt={nextSlide.title}
                  size={600}
                  objectPosition={nextSlide.objectPosition}
                  containerClassName="w-full h-full"
                  className="transition-transform duration-700 group-hover:scale-106"
                />
              </div>
              <div className="pt-2.5 pb-1 px-1 flex items-center justify-between text-left gap-2">
                <span className="text-[9px] tracking-[0.18em] uppercase text-[#C8B598] shrink-0">
                  Tiếp · {nextSlide.issue}
                </span>
                <span className="text-[11px] font-editorial italic text-[#F4EFE6]/90 truncate">
                  {nextSlide.title}
                </span>
              </div>
            </button>

            {/* Minimal Slide Index Switcher */}
            <div className="absolute right-0 lg:right-8 bottom-0 flex items-center gap-1.5 z-30">
              {slides.map((slide, idx) => (
                <button
                  key={slide.albumId}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Chọn ảnh bìa ${slide.issue}: ${slide.title}`}
                  className={`flex items-center gap-2 py-1.5 px-2.5 text-[11px] font-condensed tracking-[0.14em] tabular-nums transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'text-[#F4EFE6] border-b border-[#C8B598] bg-[#C8B598]/10'
                      : 'text-[#B3AEA7]/65 hover:text-[#F4EFE6] border-b border-transparent'
                  }`}
                >
                  <span>{slide.issue}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Archive Overview Strip with bespoke circular scroll cue */}
      <div className="relative z-10 border-t border-[#C8B598]/22 bg-[#0E0B0A]/75 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-4 flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.2em] uppercase text-[#B8B0A4]">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 tabular-nums">
            <span>
              <strong className="text-[#F4EFE6] font-condensed text-sm tracking-[0.1em] mr-2">
                05
              </strong>
              Bộ sưu tập
            </span>
            <span>
              <strong className="text-[#F4EFE6] font-condensed text-sm tracking-[0.1em] mr-2">
                12
              </strong>
              Bộ ảnh
            </span>
            <span>
              <strong className="text-[#F4EFE6] font-condensed text-sm tracking-[0.1em] mr-2">
                60
              </strong>
              Khung hình
            </span>
            <span className="hidden sm:inline">
              <strong className="text-[#F4EFE6] font-condensed text-sm tracking-[0.1em] mr-2">
                170
              </strong>
              CM Chiều cao
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('selected-works');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-3 text-[#DECBA9] hover:text-[#F4EFE6] transition-colors cursor-pointer"
          >
            <span>Cuộn để khám phá</span>
            <span className="w-7 h-7 rounded-full border border-[#C8B598]/55 flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
              <ArrowDown size={12} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
