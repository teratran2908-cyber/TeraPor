import React from 'react';

interface LuminousMotesProps {
  tone?: 'gold' | 'silver' | 'ivory' | 'crimson' | 'mist';
  count?: number;
  className?: string;
}

const MOTE_PRESETS = [
  { top: '12%', left: '8%', size: 2.5, dur: '11s', delay: '0s' },
  { top: '24%', left: '22%', size: 3.5, dur: '14s', delay: '-3s' },
  { top: '16%', left: '48%', size: 2, dur: '10s', delay: '-5s' },
  { top: '34%', left: '68%', size: 4, dur: '15s', delay: '-2s' },
  { top: '20%', left: '86%', size: 2.5, dur: '12s', delay: '-7s' },
  { top: '48%', left: '14%', size: 3, dur: '13s', delay: '-4s' },
  { top: '56%', left: '38%', size: 2, dur: '16s', delay: '-8s' },
  { top: '46%', left: '82%', size: 3.5, dur: '12s', delay: '-1s' },
  { top: '72%', left: '26%', size: 4.5, dur: '17s', delay: '-6s' },
  { top: '68%', left: '62%', size: 2.5, dur: '11s', delay: '-9s' },
  { top: '82%', left: '44%', size: 3, dur: '14s', delay: '-3s' },
  { top: '78%', left: '88%', size: 2, dur: '13s', delay: '-5s' },
  { top: '38%', left: '92%', size: 3, dur: '15s', delay: '-4s' },
  { top: '88%', left: '12%', size: 2.5, dur: '12s', delay: '-2s' },
];

/**
 * Subtle drifting starlight & dust motes rendered as refined optical points.
 */
