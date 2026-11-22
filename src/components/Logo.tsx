import { Link } from 'react-router-dom';

interface LogoProps {
  size?: number;
  withWord?: boolean;
  to?: string | null;
}

/** WarmWave mark: a hand-drawn ring, a sage wave and a blush sun. */
export default function Logo({ size = 40, withWord = false, to = '/' }: LogoProps) {
  const mark = (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ww-ring" x1="8" y1="8" x2="56" y2="56">
          <stop offset="0" stopColor="#E8B6B9" />
          <stop offset="1" stopColor="#9BBCB7" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="21" stroke="url(#ww-ring)" strokeWidth="5.2" />
      <path d="M15 34.5c4.6-8 9.2-8 13.8 0s9.2 8 13.8 0 6.9-6 9.4-2" stroke="#9BBCB7" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="4.2" fill="#E8B6B9" />
    </svg>
  );

  const content = withWord ? (
    <span className="flex items-center gap-3 select-none">
      {mark}
      <span className="font-display font-semibold leading-none tracking-tight" style={{ fontSize: size * 0.52 }}>
        <span className="text-cream">Warm</span>
        <span className="text-gradient">Wave</span>
      </span>
    </span>
  ) : (
    mark
  );

  if (!to) return <span className="inline-flex">{content}</span>;
  return (
    <Link to={to} aria-label="WarmWave — на главную" className="inline-flex items-center">
      {content}
    </Link>
  );
}
