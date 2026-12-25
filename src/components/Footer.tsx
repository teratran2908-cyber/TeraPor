import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { MODEL_PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative bg-[#0A0808] text-[#B3AEA7] border-t border-[#C8B598]/18">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end pb-12 border-b border-[#C8B598]/14">
          <div className="md:col-span-6">
            <p className="font-editorial text-4xl sm:text-5xl tracking-[0.06em] text-[#F4EFE6] leading-none">
              {MODEL_PROFILE.stageName}
            </p>
            <p className="font-editorial italic text-xl text-[#C8B598] mt-2">
              {MODEL_PROFILE.tagline}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-[11px] tracking-[0.2em] uppercase">
            <button
              type="button"
              onClick={() => onNavigate('selected-works')}
              className="hover:text-[#F4EFE6] transition-colors cursor-pointer"
            >
              Nổi bật
            </button>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="hover:text-[#F4EFE6] transition-colors cursor-pointer"
            >
              Bộ ảnh
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-[#F4EFE6] transition-colors cursor-pointer"
            >
              Về tôi
            </button>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="hover:text-[#F4EFE6] transition-colors cursor-pointer"
            >
              Đặt lịch
            </button>
          </div>

          <div className="md:col-span-2 md:flex md:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('hero')}
              aria-label="Lên đầu trang"
              className="inline-flex items-center gap-2 border border-[#C8B598]/30 px-4 py-2.5 text-[10px] tracking-[0.22em] uppercase text-[#F4EFE6] hover:border-[#C8B598] hover:text-[#C8B598] transition-colors cursor-pointer"
            >
              <span>Đầu trang</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] tracking-[0.14em] text-[#8E8881]">
          <p>
            © {new Date().getFullYear()} {MODEL_PROFILE.fullName} ({MODEL_PROFILE.displayName}) · {MODEL_PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${MODEL_PROFILE.contact.email}`}
              className="hover:text-[#F4EFE6] transition-colors"
            >
              {MODEL_PROFILE.contact.email}
            </a>
            <a
              href={MODEL_PROFILE.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F4EFE6] transition-colors"
            >
              <span>Facebook</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
