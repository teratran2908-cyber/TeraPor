import React, { useEffect, useState } from 'react';
import { FileDown, Loader2, Printer, X } from 'lucide-react';
import { getAlbumById, MODEL_PROFILE } from '../data/portfolioData';
import { downloadCompCardPdf } from '../utils/exportCompCardPdf';
import { DriveImage } from './DriveImage';

interface CompCardModalProps {
  onClose: () => void;
  onNotify?: (message: string) => void;
}

const PORTFOLIO_URL = 'https://teratran2908-cyber.github.io/portfolio/';
const HIGHLIGHT_ALBUM_IDS = ['hong-nhan-giua-thac-ngan', 'mong-co', 'huyen-anh'];

export const CompCardModal: React.FC<CompCardModalProps> = ({ onClose, onNotify }) => {
  const [downloading, setDownloading] = useState(false);
  const highlights = HIGHLIGHT_ALBUM_IDS.map((id) => getAlbumById(id)).filter(Boolean);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCompCardPdf();
      onNotify?.('Đã tải xuống file TERA-TRAN-Comp-Card.pdf.');
    } catch {
      onNotify?.('Chưa tạo được PDF tự động. Vui lòng thử nút In / Lưu PDF.');
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-[75] bg-[#0B0909]/88 backdrop-blur-md flex flex-col overflow-hidden comp-card-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Hồ sơ người mẫu / Comp Card (PDF)"
    >
      {/* Screen-only toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 px-5 md:px-10 py-4 bg-[#0E0B0A] border-b border-[#C8B598]/24 shrink-0">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#DECBA9]">
            Comp Card · Khổ A4 (1 trang)
          </p>
          <p className="text-xs text-[#A8A097] mt-0.5">
            Tải trực tiếp file PDF sạch sẽ, không dính thanh công cụ hay trang thừa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="inline-flex items-center gap-2 bg-[#F4EFE6] text-[#0F0D0C] px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-[#DECBA9] transition-colors cursor-pointer disabled:opacity-65 disabled:cursor-wait"
          >
            {downloading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <FileDown size={14} />
            )}
            <span>{downloading ? 'Đang tạo PDF...' : 'Tải file PDF'}</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 border border-[#C8B598]/45 text-[#F4EFE6] px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase hover:border-[#F4EFE6] transition-colors cursor-pointer"
          >
            <Printer size={14} />
            <span className="hidden sm:inline">In</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bản xem trước Comp Card"
            className="w-10 h-10 flex items-center justify-center border border-[#C8B598]/35 text-[#F4EFE6] hover:border-[#F4EFE6] transition-colors cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>
      </div>

      {/* Scrollable Preview Stage */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start">
        <div
          id="comp-card-print-sheet"
          className="w-full max-w-[820px] bg-[#F6F2EA] text-[#1D1916] shadow-[0_28px_80px_rgba(0,0,0,0.65)] border border-[#2C2520]/20 p-6 sm:p-10"
        >
          {/* Top Header */}
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#2C2520]/22">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#72222A] mb-1">
                Hồ sơ người mẫu · Comp Card
              </p>
              <h2 className="font-editorial font-light text-4xl sm:text-5xl leading-[0.95] tracking-tight text-[#1D1916]">
                {MODEL_PROFILE.stageName}
              </h2>
              <p className="font-editorial italic text-xl text-[#4C443C] mt-1">
                {MODEL_PROFILE.fullName} — {MODEL_PROFILE.profession}
              </p>
            </div>
            <div className="text-left sm:text-right text-[11px] leading-relaxed text-[#4C443C]">
              <p className="font-medium text-[#1D1916]">{MODEL_PROFILE.location}</p>
              <p>{MODEL_PROFILE.contact.email}</p>
              <p>{MODEL_PROFILE.contact.facebookLabel}</p>
            </div>
          </div>

          {/* Main Grid: Lead Portrait + Measurements & Bio */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-5">
              <div className="aspect-[3/4] overflow-hidden bg-[#E5DEC9] border border-[#2C2520]/15">
                <DriveImage
                  driveId={MODEL_PROFILE.aboutPortrait.driveId}
                  alt={MODEL_PROFILE.aboutPortrait.alt}
                  size={1000}
                  eager
                  tone="light"
                  objectPosition={MODEL_PROFILE.aboutPortrait.objectPosition}
                  containerClassName="w-full h-full"
                />
              </div>
              <p className="text-[9px] tracking-[0.18em] uppercase text-[#665C52] mt-2">
                {MODEL_PROFILE.aboutPortrait.caption}
              </p>
            </div>

            <div className="sm:col-span-7 flex flex-col gap-5">
              {/* Primary Measurements */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3.5 px-4 bg-[#EFE9DD] border border-[#2C2520]/14">
                {MODEL_PROFILE.stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="block text-[9px] tracking-[0.18em] uppercase text-[#665C52]">
                      {stat.label}
                    </span>
                    <span className="font-condensed text-2xl text-[#1D1916] tabular-nums">
                      {stat.value}
                      <span className="text-[11px] text-[#72222A] ml-0.5">{stat.unit}</span>
                    </span>
                  </div>
                ))}
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs border-b border-[#2C2520]/14 pb-4">
                <div>
                  <span className="text-[9px] tracking-[0.18em] uppercase text-[#665C52] block">
                    Năm sinh
                  </span>
                  <span className="font-medium text-[#1D1916]">{MODEL_PROFILE.birthYear}</span>
                </div>
                <div>
                  <span className="text-[9px] tracking-[0.18em] uppercase text-[#665C52] block">
                    Cân nặng
                  </span>
                  <span className="font-medium text-[#1D1916]">57 kg</span>
                </div>
                <div>
                  <span className="text-[9px] tracking-[0.18em] uppercase text-[#665C52] block">
                    Trạng thái
                  </span>
                  <span className="font-medium text-[#72222A]">{MODEL_PROFILE.availability}</span>
                </div>
                <div>
                  <span className="text-[9px] tracking-[0.18em] uppercase text-[#665C52] block">
                    Khu vực
                  </span>
                  <span className="font-medium text-[#1D1916]">{MODEL_PROFILE.location}</span>
                </div>
              </div>

              {/* Concise Real Bio */}
              <div>
                <p className="text-[9px] tracking-[0.2em] uppercase text-[#72222A] mb-1.5">
                  Giới thiệu
                </p>
                <p className="text-[12px] leading-relaxed text-[#3E362F]">
                  {MODEL_PROFILE.about.paragraphs[0]}
                </p>
              </div>

              {/* Disciplines */}
              <div>
                <p className="text-[9px] tracking-[0.2em] uppercase text-[#72222A] mb-1.5">
                  Lĩnh vực hợp tác
                </p>
                <p className="text-[12px] leading-relaxed text-[#2C2520]">
                  {MODEL_PROFILE.about.fields.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Selected Real Works Strip */}
          <div className="mt-6 pt-5 border-t border-[#2C2520]/18">
            <p className="text-[9px] tracking-[0.22em] uppercase text-[#72222A] mb-3">
              Bộ ảnh tiêu biểu (12 bộ ảnh · 60 khung hình trên Portfolio)
            </p>
            <div className="grid grid-cols-3 gap-4">
              {highlights.map((album) => {
                if (!album) return null;
                return (
                  <div key={album.id}>
                    <div className="aspect-[3/4] overflow-hidden bg-[#E5DEC9] border border-[#2C2520]/14">
                      <DriveImage
                        driveId={album.cover.driveId}
                        alt={album.cover.alt}
                        size={720}
                        eager
                        tone="light"
                        objectPosition={album.cover.objectPosition}
                        containerClassName="w-full h-full"
                      />
                    </div>
                    <p className="font-editorial text-sm text-[#1D1916] mt-1.5 leading-snug">
                      {album.title}
                    </p>
                    <p className="text-[9px] tracking-[0.14em] uppercase text-[#665C52]">
                      {album.category} · {album.media.length} ảnh
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Link */}
          <div className="mt-5 pt-3 border-t border-[#2C2520]/15 flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.14em] text-[#5C5349]">
            <span>Portfolio trực tuyến: {PORTFOLIO_URL}</span>
            <span>{MODEL_PROFILE.stageName} · EST. {MODEL_PROFILE.birthYear}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
