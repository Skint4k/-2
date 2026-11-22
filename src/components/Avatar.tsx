import { useId } from 'react';
import { hashString, mulberry32 } from '../lib/rng';

const BG_PAIRS: [string, string][] = [
  ['#E8B6B9', '#D48F94'],
  ['#9BBCB7', '#5F8A84'],
  ['#F4CFD1', '#C99599'],
  ['#B7D0CC', '#6E918C'],
  ['#D48F94', '#8A4A50'],
  ['#F5E9E2', '#C9B3A6'],
  ['#8FA8A5', '#3E5A56'],
  ['#E0A3A8', '#7A4B4F'],
];

const HAIR = ['#23160E', '#3E2C1F', '#5F4936', '#7A5540', '#17100B'];

interface AvatarProps {
  /** seed string for generative faces, or a data:/https: URL, or null for default seed */
  seed: string | null | undefined;
  size?: number;
  className?: string;
  alt?: string;
}

export default function Avatar({ seed, size = 48, className = '', alt = '' }: AvatarProps) {
  const rawId = useId().replace(/[:]/g, '');
  const src = seed ?? 'warmwave-default';

  if (src.startsWith('data:') || src.startsWith('http')) {
    return (
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={`rounded-full object-cover ${className}`}
        style={{ width: size, height: size }}
        draggable={false}
      />
    );
  }

  const hash = hashString(src);
  const rng = mulberry32(hash);
  const [bg1, bg2] = BG_PAIRS[hash % BG_PAIRS.length];
  const face = ['#F5E9E2', '#EFD5C8', '#E9CBB8', '#F0C9CB'][hash % 4];
  const hair = HAIR[Math.floor(rng() * HAIR.length)];
  const hairStyle = hash % 3;
  const glasses = hash % 7 === 0;
  const grin = hash % 5 === 2;

  return (
    <svg viewBox="0 0 96 96" width={size} height={size} className={`rounded-full ${className}`} style={{ overflow: 'hidden', display: 'block' }} role="img" aria-label={alt}>
      <defs>
        <linearGradient id={`ab${rawId}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={bg1} />
          <stop offset="1" stopColor={bg2} />
        </linearGradient>
      </defs>
      <rect width="96" height="96" fill={`url(#ab${rawId})`} />
      {/* face */}
      <circle cx="48" cy="55" r="26" fill={face} />
      {/* hair */}
      {hairStyle === 0 && (
        <path d="M22 50 Q20 24 48 22 Q76 24 74 50 Q63 37 48 38 Q33 37 22 50 Z" fill={hair} />
      )}
      {hairStyle === 1 && (
        <>
          <path d="M22 50 Q20 24 48 22 Q76 24 74 50 Q63 38 48 39 Q33 38 22 50 Z" fill={hair} />
          <circle cx="48" cy="18" r="8.5" fill={hair} />
        </>
      )}
      {hairStyle === 2 && (
        <path d="M20 52 Q22 20 52 20 Q78 22 76 54 Q68 36 46 37 Q28 39 20 52 Z" fill={hair} />
      )}
      {/* eyes */}
      {grin ? (
        <>
          <path d="M33 56 Q37.5 51.5 42 56" stroke="#23160E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M54 56 Q58.5 51.5 63 56" stroke="#23160E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="37.5" cy="54" r="2.9" fill="#23160E" />
          <circle cx="58.5" cy="54" r="2.9" fill="#23160E" />
        </>
      )}
      {/* glasses */}
      {glasses && (
        <g stroke="#23160E" strokeWidth="2.2" fill="none" opacity="0.9">
          <circle cx="37.5" cy="54.5" r="6.4" />
          <circle cx="58.5" cy="54.5" r="6.4" />
          <line x1="44" y1="54.5" x2="52" y2="54.5" />
        </g>
      )}
      {/* smile */}
      <path d="M40 66.5 Q48 72 56 66.5" stroke="#23160E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* blush */}
      <ellipse cx="31.5" cy="62.5" rx="4.4" ry="2.3" fill="#E8B6B9" opacity="0.8" />
      <ellipse cx="64.5" cy="62.5" rx="4.4" ry="2.3" fill="#E8B6B9" opacity="0.8" />
    </svg>
  );
}
