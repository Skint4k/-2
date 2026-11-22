import { ListMusic, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Cover from './Cover';
import EqBars from './EqBars';
import { usePlayer } from '../store/player';
import { resolveTrack } from '../lib/trackResolver';
import { formatTime } from '../lib/format';

/** Right-hand "Up next" panel — Spotify queue with a Discord rail of soul. */
export default function QueuePanel() {
  const queue = usePlayer((s) => s.queue);
  const index = usePlayer((s) => s.index);
  const currentId = usePlayer((s) => s.currentId);
  const removeFromQueue = usePlayer((s) => s.removeFromQueue);
  const clearQueue = usePlayer((s) => s.clearQueue);
  const jumpTo = usePlayer((s) => s.jumpTo);

  const current = currentId ? resolveTrack(currentId) : null;
  const upcoming = queue.map((id, i) => ({ id, i })).filter(({ i }) => i > index);
  const before = queue.map((id, i) => ({ id, i })).filter(({ i }) => i < index);

  return (
    <aside className="hidden w-[300px] flex-none flex-col border-l hairline bg-ink-950/55 xl:flex">
      <div className="flex items-center justify-between border-b hairline px-5 py-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sage">Очередь</p>
          <p className="mt-0.5 text-[13px] font-semibold text-cream">{queue.length} {queue.length === 1 ? 'трек' : 'треков'} в очереди</p>
        </div>
        {queue.length > 1 && (
          <button onClick={clearQueue} className="rounded-full px-3 py-1.5 text-[11px] font-semibold text-muted transition hover:bg-cream/5 hover:text-cream">
            Очистить
          </button>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {current ? (
          <div className="rounded-2xl border hairline bg-cream/[0.04] p-3">
            <p className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-blush">
              Сейчас играет <EqBars className="h-3.5" />
            </p>
            <div className="flex items-center gap-3">
              <Cover seed={current.id + current.title} palette={current.palette} className="h-16 w-16 flex-none" rounded="rounded-lg" />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-cream">{current.title}</p>
                <p className="mt-0.5 truncate text-[11px] text-muted">{current.artist}</p>
                <p className="mt-1.5 text-[10.5px] tabular-nums text-muted">{formatTime(current.duration)}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <ListMusic size={36} strokeWidth={1.2} className="text-muted" />
            <p className="text-[12.5px] font-medium text-cream">Здесь тишина</p>
            <p className="max-w-[190px] text-[11px] leading-relaxed text-muted">Нажмите play на любом треке — и волна понесёт.</p>
            <Link to="/search" className="mt-1 rounded-full border hairline px-4 py-2 text-[11px] font-semibold text-sage transition hover:bg-sage/10">
              Найти музыку
            </Link>
          </div>
        )}

        {upcoming.length > 0 && (
          <>
            <p className="px-2 pb-1.5 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Далее</p>
            {upcoming.map(({ id, i }) => {
              const t = resolveTrack(id);
              if (!t) return null;
              return (
                <div key={`${id}-${i}`} className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition hover:bg-cream/5">
                  <button onClick={() => void jumpTo(i)} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                    <Cover seed={t.id + t.title} palette={t.palette} className="h-10 w-10 flex-none" rounded="rounded-md" />
                    <span className="min-w-0">
                      <span className="block truncate text-[12px] font-medium text-cream">{t.title}</span>
                      <span className="block truncate text-[10.5px] text-muted">{t.artist}</span>
                    </span>
                  </button>
                  <span className="text-[10.5px] tabular-nums text-muted">{formatTime(t.duration)}</span>
                  <button onClick={() => removeFromQueue(i)} className="rounded-full p-1.5 text-muted opacity-0 transition group-hover:opacity-100 hover:text-blush" aria-label="Убрать из очереди">
                    <X size={14} />
                  </button>
                </div>
              );
            })}
          </>
        )}

        {before.length > 0 && (
          <>
            <p className="px-2 pb-1.5 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted/70">Уже играло</p>
            {before.slice(-4).map(({ id, i }) => {
              const t = resolveTrack(id);
              if (!t) return null;
              return (
                <button key={`${id}-${i}`} onClick={() => void jumpTo(i)} className="flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left opacity-45 transition hover:bg-cream/5 hover:opacity-80">
                  <Cover seed={t.id + t.title} palette={t.palette} className="h-9 w-9 flex-none" rounded="rounded-md" />
                  <span className="min-w-0">
                    <span className="block truncate text-[11.5px] font-medium text-cream">{t.title}</span>
                    <span className="block truncate text-[10px] text-muted">{t.artist}</span>
                  </span>
                </button>
              );
            })}
          </>
        )}
      </div>
    </aside>
  );
}