export const LuminousMotes: React.FC<LuminousMotesProps> = ({
  tone = 'gold',
  count = 12,
  className = '',
}) => {
  const colorMap: Record<NonNullable<LuminousMotesProps['tone']>, string> = {
    gold: 'rgba(228, 211, 186, 0.75)',
    silver: 'rgba(216, 212, 206, 0.72)',
    ivory: 'rgba(244, 239, 230, 0.75)',
    crimson: 'rgba(218, 160, 164, 0.65)',
    mist: 'rgba(91, 109, 120, 0.42)',
  };
  const glowMap: Record<NonNullable<LuminousMotesProps['tone']>, string> = {
    gold: '0 0 12px 2px rgba(200, 181, 152, 0.35)',
    silver: '0 0 12px 2px rgba(216, 212, 206, 0.32)',
    ivory: '0 0 10px 2px rgba(244, 239, 230, 0.3)',
    crimson: '0 0 12px 2px rgba(139, 38, 53, 0.35)',
    mist: '0 0 10px 2px rgba(91, 109, 120, 0.2)',
  };

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {MOTE_PRESETS.slice(0, count).map((mote, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-mote"
          style={
            {
              top: mote.top,
              left: mote.left,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              backgroundColor: colorMap[tone],
              boxShadow: glowMap[tone],
              '--mote-dur': mote.dur,
              '--mote-delay': mote.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

interface SilkCurveProps {
  className?: string;
  stroke?: string;
  opacity?: number;
  variant?: 'wave' | 'loop' | 'double';
}

/**
 * Flowing couture silk-ribbon contour lines evoking motion, chiffon, and wind.
 */
export const SilkCurve: React.FC<SilkCurveProps> = ({
  className = '',
  stroke = '#C8B598',
  opacity = 0.28,
  variant = 'wave',
}) => (
  <svg
    viewBox="0 0 900 320"
    fill="none"
    preserveAspectRatio="none"
    className={`pointer-events-none animate-ribbon ${className}`}
    style={{ opacity }}
    aria-hidden="true"
  >
    {variant === 'wave' && (
      <>
        <path
          d="M-40 240 C 160 60, 340 310, 560 120 C 710 -10, 820 190, 940 90"
          stroke={stroke}
          strokeWidth="0.9"
        />
        <path
          d="M-40 258 C 170 84, 355 325, 575 138 C 725 12, 830 208, 940 112"
          stroke={stroke}
          strokeWidth="0.55"
          opacity="0.55"
          strokeDasharray="4 6"
        />
      </>
    )}
    {variant === 'loop' && (
      <>
        <path
          d="M-20 180 C 200 10, 390 290, 580 140 C 690 50, 740 260, 920 120"
          stroke={stroke}
          strokeWidth="0.85"
        />
        <path
          d="M40 280 C 250 110, 410 30, 620 200 C 760 310, 840 140, 940 20"
          stroke={stroke}
          strokeWidth="0.5"
          opacity="0.6"
        />
      </>
    )}
    {variant === 'double' && (
      <>
        <path
          d="M-40 80 C 210 260, 470 -40, 940 210"
          stroke={stroke}
          strokeWidth="0.9"
        />
        <path
          d="M-40 104 C 225 280, 485 -18, 940 232"
          stroke={stroke}
          strokeWidth="0.55"
          opacity="0.55"
        />
        <path
          d="M-40 128 C 240 298, 500 6, 940 254"
          stroke={stroke}
          strokeWidth="0.35"
          opacity="0.35"
        />
      </>
    )}
  </svg>
);

interface EditorialSealProps {
  topText?: string;
  bottomText?: string;
  centerText?: string;
  tone?: 'dark' | 'light' | 'crimson';
  size?: number;
  className?: string;
}

/**
 * Refined haute-couture publication seal stamp rotating imperceptibly slowly.
 */
export const EditorialSeal: React.FC<EditorialSealProps> = ({
  topText = 'TERA TRẦN ARCHIVE · ',
  bottomText = 'HANOI · EST. 2006 · ',
  centerText = '01',
  tone = 'dark',
  size = 108,
  className = '',
}) => {
  const stroke =
    tone === 'light'
      ? '#72222A'
      : tone === 'crimson'
        ? '#E6CFC4'
        : '#C8B598';
  const fill =
    tone === 'light'
      ? '#2C2520'
      : '#F4EFE6';
  const pathId = `seal-circle-${centerText.replace(/\W/g, '')}-${size}-${tone}`;

  return (
    <div
      className={`pointer-events-none select-none relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle cx="60" cy="60" r="54" fill="none" stroke={stroke} strokeWidth="0.6" opacity="0.55" />
        <circle cx="60" cy="60" r="32" fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.4" strokeDasharray="2 4" />
        <text
          fill={fill}
          fontSize="7.4"
          letterSpacing="2.6"
          opacity="0.78"
          fontFamily="Be Vietnam Pro, sans-serif"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {`${topText}${bottomText}`}
          </textPath>
        </text>
      </svg>
      <span
        className="absolute font-condensed text-base tracking-[0.14em] tabular-nums"
        style={{ color: stroke }}
      >
        {centerText}
      </span>
    </div>
  );
};

interface OrbitalRingsProps {
  stroke?: string;
  className?: string;
  opacity?: number;
}

/**
 * Fine-art concentric celestial orbital ellipses.
 */
export const OrbitalRings: React.FC<OrbitalRingsProps> = ({
  stroke = '#C8B598',
  className = '',
  opacity = 0.28,
}) => (
  <svg
    viewBox="0 0 500 500"
    fill="none"
    className={`pointer-events-none ${className}`}
    style={{ opacity }}
    aria-hidden="true"
  >
    <g className="animate-spin-slow" style={{ transformOrigin: '250px 250px' }}>
      <ellipse cx="250" cy="250" rx="220" ry="150" stroke={stroke} strokeWidth="0.7" />
      <circle cx="470" cy="250" r="3" fill={stroke} opacity="0.85" />
    </g>
    <g className="animate-spin-reverse-slow" style={{ transformOrigin: '250px 250px' }}>
      <ellipse
        cx="250"
        cy="250"
        rx="185"
        ry="218"
        stroke={stroke}
        strokeWidth="0.55"
        strokeDasharray="3 8"
      />
      <circle cx="250" cy="32" r="2.2" fill={stroke} opacity="0.7" />
    </g>
    <circle cx="250" cy="250" r="126" stroke={stroke} strokeWidth="0.45" opacity="0.5" />
  </svg>
);

interface FineArtBotanicalProps {
  stroke?: string;
  className?: string;
  opacity?: number;
}

/**
 * Minimal monoline fine-art botanical contour (gallery line art, never cartoon).
 */
export const FineArtBotanical: React.FC<FineArtBotanicalProps> = ({
  stroke = '#2C4A43',
  className = '',
  opacity = 0.26,
}) => (
  <svg
    viewBox="0 0 220 320"
    fill="none"
    className={`pointer-events-none ${className}`}
    style={{ opacity }}
    aria-hidden="true"
  >
    <path
      d="M110 305 C 108 240, 96 180, 118 110 C 128 76, 134 44, 128 18"
      stroke={stroke}
      strokeWidth="0.9"
    />
    <path
      d="M107 224 C 66 210, 44 176, 48 142 C 78 152, 98 180, 108 214"
      stroke={stroke}
      strokeWidth="0.75"
    />
    <path
      d="M111 174 C 154 156, 178 124, 176 92 C 146 102, 126 130, 112 162"
      stroke={stroke}
      strokeWidth="0.75"
    />
    <path
      d="M117 118 C 82 96, 72 68, 86 42 C 108 58, 118 82, 118 108"
      stroke={stroke}
      strokeWidth="0.7"
    />
    <path
      d="M126 52 C 144 38, 152 24, 148 10"
      stroke={stroke}
      strokeWidth="0.6"
      strokeDasharray="2 4"
    />
  </svg>
);

interface StarCompassProps {
  stroke?: string;
  className?: string;
}

/**
 * Refined haute-couture geometric starlight compass (for seasonal & celestial marks).
 */
export const StarCompass: React.FC<StarCompassProps> = ({
  stroke = '#C8B598',
  className = 'w-8 h-8',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M24 2 L26.2 21.8 L46 24 L26.2 26.2 L24 46 L21.8 26.2 L2 24 L21.8 21.8 Z"
      stroke={stroke}
      strokeWidth="0.85"
    />
    <line x1="10" y1="10" x2="38" y2="38" stroke={stroke} strokeWidth="0.55" opacity="0.55" />
    <line x1="38" y1="10" x2="10" y2="38" stroke={stroke} strokeWidth="0.55" opacity="0.55" />
    <circle cx="24" cy="24" r="3" stroke={stroke} strokeWidth="0.7" opacity="0.8" />
  </svg>
);
