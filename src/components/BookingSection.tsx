import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Mail, Send } from 'lucide-react';
import { MODEL_PROFILE } from '../data/portfolioData';
import { EditorialRule } from './EditorialMarks';
import {
  EditorialSeal,
  LuminousMotes,
  OrbitalRings,
  SilkCurve,
  StarCompass,
} from './AtmosphereLayers';
import { Reveal } from './Reveal';

interface BookingSectionProps {
  onNotify: (message: string) => void;
  onOpenCompCard: () => void;
}

interface FormState {
  name: string;
  email: string;
  type: string;
  date: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  onNotify,
  onOpenCompCard,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    type: MODEL_PROFILE.bookingTypes[0],
    date: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Vui lòng nhập họ tên hoặc tên thương hiệu.';
    if (!form.email.trim()) {
      next.email = 'Vui lòng nhập địa chỉ email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Địa chỉ email chưa đúng định dạng.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Vui lòng chia sẻ ngắn gọn ý tưởng buổi chụp (tối thiểu 10 ký tự).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildBriefText = () =>
    [
      `Yêu cầu đặt lịch (Booking) gửi ${MODEL_PROFILE.displayName}`,
      `Người gửi: ${form.name.trim()} (${form.email.trim()})`,
      `Loại hình hợp tác: ${form.type}`,
      `Ngày dự kiến: ${form.date || 'Linh hoạt / Trao đổi thêm'}`,
      '',
      'Concept & nội dung:',
      form.message.trim(),
    ].join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      `[Đặt lịch] ${form.type} — ${form.name.trim()}`
    );
    const body = encodeURIComponent(buildBriefText());
    const mailtoUrl = `mailto:${MODEL_PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setPreparedMailto(mailtoUrl);
    onNotify('Đã tạo bản nháp đặt lịch. Hãy mở ứng dụng email hoặc sao chép nội dung.');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(MODEL_PROFILE.contact.email);
      onNotify('Đã sao chép địa chỉ email.');
    } catch {
      onNotify(MODEL_PROFILE.contact.email);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopiedSummary(true);
      onNotify('Đã sao chép nội dung đặt lịch.');
      window.setTimeout(() => setCopiedSummary(false), 2600);
    } catch {
      onNotify('Không thể tự động sao chép. Vui lòng chọn mở ứng dụng email.');
    }
  };

  return (
    <section
      id="booking"
      className="relative bg-[#0E0B0A] text-[#F4EFE6] py-24 md:py-36 scroll-mt-20 overflow-x-clip overflow-y-hidden"
    >
      <div className="pointer-events-none absolute inset-0 editorial-grid-dark opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-0 left-[10%] w-[560px] h-[520px] rounded-full blur-3xl animate-aura"
        style={{
          background:
            'radial-gradient(circle, rgba(110, 29, 39, 0.28) 0%, rgba(200, 181, 152, 0.1) 52%, transparent 74%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-[8%] w-[480px] h-[440px] rounded-full blur-3xl animate-aura-delayed"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 181, 152, 0.16) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <OrbitalRings
        stroke="#C8B598"
        opacity={0.18}
        className="hidden lg:block absolute -right-28 top-12 w-[540px] h-[540px]"
      />
      <SilkCurve
        variant="wave"
        stroke="#C8B598"
        opacity={0.18}
        className="absolute -left-20 bottom-16 w-[125%] h-64"
      />
      <LuminousMotes tone="gold" count={10} />
      <div className="pointer-events-none absolute inset-0 film-grain opacity-[0.04]" aria-hidden="true" />

      <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
        <Reveal>
          <EditorialRule index="BOOKING" label="Liên hệ & Hợp tác sáng tạo" tone="dark" />
        </Reveal>

        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Editorial Contact Column */}
          <Reveal className="lg:col-span-5 space-y-10 relative">
            <div>
              <div className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] uppercase text-[#C8B598] mb-5">
                <StarCompass className="w-4 h-4 shrink-0" stroke="#C8B598" />
                <span>{MODEL_PROFILE.availability} · {MODEL_PROFILE.location}</span>
              </div>
              <h2 className="font-editorial font-light text-4xl sm:text-5xl lg:text-[58px] leading-[1.02] tracking-tight text-[#F4EFE6] text-balance">
                Cùng tạo nên những{' '}
                <span className="italic text-[#E8D7BE]">khung hình đẹp.</span>
              </h2>
              <p className="mt-5 text-sm text-[#BDB5AA] leading-relaxed max-w-md">
                Rất mong được đồng hành cùng các nhiếp ảnh gia, stylist, thương hiệu và ê-kíp sáng tạo tại Hà Nội và các dự án ngoại tỉnh.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-[#C8B598]/24">
              {/* Email */}
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-[10px] tracking-[0.22em] uppercase text-[#C8B598] mb-1.5">
                    Email trực tiếp
                  </span>
                  <a
                    href={`mailto:${MODEL_PROFILE.contact.email}`}
                    className="font-editorial text-xl sm:text-2xl text-[#F4EFE6] hover:text-[#C8B598] transition-colors break-all"
                  >
                    {MODEL_PROFILE.contact.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Sao chép email"
                  className="w-9 h-9 mt-4 shrink-0 flex items-center justify-center border border-[#C8B598]/35 text-[#C8B598] hover:bg-[#C8B598] hover:text-[#0F0D0C] transition-colors cursor-pointer"
                >
                  <Copy size={14} />
                </button>
              </div>

              {/* Facebook */}
              <div className="pt-5 border-t border-[#C8B598]/15 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[10px] tracking-[0.22em] uppercase text-[#C8B598] mb-1.5">
                    Facebook
                  </span>
                  <a
                    href={MODEL_PROFILE.contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#F4EFE6] hover:text-[#C8B598] transition-colors"
                  >
                    <span>{MODEL_PROFILE.contact.facebookLabel}</span>
                    <ArrowUpRight size={15} className="text-[#C8B598]" />
                  </a>
                </div>
              </div>

              {/* Location & Comp Card PDF */}
              <div className="pt-5 border-t border-[#C8B598]/15 flex items-end justify-between gap-4">
                <div className="space-y-4">
                  <div>
                    <span className="block text-[10px] tracking-[0.22em] uppercase text-[#C8B598] mb-1.5">
                      Khu vực hoạt động
                    </span>
                    <p className="text-sm text-[#F4EFE6]">{MODEL_PROFILE.contact.location}</p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenCompCard}
                    className="inline-flex items-center gap-2 border border-[#C8B598]/45 px-4 py-2 text-[10px] tracking-[0.2em] uppercase text-[#DECBA9] hover:bg-[#C8B598] hover:text-[#0F0D0C] transition-colors cursor-pointer"
                  >
                    <FileDown size={13} />
                    <span>Tải Comp Card (PDF)</span>
                  </button>
                </div>
                <EditorialSeal
                  topText="ĐANG MỞ BOOKING · "
                  bottomText="HÀ NỘI · 2026 · "
                  centerText="26"
                  size={84}
                  tone="dark"
                  className="hidden sm:flex shrink-0"
                />
              </div>
            </div>
          </Reveal>

          {/* Right Frosted Dark-Glass Booking Brief Form */}
          <Reveal delay={120} className="lg:col-span-7 relative">
            <div
              className="pointer-events-none hidden sm:block absolute inset-0 translate-x-3 translate-y-3 border border-[#C8B598]/20"
              aria-hidden="true"
            />
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative border border-[#C8B598]/30 bg-[#151210]/72 backdrop-blur-xl p-6 sm:p-9 lg:p-12 space-y-6 shadow-[0_28px_70px_rgba(0,0,0,0.5)]"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#C8B598]/20">
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#DECBA9]">
                  Biểu mẫu đặt lịch (Booking)
                </span>
                <span className="font-condensed text-sm tracking-[0.14em] text-[#B3AEA7]">
                  BẢN NHÁP EMAIL
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#BEB6AA] mb-2"
                  >
                    Họ tên / Thương hiệu *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                      setPreparedMailto(null);
                    }}
                    placeholder="Tên cá nhân, studio hoặc tạp chí"
                    className="w-full bg-transparent border-b border-[#C8B598]/35 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7770] focus:outline-none focus:border-[#E4D3BA] transition-colors"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#E5989B] mt-1.5">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#BEB6AA] mb-2"
                  >
                    Email liên hệ *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                      setPreparedMailto(null);
                    }}
                    placeholder="you@domain.com"
                    className="w-full bg-transparent border-b border-[#C8B598]/35 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7770] focus:outline-none focus:border-[#E4D3BA] transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#E5989B] mt-1.5">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-type"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#BEB6AA] mb-2"
                  >
                    Loại hình hợp tác
                  </label>
                  <select
                    id="booking-type"
                    value={form.type}
                    onChange={(e) => {
                      setForm({ ...form, type: e.target.value });
                      setPreparedMailto(null);
                    }}
                    className="w-full bg-[#151210] border-b border-[#C8B598]/35 py-2.5 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#E4D3BA] transition-colors cursor-pointer"
                  >
                    {MODEL_PROFILE.bookingTypes.map((option) => (
                      <option key={option} value={option} className="bg-[#151210]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#BEB6AA] mb-2"
                  >
                    Ngày dự kiến
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={form.date}
                    onChange={(e) => {
                      setForm({ ...form, date: e.target.value });
                      setPreparedMailto(null);
                    }}
                    className="w-full bg-transparent border-b border-[#C8B598]/35 py-2.5 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#E4D3BA] transition-colors [color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-message"
                  className="block text-[10px] tracking-[0.22em] uppercase text-[#BEB6AA] mb-2"
                >
                  Concept & Nội dung lời nhắn *
                </label>
                <textarea
                  id="booking-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                    setPreparedMailto(null);
                  }}
                  placeholder="Chia sẻ định hướng hình ảnh, địa điểm, thời gian và yêu cầu dự án..."
                  className="w-full bg-transparent border-b border-[#C8B598]/35 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7E7770] focus:outline-none focus:border-[#E4D3BA] transition-colors resize-none"
                />
                {errors.message && (
                  <p className="text-xs text-[#E5989B] mt-1.5">{errors.message}</p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[11px] text-[#A29B93] leading-relaxed max-w-xs">
                  Website tĩnh sẽ tạo sẵn bản nháp email gửi trực tiếp tới {MODEL_PROFILE.contact.email}.
                </p>

                <button
                  type="submit"
                  className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 bg-[#F4EFE6] text-[#0F0D0C] px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase hover:bg-[#DECBA9] transition-colors cursor-pointer shrink-0"
                >
                  <span className="hover-light-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
                  <Send size={14} className="relative" />
                  <span className="relative">Tạo yêu cầu đặt lịch</span>
                </button>
              </div>

              {/* Honest prepared draft actions that work on all devices */}
              {preparedMailto && (
                <div className="mt-4 pt-5 border-t border-[#C8B598]/30 bg-[#1B1714]/90 p-5 space-y-4">
                  <p className="text-xs text-[#E4D3BA] leading-relaxed">
                    Bản nháp đặt lịch đã sẵn sàng. Nếu máy bạn không tự mở ứng dụng email mặc định, hãy chọn <strong className="font-medium text-[#F4EFE6]">Gửi qua Gmail Web</strong>, sao chép nội dung hoặc nhắn trực tiếp qua Facebook.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(MODEL_PROFILE.contact.email)}&su=${encodeURIComponent(`[Đặt lịch] ${form.type} — ${form.name.trim()}`)}&body=${encodeURIComponent(buildBriefText())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#C8B598] text-[#0F0D0C] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase hover:bg-[#F4EFE6] transition-colors"
                    >
                      <Mail size={14} />
                      <span>Gửi qua Gmail Web</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a
                      href={preparedMailto}
                      className="inline-flex items-center gap-2 border border-[#C8B598]/45 text-[#F4EFE6] px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase hover:border-[#F4EFE6] transition-colors"
                    >
                      <Mail size={14} />
                      <span>Gửi ngay lập tức</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 border border-[#C8B598]/45 text-[#F4EFE6] px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase hover:border-[#F4EFE6] transition-colors cursor-pointer"
                    >
                      {copiedSummary ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedSummary ? 'Đã sao chép' : 'Sao chép tóm tắt'}</span>
                    </button>
                    <a
                      href={MODEL_PROFILE.contact.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#C8B598]/35 text-[#DECBA9] px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase hover:border-[#F4EFE6] hover:text-[#F4EFE6] transition-colors"
                    >
                      <span>Nhắn Facebook</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
