import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getAlbumById } from '../data/portfolioData';
import { DriveImage } from './DriveImage';
import { CornerBrackets, EditorialRule } from './EditorialMarks';
import { LuminousMotes, SilkCurve, StarCompass } from './AtmosphereLayers';
import { Reveal } from './Reveal';

interface SelectedWorksSectionProps {
  onOpenAlbum: (albumId: string) => void;
}

const FEATURED_IDS = [
  { id: 'hong-nhan-giua-thac-ngan', role: 'Editorial Thời Trang', note: 'Sắc đỏ & thác trắng' },
  { id: 'mong-co', role: 'Di Sản Việt', note: 'Tà áo cổ phục xanh' },
  { id: 'huyen-anh', role: 'Á Đông Huyền Bí', note: 'Kimono đen – đỏ' },
];

export const SelectedWorksSection: React.FC<SelectedWorksSectionProps> = ({
  onOpenAlbum,
}) => {
  const featured = FEATURED_IDS.map((f) => ({
    ...f,
    album: getAlbumById(f.id),
  })).filter((item) => Boolean(item.album));

  return (
    <section
      id="selected-works"
      className="relative bg-[#13100E] text-[#F4EFE6] overflow-x-clip overflow-y-hidden"
    >
      {/* Editorial Marquee Ribbon Divider */}
      <div className="border-y border-[#C8B598]/24 py-3.5 overflow-hidden bg-[#0D0B0A]">
        <div className="flex w-max animate-marquee whitespace-nowrap items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-10 pr-10 text-[11px] tracking-[0.28em] uppercase text-[#C8B598]/85"
            >
              <span>Tuyển chọn tiêu biểu</span>
              <StarCompass className="w-3.5 h-3.5 shrink-0" stroke="#C8B598" />
              <span className="font-editorial italic text-base tracking-[0.06em] normal-case text-[#F4EFE6]/92">
                Editorial Thời Trang
              </span>
              <span className="w-1.5 h-1.5 rotate-45 border border-[#C8B598]/60" />
              <span>Di Sản Việt</span>
              <StarCompass className="w-3.5 h-3.5 shrink-0" stroke="#C8B598" />
              <span className="font-editorial italic text-base tracking-[0.06em] normal-case text-[#F4EFE6]/92">
                Editorial Á Đông Huyền Bí
              </span>
              <span className="w-1.5 h-1.5 rotate-45 border border-[#C8B598]/60" />
              <span>Chân Dung Mộng Mơ</span>
              <StarCompass className="w-3.5 h-3.5 shrink-0" stroke="#C8B598" />
              <span className="font-editorial italic text-base tracking-[0.06em] normal-case text-[#F4EFE6]/92">
                Editorial Mùa Lễ Hội
              </span>
              <span className="w-1.5 h-1.5 rotate-45 border border-[#C8B598]/60" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-20 md:py-32">
        {/* Soft atmospheric layers */}
        <div
          className="pointer-events-none absolute top-16 left-1/3 w-[520px] h-[420px] rounded-full blur-3xl animate-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(200, 181, 152, 0.12) 0%, rgba(110, 29, 39, 0.1) 48%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        <SilkCurve
          variant="loop"
          stroke="#C8B598"
          opacity={0.18}
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-[90%] h-80"
        />
        <LuminousMotes tone="silver" count={8} />
        <div className="pointer-events-none absolute inset-0 film-grain opacity-[0.032]" aria-hidden="true" />

        <Reveal>
          <EditorialRule index="I" label="Tuyển chọn nổi bật · Ngôn ngữ ánh sáng" tone="dark" />
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-editorial font-light text-4xl sm:text-5xl lg:text-7xl leading-[0.94] tracking-tight text-[#F4EFE6]">
                Tác phẩm <span className="italic text-[#E8D7BE]">Nổi bật</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm text-[#BDB5AA] leading-relaxed max-w-md lg:ml-auto">
                Ba thế giới thị giác tiêu biểu mở đầu cho cuốn artbook số của Tera Trần — giao thoa giữa ánh sáng điện ảnh, lụa cổ phục Việt và chiều sâu bí ẩn Á Đông.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Asymmetrical Layered Triptych */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          {featured.map(({ album, role, note }, idx) => {
            if (!album) return null;
            const spanClass =
              idx === 0
                ? 'md:col-span-5 lg:col-span-5'
                : idx === 1
                  ? 'md:col-span-4 lg:col-span-4 md:mt-20'
                  : 'md:col-span-3 lg:col-span-3 md:mt-8';
            const aspectClass =
              idx === 0
                ? 'aspect-[3/4]'
                : idx === 1
                  ? 'aspect-[4/5]'
                  : 'aspect-[2/3]';
            const secondary = album.media[1];

            return (
              <Reveal key={album.id} delay={idx * 120} variant="mask" className={spanClass}>
                <button
                  type="button"
                  onClick={() => onOpenAlbum(album.id)}
                  className="group block w-full text-left cursor-pointer"
                >
                  <div className="relative isolate">
                    {/* Fine offset architectural backing plate */}
                    <div
                      className={`pointer-events-none absolute -z-10 border border-[#C8B598]/24 transition-transform duration-700 group-hover:translate-x-1.5 group-hover:translate-y-1.5 ${
                        idx === 0 ? 'inset-3 -right-3 -bottom-3' : 'inset-2 -right-2.5 -bottom-2.5'
                      }`}
                      aria-hidden="true"
                    />
                    <CornerBrackets
                      colorClass="border-[#C8B598]/60"
                      sizeClass="w-4 h-4"
                      offsetClass="-inset-2"
                    />

                    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#1D1917] shadow-[0_22px_50px_rgba(0,0,0,0.45)]`}>
                      <DriveImage
                        driveId={album.cover.driveId}
                        alt={album.cover.alt}
                        size={1200}
                        objectPosition={album.cover.objectPosition}
                        containerClassName="w-full h-full"
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div className="hover-light-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/18 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0D0C]/58 via-transparent to-transparent opacity-45 group-hover:opacity-75 transition-opacity duration-500" />
                      <span className="absolute top-3 left-3 font-condensed text-lg leading-none text-[#F4EFE6] bg-[#0F0D0C]/68 backdrop-blur-md px-2.5 py-1 border border-[#C8B598]/35 tabular-nums">
                        {album.issueNumber}
                      </span>
                      <span className="absolute bottom-3 left-3 text-[10px] tracking-[0.22em] uppercase text-[#E8D7BE]/90">
                        {note}
                      </span>
                    </div>

                    {/* Overlapping tiny detail plate cleanly tucked inside right edge */}
                    {idx === 0 && secondary && (
                      <div className="hidden lg:block absolute right-4 -bottom-9 z-20 w-24 bg-[#13100E]/92 backdrop-blur-md p-1.5 border border-[#C8B598]/42 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5">
                        <div className="aspect-[3/4] overflow-hidden">
                          <DriveImage
                            driveId={secondary.driveId}
                            alt={secondary.alt}
                            size={420}
                            objectPosition="50% 22%"
                            containerClassName="w-full h-full"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className={`mt-5 ${idx === 0 ? 'lg:mt-14' : ''} pt-3.5 border-t border-[#C8B598]/24 flex items-start justify-between gap-3`}>
                    <div>
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8B598]">
                        {role} · {album.year}
                      </p>
                      <h3 className="font-editorial text-2xl lg:text-[28px] text-[#F4EFE6] leading-snug mt-1 group-hover:italic transition-all">
                        {album.title}
                      </h3>
                      <p className="text-xs text-[#B3AEA7] mt-1.5 line-clamp-2 leading-relaxed">
                        {album.excerpt}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-[#C8B598] mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
