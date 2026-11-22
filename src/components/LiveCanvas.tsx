import { useEffect, useRef } from 'react';
import type { LiveChannel } from '../data/personas';

const hash01 = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

interface Star { x: number; y: number; r: number; p: number }

function makeStars(w: number, h: number, count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    x: hash01(i * 3 + 1) * w,
    y: hash01(i * 3 + 2) * h * 0.52,
    r: hash01(i * 3 + 3) * 1.25 + 0.35,
    p: hash01(i * 7 + 5) * Math.PI * 2,
  }));
}

function drawStars(ctx: CanvasRenderingContext2D, stars: Star[], t: number) {
  for (const s of stars) {
    ctx.globalAlpha = 0.35 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.7 + s.p));
    ctx.fillStyle = '#F5E9E2';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawSynthwave(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, stars: Star[]) {
  const horizon = h * 0.62;
  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, '#171008');
  sky.addColorStop(0.55, '#432430');
  sky.addColorStop(1, '#8A4B52');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizon + 1);
  drawStars(ctx, stars, t);
  // sun
  const sunR = h * 0.24;
  const sunY = horizon - sunR * 0.25;
  const sunG = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
  sunG.addColorStop(0, '#F5E9E2');
  sunG.addColorStop(0.45, '#E8B6B9');
  sunG.addColorStop(1, '#D48F94');
  ctx.fillStyle = sunG;
  ctx.beginPath();
  ctx.arc(w / 2, sunY, sunR, 0, Math.PI * 2);
  ctx.fill();
  // slits across the sun's lower half
  ctx.fillStyle = '#241219';
  for (let i = 0; i < 5; i++) {
    const y = sunY + 2 + i * 6.2 + ((t * 7) % 6.2);
    if (y < horizon) ctx.fillRect(w / 2 - sunR, y, sunR * 2, 1.4 + i * 0.75);
  }
  // mountains
  ctx.fillStyle = '#221016';
  ctx.beginPath();
  ctx.moveTo(0, horizon);
  ctx.lineTo(w * 0.1, horizon - h * 0.13);
  ctx.lineTo(w * 0.2, horizon - h * 0.04);
  ctx.lineTo(w * 0.3, horizon - h * 0.17);
  ctx.lineTo(w * 0.42, horizon);
  ctx.closePath();
  ctx.moveTo(w, horizon);
  ctx.lineTo(w * 0.88, horizon - h * 0.1);
  ctx.lineTo(w * 0.78, horizon - h * 0.03);
  ctx.lineTo(w * 0.68, horizon - h * 0.15);
  ctx.lineTo(w * 0.56, horizon);
  ctx.closePath();
  ctx.fill();
  // ground
  ctx.fillStyle = '#160D0A';
  ctx.fillRect(0, horizon, w, h - horizon);
  // horizon glow
  ctx.save();
  ctx.shadowColor = '#E8B6B9';
  ctx.shadowBlur = 22;
  ctx.strokeStyle = '#F4CFD1';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, horizon);
  ctx.lineTo(w, horizon);
  ctx.stroke();
  ctx.restore();
  // perspective fan
  ctx.strokeStyle = 'rgba(232,182,185,0.75)';
  ctx.lineWidth = 1.15;
  for (let i = -9; i <= 9; i++) {
    ctx.beginPath();
    ctx.moveTo(w / 2, horizon);
    ctx.lineTo(w / 2 + i * w * 0.085, h);
    ctx.stroke();
  }
  // approaching horizontal lines
  for (let k = 0; k < 10; k++) {
    const p = ((k + (t * 0.55) % 1) / 10);
    const y = horizon + Math.pow(p, 2.35) * (h - horizon);
    ctx.globalAlpha = 0.15 + p * 0.75;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawOcean(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, stars: Star[]) {
  // sky + moon
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#101614');
  sky.addColorStop(0.5, '#1C2A28');
  sky.addColorStop(1, '#0D1312');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  drawStars(ctx, stars, t);
  const mx = w * 0.78, my = h * 0.2, mr = h * 0.1;
  const moonG = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 3);
  moonG.addColorStop(0, 'rgba(245,233,226,0.9)');
  moonG.addColorStop(0.25, 'rgba(245,233,226,0.28)');
  moonG.addColorStop(1, 'rgba(245,233,226,0)');
  ctx.fillStyle = moonG;
  ctx.fillRect(mx - mr * 3, my - mr * 3, mr * 6, mr * 6);
  ctx.fillStyle = '#F5E9E2';
  ctx.beginPath();
  ctx.arc(mx, my, mr, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#101614';
  ctx.beginPath();
  ctx.arc(mx + mr * 0.4, my - mr * 0.15, mr * 0.85, 0, Math.PI * 2);
  ctx.fill(); // crescent bite
  // moon reflection
  for (let i = 0; i < 16; i++) {
    const y = h * 0.46 + i * (h * 0.033);
    const wob = Math.sin(t * 1.9 + i * 1.4) * w * 0.018;
    ctx.globalAlpha = 0.5 - i * 0.028;
    ctx.strokeStyle = '#F5E9E2';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(mx - w * 0.028 + wob, y);
    ctx.lineTo(mx + w * 0.028 + wob, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // layered waves
  const layers = [
    { y: 0.55, amp: 0.045, freq: 0.018, speed: 0.9, color: '#9BBCB7', lw: 2.6, alpha: 0.75 },
    { y: 0.66, amp: 0.055, freq: 0.014, speed: 1.25, color: '#E8B6B9', lw: 3.4, alpha: 0.7 },
    { y: 0.78, amp: 0.05, freq: 0.02, speed: 0.7, color: '#B7D0CC', lw: 4.4, alpha: 0.55 },
    { y: 0.9, amp: 0.06, freq: 0.011, speed: 1.5, color: '#F5E9E2', lw: 5.2, alpha: 0.4 },
  ];
  for (const L of layers) {
    ctx.globalAlpha = L.alpha;
    ctx.strokeStyle = L.color;
    ctx.lineWidth = L.lw;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const y = h * L.y + Math.sin(x * L.freq + t * L.speed + L.y * 10) * h * L.amp + Math.sin(x * L.freq * 2.7 - t * L.speed * 1.6) * h * L.amp * 0.4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawRain(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // cozy room gradient
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#17100B');
  bg.addColorStop(1, '#261B14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // window
  const wx = w * 0.42, wy = h * 0.08, ww = w * 0.46, wh = h * 0.62;
  ctx.fillStyle = '#0C1214';
  ctx.fillRect(wx, wy, ww, wh);
  const glass = ctx.createLinearGradient(0, wy, 0, wy + wh);
  glass.addColorStop(0, '#1B2A2C');
  glass.addColorStop(1, '#2B4040');
  ctx.fillStyle = glass;
  ctx.fillRect(wx + 6, wy + 6, ww - 12, wh - 12);
  // frame cross
  ctx.fillStyle = '#0C1214';
  ctx.fillRect(wx + ww / 2 - 3, wy, 6, wh);
  ctx.fillRect(wx, wy + wh / 2 - 3, ww, 6);
  // rain streaks inside the glass
  ctx.strokeStyle = 'rgba(183,208,204,0.6)';
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 26; i++) {
    const speed = 130 + hash01(i * 11) * 120;
    const x = wx + 8 + hash01(i * 13) * (ww - 16);
    const y = ((hash01(i * 17) * wh + t * speed) % (wh + 30)) + wy - 15;
    ctx.globalAlpha = 0.35 + hash01(i * 19) * 0.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 2.5, y + 13);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // window frame
  ctx.strokeStyle = '#3E2C1F';
  ctx.lineWidth = 8;
  ctx.strokeRect(wx, wy, ww, wh);

  // neon sign on the wall
  const flick = 0.62 + 0.38 * (0.5 + 0.5 * Math.sin(t * 13.7) * Math.sin(t * 3.1 + 1.7));
  ctx.save();
  ctx.shadowColor = '#E8B6B9';
  ctx.shadowBlur = 16 * flick + 6;
  ctx.strokeStyle = `rgba(232,182,185,${0.55 + flick * 0.45})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  const nr = 8;
  ctx.roundRect(w * 0.05, h * 0.16, w * 0.27, h * 0.3, nr);
  ctx.stroke();
  ctx.fillStyle = `rgba(244,207,209,${0.5 + flick * 0.5})`;
  ctx.font = `700 ${Math.floor(h * 0.085)}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('WARM', w * 0.185, h * 0.3);
  ctx.fillText('WAVE', w * 0.185, h * 0.405);
  ctx.restore();

  // string lights
  ctx.strokeStyle = 'rgba(245,233,226,0.22)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.055);
  ctx.quadraticCurveTo(w * 0.5, h * 0.13, w, h * 0.045);
  ctx.stroke();
  for (let i = 0; i <= 12; i++) {
    const p = i / 12;
    const lx = p * w;
    const ly = (1 - p) * (1 - p) * h * 0.055 + 2 * (1 - p) * p * h * 0.13 + p * p * h * 0.045 + 6;
    const glow = 0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.9);
    ctx.save();
    ctx.shadowColor = '#F4CFD1';
    ctx.shadowBlur = 9 * glow;
    ctx.fillStyle = `rgba(244,207,209,${0.5 + glow * 0.5})`;
    ctx.beginPath();
    ctx.arc(lx, ly, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // mug with steam
  const mugY = h * 0.82;
  ctx.fillStyle = '#33221755';
  ctx.fillRect(0, h * 0.94, w, h * 0.06); // table
  ctx.fillStyle = '#3E2C1F';
  ctx.fillRect(w * 0.1, mugY, w * 0.085, h * 0.12);
  ctx.strokeStyle = '#3E2C1F';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(w * 0.1 + w * 0.085 + 1, mugY + h * 0.06, h * 0.038, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(245,233,226,0.4)';
  ctx.lineWidth = 1.6;
  for (const sx of [w * 0.125, w * 0.155]) {
    ctx.beginPath();
    for (let yy = 0; yy < h * 0.09; yy += 3) {
      const xx = sx + Math.sin(t * 2.1 + yy * 0.14 + sx) * 3.4;
      if (yy === 0) ctx.moveTo(xx, mugY - 2 - yy);
      else ctx.lineTo(xx, mugY - 2 - yy);
    }
    ctx.stroke();
  }
}

function drawAurora(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, stars: Star[]) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#0D1310');
  sky.addColorStop(0.6, '#152019');
  sky.addColorStop(1, '#0B0F0D');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  drawStars(ctx, stars, t);

  const ribbons = [
    { base: 0.26, amp: 0.055, freq: 0.011, speed: 0.55, hue: '155,188,183', lw: 30, alpha: 0.4 },
    { base: 0.37, amp: 0.07, freq: 0.008, speed: 0.4, hue: '232,182,185', lw: 22, alpha: 0.33 },
    { base: 0.2, amp: 0.04, freq: 0.016, speed: 0.75, hue: '183,208,204', lw: 14, alpha: 0.42 },
  ];
  for (const R of ribbons) {
    ctx.save();
    ctx.shadowColor = `rgba(${R.hue},0.8)`;
    ctx.shadowBlur = 26;
    ctx.strokeStyle = `rgba(${R.hue},${R.alpha})`;
    ctx.lineWidth = R.lw;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let x = -10; x <= w + 10; x += 7) {
      const y = h * R.base + Math.sin(x * R.freq + t * R.speed + R.base * 20) * h * R.amp + Math.sin(x * R.freq * 2.4 - t * R.speed * 1.5) * h * R.amp * 0.42;
      if (x <= 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  // mountain ridge
  ctx.fillStyle = '#080D0B';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.78);
  const ridge = [0.05, 0.68, 0.14, 0.74, 0.22, 0.64, 0.33, 0.76, 0.44, 0.7, 0.52, 0.78, 0.62, 0.66, 0.73, 0.77, 0.84, 0.68, 0.93, 0.76, 1];
  for (let i = 0; i < ridge.length; i += 2) {
    ctx.lineTo(w * ridge[i], h * ridge[i + 1]);
  }
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  // fog band
  const fog = ctx.createLinearGradient(0, h * 0.66, 0, h * 0.82);
  fog.addColorStop(0, 'rgba(183,208,204,0)');
  fog.addColorStop(0.5, `rgba(183,208,204,${0.1 + 0.05 * Math.sin(t * 0.8)})`);
  fog.addColorStop(1, 'rgba(183,208,204,0)');
  ctx.fillStyle = fog;
  ctx.fillRect(0, h * 0.66, w, h * 0.16);
}

/** Generative "live stream" artwork — every channel is a tiny animated scene. */
export default function LiveCanvas({ mode, className = '' }: { mode: LiveChannel['mode']; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const stars = makeStars(w, h, 46);
    const t0 = performance.now();
    let raf = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      const t = (performance.now() - t0) / 1000;
      switch (mode) {
        case 'synthwave':
          drawSynthwave(ctx, w, h, t, stars);
          break;
        case 'ocean':
          drawOcean(ctx, w, h, t, stars);
          break;
        case 'rain':
          drawRain(ctx, w, h, t);
          break;
        case 'aurora':
          drawAurora(ctx, w, h, t, stars);
          break;
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  return <canvas ref={ref} width={480} height={270} className={className} aria-hidden="true" />;
}
