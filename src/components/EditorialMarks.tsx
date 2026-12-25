import React from 'react';

interface CornerBracketsProps {
  colorClass?: string;
  sizeClass?: string;
  offsetClass?: string;
}

/**
 * Fine editorial corner registration brackets framing photographic plates.
 */
export const CornerBrackets: React.FC<CornerBracketsProps> = ({
  colorClass = 'border-[#C8B598]/60',
  sizeClass = 'w-4 h-4',
  offsetClass = '-inset-2',
}) => (
  <div className={`pointer-events-none absolute ${offsetClass}`} aria-hidden="true">
    <span className={`absolute top-0 left-0 ${sizeClass} border-t border-l ${colorClass}`} />
    <span className={`absolute top-0 right-0 ${sizeClass} border-t border-r ${colorClass}`} />
    <span className={`absolute bottom-0 left-0 ${sizeClass} border-b border-l ${colorClass}`} />
    <span className={`absolute bottom-0 right-0 ${sizeClass} border-b border-r ${colorClass}`} />
  </div>
);

interface CrosshairProps {
  className?: string;
  stroke?: string;
}

/**
 * Subtle print-house registration crosshair mark.
 */
export const CrosshairMark: React.FC<CrosshairProps> = ({
  className = 'w-5 h-5',
  stroke = 'currentColor',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="5" stroke={stroke} strokeWidth="0.75" opacity="0.65" />
    <line x1="12" y1="1" x2="12" y2="23" stroke={stroke} strokeWidth="0.75" opacity="0.7" />
    <line x1="1" y1="12" x2="23" y2="12" stroke={stroke} strokeWidth="0.75" opacity="0.7" />
  </svg>
);

interface SectionRuleProps {
  tone?: 'dark' | 'light' | 'crimson';
  label?: string;
  index?: string;
}

export const EditorialRule: React.FC<SectionRuleProps> = ({
  tone = 'dark',
  label,
  index,
}) => {
  const lineColor =
    tone === 'light'
      ? 'bg-[#2C2520]/20'
      : tone === 'crimson'
        ? 'bg-[#F5EFEA]/22'
        : 'bg-[#C8B598]/30';
  const textColor =
    tone === 'light'
      ? 'text-[#3A322C]/75'
      : tone === 'crimson'
        ? 'text-[#F5EFEA]/70'
        : 'text-[#C8B598]/80';

  return (
    <div className="flex items-center gap-4 w-full">
      {index && (
        <span className={`font-condensed text-sm tracking-[0.14em] tabular-nums shrink-0 ${textColor}`}>
          {index}
        </span>
      )}
      <div className={`h-px flex-1 ${lineColor}`} />
      {label && (
        <span className={`text-[11px] tracking-[0.24em] uppercase shrink-0 ${textColor}`}>
          {label}
        </span>
      )}
    </div>
  );
};
