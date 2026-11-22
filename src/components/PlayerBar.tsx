import { useEffect, useRef } from 'react';
import {
  ChevronUp,
  Heart,
  ListMusic,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import Cover from './Cover';
import { usePlayer } from '../store/player';
import { useLibrary } from '../store/library';
import { useUI } from '../store/ui';
import { resolveTrack } from '../lib/trackResolver';
import { formatTime } from '../lib/format';
import { toast } from '../store/toast';

export default function PlayerBar() {
  const {
    currentId, playing, loading, currentTime, duration, volume,
    shuffle, repeat, toggle, next, prev, seekTo, setVolume, toggleShuffle, cycleRepeat,
  } = usePlayer();
  const liked = useLibrary((s) => (currentId ? s.liked.includes(currentId) : false));
  const toggleLike = useLibrary((s) => s.toggleLike);
  const queueOpen = useUI((s) => s.queueOpen);
  const toggleQueue = useUI((s) => s.toggleQueue);
  const setNowPlayingOpen = useUI((s) => s.setNowPlayingOpen);

  const track = currentId ? resolveTrack(currentId) : null;
  const barRef = useRef<HTMLDivElement>(null);
  const scrubbing = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => usePlayer.getState().tick(), 200);
    return () => window.clearInterval(id);
  }, []);

  const ratio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  const seekFromEvent = (clientX: number) => {
    const el = barRef.current;
    if (!el || duration <= 0) return;
    const rect = el.getBoundingClientRect();
    const r = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    void seekTo(r * duration);
  };

  return (
    <div className="relative z-20 flex-none border-t hairline glass">
      <div className="grid h-[78px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3 sm:px-4">
        {/* ——— left: current track ——— */}
        <div className="flex min-w-0 items-center gap-3">
          {track ? (
            <>
              <button
                onClick={() => setNowPlayingOpen(true)}
                className="relative h-14 w-14 flex-none overflow-hidden rounded-xl shadow-card"
                aria-label="Открыть сейчас играет"
              >
                <Cover seed={track.id + track.title} palette={track.palette} className="h-full w-full" rounded="rounded-xl" />
              </button>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold leading-tight text-cream">{track.title}</p>
                <p className="mt-0.5 truncate text-[11px] text-muted">{track.artist}</p>
              </div>
              <button
                onClick={() => {
                  const now = toggleLike(track.id);
                  toast(now ? 'Добавили в любимое' : 'Убрали из любимого');
                }}
                className={`ml-1 hidden h-9 w-9 flex-none items-center justify-center rounded-full transition sm:flex ${
                  liked ? 'text-blush' : 'text-muted hover:text-cream'
                }`}
                aria-label="В любимое"
              >
                <Heart size={17} fill={liked ? 'currentColor' : 'none'} />
              </button>
            </>
          ) : (
            <div className="flex min-w-0 items-center gap-3 text-muted">
              <div className="flex h-14 w-14 flex-none items-center justify-center rounded-xl border border-dashed hairline">
                <ListMusic size={20} strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-medium">Ничего не играет</p>
                <p className="text-[10.5px]">Включите что-нибудь тёплое</p>
              </div>
            </div>
          )}
        </div>

        {/* ——— center: transport + seek ——— */}
        <div className="flex w-[min(560px,52vw)] flex-col items-center gap-1">
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={toggleShuffle}
              className={`relative rounded-full p-1.5 transition ${shuffle ? 'text-blush' : 'text-muted hover:text-cream'}`}
              aria-label="Перемешать"
              title="Перемешать"
            >
              <Shuffle size={15} />
              {shuffle && <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blush" />}
            </button>
            <button onClick={() => void prev()} className="rounded-full p-1.5 text-cream/85 transition hover:text-cream hover:scale-105" aria-label="Назад">
              <SkipBack size={19} fill="currentColor" />
            </button>
            <button
              onClick={() => void toggle()}
              disabled={loading}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink-900 shadow-card transition hover:scale-105 hover:bg-blush disabled:opacity-70"
              aria-label={playing ? 'Пауза' : 'Слушать'}
            >
              {loading ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-ink-900 border-t-transparent" />
              ) : playing ? (
                <Pause size={19} fill="currentColor" />
              ) : (
                <Play size={19} fill="currentColor" className="ml-0.5" />
              )}
            </button>
            <button onClick={() => void next()} className="rounded-full p-1.5 text-cream/85 transition hover:text-cream hover:scale-105" aria-label="Вперёд">
              <SkipForward size={19} fill="currentColor" />
            </button>
            <button
              onClick={cycleRepeat}
              className={`relative rounded-full p-1.5 transition ${repeat !== 'off' ? 'text-blush' : 'text-muted hover:text-cream'}`}
              aria-label="Повтор"
              title={repeat === 'one' ? 'Повтор трека' : repeat === 'all' ? 'Повтор очереди' : 'Повтор выключен'}
            >
              {repeat === 'one' ? <Repeat1 size={15} /> : <Repeat size={15} />}
              {repeat !== 'off' && <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blush" />}
            </button>
          </div>

          <div className="flex w-full items-center gap-2">
            <span className="w-8 text-right text-[10px] tabular-nums text-muted">{formatTime(currentTime)}</span>
            <div
              ref={barRef}
              className="group/seek relative h-4 flex-1 cursor-pointer touch-none"
              onPointerDown={(e) => {
                scrubbing.current = true;
                (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
                seekFromEvent(e.clientX);
              }}
              onPointerMove={(e) => {
                if (scrubbing.current) seekFromEvent(e.clientX);
              }}
              onPointerUp={() => {
                scrubbing.current = false;
              }}
              role="slider"
              aria-label="Позиция в треке"
              aria-valuemin={0}
              aria-valuemax={Math.floor(duration)}
              aria-valuenow={Math.floor(currentTime)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') void seekTo(Math.min(duration, currentTime + 5));
                if (e.key === 'ArrowLeft') void seekTo(Math.max(0, currentTime - 5));
              }}
            >
              <div className="absolute left-0 right-0 top-1/2 h-[4px] -translate-y-1/2 rounded-full bg-cream/[0.12]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sage via-blush to-blush shadow-[0_0_10px_rgba(232,182,185,0.4)]"
                  style={{ width: `${ratio * 100}%` }}
                />
              </div>
              <div
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush opacity-0 shadow transition-opacity group-hover/seek:opacity-100"
                style={{ left: `${ratio * 100}%` }}
              />
            </div>
            <span className="w-8 text-[10px] tabular-nums text-muted">{formatTime(duration)}</span>
          </div>
        </div>

        {/* ——— right: volume + queue + expand ——— */}
        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <div className="hidden items-center gap-1.5 md:flex">
            <button
              onClick={() => setVolume(volume > 0 ? 0 : 0.9)}
              className="rounded-full p-1.5 text-muted transition hover:text-cream"
              aria-label={volume > 0 ? 'Выключить звук' : 'Включить звук'}
            >
              {volume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(volume * 100)}
              onChange={(e) => setVolume(Number(e.target.value) / 100)}
              className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-cream/15"
              aria-label="Громкость"
            />
          </div>
          <button
            onClick={toggleQueue}
            className={`rounded-full p-2 transition ${queueOpen ? 'bg-blush/15 text-blush' : 'text-muted hover:text-cream'}`}
            title="Очередь"
            aria-label="Очередь"
          >
            <ListMusic size={18} />
          </button>
          <button
            onClick={() => setNowPlayingOpen(true)}
            className="rounded-full p-2 text-muted transition hover:text-cream"
            title="Сейчас играет — на весь экран"
            aria-label="Сейчас играет"
          >
            <ChevronUp size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
