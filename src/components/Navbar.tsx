import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MODEL_PROFILE } from '../data/portfolioData';

interface NavbarProps {
  isPlaying: boolean;
  onToggleAudio: () => void;
  onNavigate: (sectionId: string) => void;
  scrollProgress: number;
}

const NAV_ITEMS = [
  { id: 'selected-works', label: 'Nổi bật' },
  { id: 'portfolio', label: 'Bộ ảnh' },
  { id: 'about', label: 'Về tôi' },
  { id: 'booking', label: 'Đặt lịch' },
];

export const Navbar: React.FC<NavbarProps> = ({
  isPlaying,
  onToggleAudio,
  onNavigate,
  scrollProgress,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0E0B0A]/82 backdrop-blur-xl border-b border-[#C8B598]/22 py-3'
            : 'bg-gradient-to-b from-[#0F0D0C]/80 via-[#0F0D0C]/35 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="font-editorial text-xl md:text-2xl tracking-[0.2em] text-[#F4EFE6] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#C8B598] transition-colors"
            aria-label="Về trang chủ — Tera Trần"
          >
            {MODEL_PROFILE.stageName}
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-9 text-[11px] tracking-[0.24em] uppercase text-[#F4EFE6]/82"
            aria-label="Điều hướng chính"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="relative py-1 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#E6D5BC] transition-colors after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-transparent after:via-[#C8B598] after:to-transparent hover:after:w-full after:transition-all after:duration-400"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Sculptural orbital sound toggle & mobile trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleAudio}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
              title={`${MODEL_PROFILE.audio.trackTitle} — ${isPlaying ? 'Đang phát' : 'Tắt'}`}
              className={`group flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full border text-[10px] tracking-[0.2em] uppercase transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isPlaying
                  ? 'border-[#C8B598] bg-[#C8B598]/15 text-[#F4EFE6] shadow-[0_0_18px_rgba(200,181,152,0.18)]'
                  : 'border-[#F4EFE6]/28 bg-[#0F0D0C]/45 text-[#F4EFE6]/82 hover:border-[#C8B598]/70 hover:text-[#F4EFE6]'
              }`}
            >
              <span className="relative w-6 h-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 28 28"
                  className={`absolute inset-0 w-full h-full ${isPlaying ? 'animate-spin-slow' : ''}`}
                  aria-hidden="true"
                >
                  <circle
                    cx="14"
                    cy="14"
                    r="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    strokeDasharray={isPlaying ? '3 3' : 'none'}
                    opacity={isPlaying ? '0.85' : '0.45'}
                  />
                </svg>
                <span
                  className={`flex items-end gap-[2px] h-2.5 w-2.5 justify-center ${
                    isPlaying ? 'eq-playing' : ''
                  }`}
                  aria-hidden="true"
                >
                  <span className="eq-bar w-[1.5px] h-full bg-current transition-transform" />
                  <span className="eq-bar w-[1.5px] h-2/3 bg-current transition-transform" />
                  <span className="eq-bar w-[1.5px] h-5/6 bg-current transition-transform" />
                </span>
              </span>
              <span>{isPlaying ? 'Nhạc · Bật' : 'Nhạc · Tắt'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              className="md:hidden w-10 h-10 flex items-center justify-center border border-[#C8B598]/35 bg-[#0F0D0C]/55 text-[#F4EFE6] cursor-pointer"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Fine metallic scroll progress line */}
        <div
          className="absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#6E1D27] via-[#C8B598] to-[#F4EFE6] transition-transform duration-150 origin-left"
          style={{ width: '100%', transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </header>

      {/* Fullscreen Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-[#0D0A0A] text-[#F4EFE6] transition-all duration-500 flex flex-col justify-between p-8 md:hidden overflow-hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-35"
          style={{ background: 'radial-gradient(circle, #6E1D27 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between">
          <span className="font-editorial text-xl tracking-[0.22em]">
            {MODEL_PROFILE.stageName}
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Đóng menu"
            className="w-11 h-11 flex items-center justify-center border border-[#C8B598]/35 text-[#F4EFE6]"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="relative flex flex-col gap-5 my-auto" aria-label="Điều hướng di động">
          {NAV_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="flex items-baseline gap-5 text-left py-2.5 border-b border-[#C8B598]/18 group cursor-pointer"
            >
              <span className="font-condensed text-sm tracking-[0.16em] text-[#C8B598] tabular-nums">
                0{idx + 1}
              </span>
              <span className="font-editorial text-4xl font-light tracking-wide text-[#F4EFE6] group-hover:italic transition-all">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="relative space-y-1.5 text-xs text-[#B3AEA7] tracking-[0.08em]">
          <p className="text-[#F4EFE6] font-medium">
            {MODEL_PROFILE.fullName} ({MODEL_PROFILE.displayName})
          </p>
          <p>
            {MODEL_PROFILE.profession} · {MODEL_PROFILE.location}
          </p>
          <div className="pt-2 flex flex-col gap-1.5">
            <a
              href={`mailto:${MODEL_PROFILE.contact.email}`}
              className="text-[#C8B598] hover:text-[#F4EFE6] transition-colors break-all"
            >
              {MODEL_PROFILE.contact.email}
            </a>
            <a
              href={MODEL_PROFILE.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B3AEA7] hover:text-[#F4EFE6] transition-colors"
            >
              {MODEL_PROFILE.contact.facebookLabel}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
