import React from 'react';
import { MODEL_PROFILE } from '../data/portfolioData';
import { DriveImage } from './DriveImage';
import { CornerBrackets, CrosshairMark, EditorialRule } from './EditorialMarks';
import {
  EditorialSeal,
  FineArtBotanical,
  OrbitalRings,
  SilkCurve,
} from './AtmosphereLayers';
import { FileDown } from 'lucide-react';
import { Reveal } from './Reveal';

interface AboutProfileSectionProps {
  onOpenCompCard: () => void;
}

export const AboutProfileSection: React.FC<AboutProfileSectionProps> = ({
  onOpenCompCard,
}) => {
  return (
    <section
      id="about"
      className="relative bg-[#F2ECE1] text-[#1D1916] py-24 md:py-36 scroll-mt-20 overflow-x-clip overflow-y-hidden"
    >
      <div className="pointer-events-none absolute inset-0 heritage-lattice opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 paper-texture" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-16 left-[12%] w-[520px] h-[520px] rounded-full blur-3xl animate-aura"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 181, 152, 0.25) 0%, rgba(114, 34, 42, 0.08) 52%, transparent 74%)',
        }}
        aria-hidden="true"
      />
      <OrbitalRings
        stroke="#72222A"
        opacity={0.18}
        className="hidden lg:block absolute -left-24 top-28 w-[520px] h-[520px]"
      />
      <SilkCurve
        variant="double"
        stroke="#2C4A43"
        opacity={0.16}
        className="absolute -right-24 bottom-20 w-[110%] h-64"
      />
      <FineArtBotanical
        stroke="#72222A"
        opacity={0.2}
        className="hidden md:block absolute right-10 top-32 w-36 h-56"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
        <Reveal>
          <EditorialRule index="HỒ SƠ" label="Hồ sơ người mẫu & Comp Card" tone="light" />
        </Reveal>

        {/* Asymmetrical Editorial Portrait + Agency Bio */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Layered Portrait Comp */}
          <Reveal variant="mask" className="lg:col-span-5 relative pb-14 sm:pb-10">
            <div
              className="pointer-events-none absolute top-5 left-5 right-[-14px] bottom-2 border border-[#72222A]/30 hidden sm:block"
              aria-hidden="true"
            />
            <div className="relative">
              <CornerBrackets
                colorClass="border-[#2C2520]/45"
                sizeClass="w-5 h-5"
                offsetClass="-inset-2.5"
              />
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#E5DEC9] shadow-[0_24px_60px_rgba(44,37,32,0.18)]">
                <DriveImage
                  driveId={MODEL_PROFILE.aboutPortrait.driveId}
                  alt={MODEL_PROFILE.aboutPortrait.alt}
                  size={1400}
                  tone="light"
                  objectPosition={MODEL_PROFILE.aboutPortrait.objectPosition}
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#5C5349]">
                <span>{MODEL_PROFILE.aboutPortrait.caption}</span>
                <span className="font-condensed text-xs text-[#72222A]">NO. 2006</span>
              </div>
            </div>

            {/* Rotating fine-art seal stamp tucked inside top-right */}
            <div className="hidden sm:block absolute -top-7 right-2 z-20">
              <EditorialSeal
                topText="HỒ SƠ NGƯỜI MẪU · "
                bottomText="HÀ NỘI · EST. 2006 · "
                centerText="TT"
                size={88}
                tone="light"
              />
            </div>

            {/* Overlapping frosted secondary detail portrait tucked safely inside width */}
            <div className="hidden sm:block absolute right-4 -bottom-4 w-28 md:w-32 bg-[#F7F2E9]/94 backdrop-blur-md p-1.5 border border-[#2C2520]/22 shadow-2xl z-20">
              <div className="aspect-[3/4] overflow-hidden">
                <DriveImage
                  driveId={MODEL_PROFILE.secondaryPortrait.driveId}
                  alt={MODEL_PROFILE.secondaryPortrait.alt}
                  size={600}
                  tone="light"
                  objectPosition={MODEL_PROFILE.secondaryPortrait.objectPosition}
                  containerClassName="w-full h-full"
                />
              </div>
              <p className="text-[9px] tracking-[0.16em] uppercase text-[#5C5349] mt-1.5 text-center truncate">
                {MODEL_PROFILE.secondaryPortrait.caption}
              </p>
            </div>
          </Reveal>

          {/* Right Typography, Measurements & Agency Card */}
          <Reveal delay={120} className="lg:col-span-7 lg:pl-10">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#72222A] mb-4">
              <CrosshairMark className="w-4 h-4 shrink-0" stroke="#72222A" />
              <span>Giới thiệu · Nghệ thuật hiện diện</span>
            </div>

            <h2 className="font-editorial font-light text-4xl sm:text-5xl lg:text-[62px] leading-[0.95] tracking-tight text-[#1D1916]">
              {MODEL_PROFILE.fullName}
              <span className="block italic text-[#72222A] mt-1">
                {MODEL_PROFILE.displayName}
              </span>
            </h2>

            <p className="font-editorial italic text-xl sm:text-2xl text-[#3E362F] mt-5 leading-snug">
              {MODEL_PROFILE.about.headline}
            </p>

            <div className="mt-6 space-y-4 text-sm sm:text-[15px] text-[#4C443C] leading-relaxed max-w-2xl">
              {MODEL_PROFILE.about.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Agency Measurements Frosted Comp Card Strip */}
            <div className="mt-10 p-6 sm:p-8 border border-[#2C2520]/18 bg-[#F8F4ED]/72 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-3 border-b border-[#2C2520]/14">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#72222A]">
                  Số đo người mẫu · Comp Card
                </p>
                <button
                  type="button"
                  onClick={onOpenCompCard}
                  className="inline-flex items-center gap-2 border border-[#72222A]/45 bg-[#F6F2EA] px-3.5 py-1.5 text-[10px] tracking-[0.18em] uppercase text-[#72222A] hover:bg-[#72222A] hover:text-[#F4EFE6] transition-colors cursor-pointer"
                >
                  <FileDown size={13} />
                  <span>Tải Comp Card (PDF)</span>
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {MODEL_PROFILE.stats.map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <span className="block text-[10px] tracking-[0.24em] uppercase text-[#5C5349]">
                      {stat.label}
                    </span>
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="font-condensed text-4xl sm:text-5xl font-normal leading-none text-[#1D1916]">
                        {stat.value}
                      </span>
                      <span className="font-condensed text-sm tracking-[0.12em] text-[#72222A]">
                        {stat.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary Dossier Details */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
              {MODEL_PROFILE.secondaryStats.map((item) => (
                <div key={item.label} className="pb-3 border-b border-[#2C2520]/12">
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#665C52]">
                    {item.label}
                  </span>
                  <span className="block text-sm font-medium text-[#1D1916] mt-1">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Strengths & Collaboration Disciplines Row */}
        <div className="mt-20 pt-12 border-t border-[#2C2520]/20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {MODEL_PROFILE.about.strengths.map((s) => (
              <Reveal key={s.index}>
                <span className="font-condensed text-2xl text-[#72222A] tabular-nums">
                  {s.index}
                </span>
                <h3 className="font-editorial text-2xl text-[#1D1916] mt-2">
                  {s.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#4F473E] mt-2">
                  {s.description}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="lg:col-span-4 lg:pl-8 lg:border-l border-[#2C2520]/18">
            <span className="block text-[10px] tracking-[0.24em] uppercase text-[#72222A] mb-4">
              Lĩnh vực hợp tác
            </span>
            <p className="font-editorial text-lg leading-loose text-[#2C2520]">
              {MODEL_PROFILE.about.fields.join(' · ')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
