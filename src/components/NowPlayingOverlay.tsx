import { useEffect, useRef } from 'react';
import { ChevronDown, Heart, Pause, Play, Repeat, Repeat1, Shuffle, SkipBack, SkipForward } from 'lucide-react';
import Cover from './Cover';
import { engine } from '../audio/engine';
import { usePlayer } from '../store/player';
import { useLibrary } from '../store/library';
import { useAuth } from '../store/auth';
import { useUI } from '../store/ui';
import { resolveTrack } from '../lib/trackResolver';
import { formatTime } from '../lib/format';
import { toast } from '../store/toast';

export default function NowPlayingOverlay() {
  const open = useUI((s) => s.nowPlayingOpen);
  const setOpen = useUI((s) => s.setNowPlayingOpen);
  const {
    currentId, playing, loading, currentTime, duration,
    shuffle, repeat, toggle, next, prev, seekTo, toggleShuffle, cycleRepeat,
  } = usePlayer();
  const liked = useLibrary((s) => (currentId ? s.liked.includes(currentId) : false));
  const toggleLike = useLibrary((s) => s.toggleLike);
  const profile = useAuth((s) => s.profile);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const track = currentId ? resolveTrack(currentId) : null;

  // ——— real-time frequency visualizer, fed by the engine's AnalyserNode ———
  useEffect(() => {
    if (!open) return;
    let raf = 0;
    const t0 = performance.now();
    const draw = () => {
      raf = requestAnimationFrame(draw);
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const bars = 84;
      const gap = 4;
      const bw = (w - gap * (bars - 1)) / bars;
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, '#9BBCB7');
      grad.addColorStop(0.45, '#F5E9E2');
      grad.addColorStop(1, '#E8B6B9');
      ctx.fillStyle = grad;

      const analyser = engine.getAnalyser();
      if (analyser && playing) {
        const bins = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(bins);
        const usable = Math.floor(bins.length * 0.72);
        for (let i = 0; i < bars; i++) {
          const idx = Math.floor((i / bars) * usable);
          const v = bins[idx] / 255;
          const bh = Math.max(3, Math.pow(v, 1.35) * h);
          ctx.globalAlpha = 0.35 + v * 0.65;
          ctx.fillRect(i * (bw + gap), h - bh, bw, bh);
        }
        ctx.globalAlpha = 1;
      } else {
        const t = (performance.now() - t0) / 1000;
        for (let i = 0; i < bars; i++) {
          const wave = Math.sin(t * 1.6 + i * 0.32) * 0.5 + 0.5;
          const bh = 3 + wave * 6;
          ctx.globalAlpha = 0.4;
          ctx.fillRect(i * (bw + gap), h - bh, bw, bh);
        }
        ctx.globalAlpha = 1;
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [open, playing, currentId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  if (!open) return null;
  const ratio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <div className="fixed inset-0 z-40 overflow-hidden bg-ink-950">
      {/* ambient gradients */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-[-20%] h-[34rem] w-[34rem] rounded-full" style={{ background: 'radial-gradient(circle, rgba(155,188,183,0.16), transparent 65%)' }} />
        <div className="absolute -right-40 bottom-[-25%] h-[36rem] w-[36rem] rounded-full" style={{ background: 'radial-gradient(circle, rgba(232,182,185,0.17), transparent 65%)' }} />
      </div>

      <div className="relative mx-auto flex h-full max-w-6xl flex-col px-5 py-5 sm:px-8 md:py-7">
        {/* top bar */}
        <div className="flex flex-none items-center justify-between">
          <button onClick={() => setOpen(false)} className="rounded-full p-2.5 text-muted transition hover:bg-cream/5 hover:text-cream" aria-label="Свернуть">
            <ChevronDown size={22} />
          </button>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">Сейчас играет</p>
          <button
            onClick={() => {
              if (!currentId) return;
              const now = toggleLike(currentId);
              toast(now ? 'Добавили в любимое' : 'Убрали из любимого');
            }}
            className={`rounded-full p-2.5 transition ${liked ? 'text-blush' : 'text-muted hover:text-cream'}`}
            aria-label="В любимое"
          >
            <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
          </button>
        </div>

        {track ? (
          <div className="grid min-h-0 flex-1 items-center gap-6 py-4 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12">
            {/* cover */}
            <div className="mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[440px]">
              <div className={profile?.effects.glow ? 'ww-glow' : ''}>
                <Cover seed={track.id + track.title} palette={track.palette} className="aspect-square w-full shadow-[0_40px_90px_rgba(0,0,0,0.6)]" rounded="rounded-3xl" />
              </div>
            </div>

            {/* info + controls */}
            <div className="flex min-h-0 flex-col justify-center">
              <span className="inline-flex w-max items-center rounded-full border hairline bg-cream/5 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-sage">
                {track.genre}
              </span>
              <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-cream sm:text-4xl lg:text-[2.75rem]">{track.title}</h1>
              <p className="mt-3 text-lg font-medium text-sage">{track.artist}</p>
              <p className="mt-1 text-[12px] text-muted">{track.album} · {track.year}</p>

              {/* seek */}
              <div className="mt-6 flex items-center gap-3">
                <span className="w-10 text-right text-[11px] tabular-nums text-muted">{formatTime(currentTime)}</span>
                <input
                  type="range"
                  min={0}
                  max={Math.max(1, Math.floor(duration))}
                  value={Math.floor(currentTime)}
                  onChange={(e) => void seekTo(Number(e.target.value))}
                  className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-cream/15"
                  aria-label="Позиция в треке"
                />
                <span className="w-10 text-[11px] tabular-nums text-muted">{formatTime(duration)}</span>
              </div>

              {/* transport */}
              <div className="mt-4 flex items-center gap-4 sm:gap-7">
                <button onClick={toggleShuffle} className={`transition ${shuffle ? 'text-blush' : 'text-muted hover:text-cream'}`} aria-label="Перемешать">
                  <Shuffle size={19} />
                </button>
                <button onClick={() => void prev()} className="text-cream/85 transition hover:text-cream hover:scale-105" aria-label="Назад">
                  <SkipBack size={27} fill="currentColor" />
                </button>
                <button
                  onClick={() => void toggle()}
                  className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-blush text-ink-900 shadow-glow transition hover:scale-105 hover:bg-blush-soft"
                  aria-label={playing ? 'Пауза' : 'Слушать'}
                >
                  {loading ? (
                    <span className="h-7 w-7 animate-spin rounded-full border-[3px] border-ink-900 border-t-transparent" />
                  ) : playing ? (
                    <Pause size={28} fill="currentColor" />
                  ) : (
                    <Play size={28} fill="currentColor" className="ml-1" />
                  )}
                </button>
                <button onClick={() => void next()} className="text-cream/85 transition hover:text-cream hover:scale-105" aria-label="Вперёд">
                  <SkipForward size={27} fill="currentColor" />
                </button>
                <button onClick={cycleRepeat} className={`transition ${repeat !== 'off' ? 'text-blush' : 'text-muted hover:text-cream'}`} aria-label="Повтор">
                  {repeat === 'one' ? <Repeat1 size={19} /> : <Repeat size={19} />}
                </button>
              </div>

              {/* live spectrum */}
              <canvas ref={canvasRef} width={520} height={76} className="mt-6 h-[76px] w-full" aria-hidden="true" />
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <p className="font-display text-xl text-cream">Волна ещё не включена</p>
            <p className="max-w-sm text-[13px] text-muted">Закройте это окно и выберите трек — WarmWave уже готов звучать.</p>
            <button onClick={() => setOpen(false)} className="mt-2 rounded-full bg-blush px-6 py-3 text-[13px] font-semibold text-ink-900 transition hover:bg-blush-soft">
              К музыке
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
