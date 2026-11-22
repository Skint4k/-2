import { useId, useMemo } from 'react';
import { hashString, mulberry32 } from '../lib/rng';

interface CoverProps {
  seed: string | number;
  palette: [string, string, string];
  className?: string;
  rounded?: string;
}

/** Generative album artwork — every seed draws a unique WarmWave cover. */
export default function Cover({ seed, palette, className = '', rounded = 'rounded-xl' }: CoverProps) {
  const rawId = useId().replace(/[:]/g, '');
  const hash = typeof seed === 'number' ? seed : hashString(seed);
  const rng = useMemo(() => mulberry32(hash), [hash]);
  const art = useMemo(() => buildArt(rng, palette), [rng, palette]);

  const [c1, c2, c3] = palette;
  return (
    <svg viewBox="0 0 120 120" className={`${rounded} ${className}`} style={{ overflow: 'hidden', display: 'block' }} role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`bg${rawId}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c3} />
          <stop offset="1" stopColor={shade(c3, -14)} />
        </linearGradient>
        <radialGradient id={`sun${rawId}`} cx="0.5" cy="0.42" r="0.62">
          <stop offset="0" stopColor={c1} />
          <stop offset="0.75" stopColor={c1} stopOpacity="0.85" />
          <stop offset="1" stopColor={c1} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`vin${rawId}`} cx="0.5" cy="0.45" r="0.85">
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.42" />
        </radialGradient>
        <filter id={`gr${rawId}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="n" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="120" height="120" fill={`url(#bg${rawId})`} />
      {art}
      <rect width="120" height="120" fill={`url(#vin${rawId})`} />
      <rect width="120" height="120" filter={`url(#gr${rawId})`} opacity="0.16" />
    </svg>
  );
}

function shade(hex: string, amt: number): string {
  const n = hex.replace('#', '');
  const num = parseInt(n.length === 3 ? n.split('').map((c) => c + c).join('') : n, 16);
  let r = (num >> 16) + amt, g = ((num >> 8) & 0xff) + amt, b = (num & 0xff) + amt;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

function buildArt(rng: () => number, palette: [string, string, string]) {
  const [c1, c2] = palette;
  const pattern = Math.floor(rng() * 6);
  const el: JSX.Element[] = [];
  const key = (i: number) => `a${i}`;

  if (pattern === 0) {
    // — sun + horizon —
    el.push(<circle key={key(0)} cx="60" cy="52" r="27" fill={c1} opacity="0.95" />);
    [0, 1, 2].forEach((i) => {
      el.push(<rect key={key(10 + i)} x="20" y={56 + i * 6} width="80" height={2.6 + i} fill="#1A110B" opacity="0.9" />);
    });
    el.push(<line key={key(3)} x1="0" y1="74" x2="120" y2="74" stroke={c2} strokeWidth="2.4" opacity="0.9" />);
    [82, 90, 99, 109].forEach((y, i) => {
      el.push(<line key={key(20 + i)} x1={18 - i * 6} y1={y} x2={102 + i * 6} y2={y} stroke={c2} strokeWidth={1.6 - i * 0.3} opacity={0.75 - i * 0.18} />);
    });
    // birds
    el.push(<path key={key(4)} d="M34 30 q4 -4 8 0 M46 22 q3.5 -3.5 7 0" stroke={c1} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.9" />);
  } else if (pattern === 1) {
    // — layered waves —
    for (let i = 0; i < 5; i++) {
      const y = 38 + i * 15;
      const amp = 6 + rng() * 9;
      const phase = rng() * 40;
      el.push(
        <path
          key={key(i)}
          d={`M -10 ${y} C 22 ${y - amp}, 40 ${y + amp}, 66 ${y} S 100 ${y - amp + phase * 0.05}, 132 ${y}`}
          stroke={i % 2 === 0 ? c1 : c2}
          strokeWidth={4.6 - i * 0.7}
          fill="none"
          opacity={0.9 - i * 0.16}
          strokeLinecap="round"
        />
      );
    }
    el.push(<circle key={key(9)} cx="88" cy="24" r="7" fill={c2} opacity="0.95" />);
  } else if (pattern === 2) {
    // — synthwave grid —
    el.push(<circle key={key(0)} cx="60" cy="56" r="24" fill={c1} opacity="0.9" />);
    [48, 54, 60].forEach((y, i) => {
      el.push(<rect key={key(10 + i)} x="28" y={y} width="64" height={2.2 + i} fill="#1A110B" opacity="0.95" />);
    });
    const vpX = 60, horizon = 70;
    for (let i = -4; i <= 4; i++) {
      el.push(<line key={key(20 + i)} x1={vpX} y1={horizon} x2={60 + i * 26} y2="122" stroke={c2} strokeWidth="1.7" opacity="0.85" />);
    }
    [74, 82, 92, 104, 118].forEach((y) => {
      el.push(<line key={key(40 + y)} x1="0" y1={y} x2="120" y2={y} stroke={c2} strokeWidth="1.5" opacity="0.8" />);
    });
    el.push(<line key={key(50)} x1="0" y1={horizon} x2="120" y2={horizon} stroke={c1} strokeWidth="2.4" />);
  } else if (pattern === 3) {
    // — concentric orbit rings —
    for (let i = 6; i >= 1; i--) {
      el.push(<circle key={key(i)} cx="66" cy="46" r={i * 7.4} fill="none" stroke={c1} strokeWidth={i % 2 ? 1.6 : 3.1} opacity={0.24 + i * 0.1} />);
    }
    el.push(<circle key={key(20)} cx="66" cy="46" r="6.5" fill={c2} />);
    el.push(<circle key={key(21)} cx={30 + rng() * 22} cy={78 + rng() * 18} r="3.4" fill={c2} opacity="0.9" />);
    el.push(<path key={key(22)} d="M10 108 L48 84 L78 108 Z" fill="#000" opacity="0.32" />);
  } else if (pattern === 4) {
    // — equalizer monolith —
    const n = 8;
    for (let i = 0; i < n; i++) {
      const h = 14 + rng() * 62;
      const w = 8.2;
      const x = 12 + i * 12.4;
      el.push(<rect key={key(i)} x={x} y={112 - h} width={w} height={h} rx="2.4" fill={i % 3 === 2 ? c2 : c1} opacity={0.82 + rng() * 0.18} />);
    }
    el.push(<line key={key(30)} x1="0" y1="112" x2="120" y2="112" stroke={c2} strokeWidth="1.6" opacity="0.7" />);
  } else {
    // — crescent moon —
    el.push(<circle key={key(0)} cx="78" cy="32" r="17" fill={c1} />);
    el.push(<circle key={key(1)} cx="85" cy="27" r="14" fill="#1A110B" opacity="0.92" />);
    for (let i = 0; i < 11; i++) {
      el.push(<circle key={key(10 + i)} cx={rng() * 112 + 4} cy={rng() * 62 + 4} r={rng() * 1.5 + 0.5} fill="#F5E9E2" opacity={0.35 + rng() * 0.6} />);
    }
    el.push(<path key={key(30)} d="M0 96 Q30 76 62 92 T120 88 L120 120 L0 120 Z" fill="#000" opacity="0.4" />);
    el.push(<path key={key(31)} d="M0 106 Q40 90 74 104 T120 102" stroke={c2} strokeWidth="1.8" fill="none" opacity="0.8" />);
  }
  return <g>{el}</g>;
}
