import { Heart, Pause, Play, Plus, X } from 'lucide-react';
import Cover from './Cover';
import EqBars from './EqBars';
import { usePlayer } from '../store/player';
import { useLibrary } from '../store/library';
import { useUI } from '../store/ui';
import { toast } from '../store/toast';
import type { Track } from '../data/tracks';
import { formatTime } from '../lib/format';

interface TrackRowProps {
  track: Track;
  index?: number;
  contextIds?: string[];
  showAlbum?: boolean;
  onRemove?: () => void;
  removeLabel?: string;
}

export default function TrackRow({ track, index, contextIds, showAlbum = false, onRemove, removeLabel }: TrackRowProps) {
  const playing = usePlayer((s) => s.playing);
  const loading = usePlayer((s) => s.loading);
  const currentId = usePlayer((s) => s.currentId);
  const playQueue = usePlayer((s) => s.playQueue);
  const toggle = usePlayer((s) => s.toggle);
  const liked = useLibrary((s) => s.liked.includes(track.id));
  const toggleLike = useLibrary((s) => s.toggleLike);
  const setAddToTrackId = useUI((s) => s.setAddToTrackId);

  const isCurrent = currentId === track.id;
  const queue = contextIds ?? [track.id];

  const handlePlay = () => {
    if (isCurrent) {
      void toggle();
      return;
    }
    const start = queue.indexOf(track.id);
    void playQueue(queue, start >= 0 ? start : 0);
  };

  return (
    <div
      className="group grid grid-cols-[1.6rem_minmax(0,1fr)_2.2rem_2.2rem_2.6rem] md:grid-cols-[1.6rem_minmax(0,1fr)_7.5rem_2.2rem_2.2rem_2.6rem] items-center gap-2 px-2 sm:px-3 h-14 rounded-xl hover:bg-cream/5 transition-colors"
    >
      {/* index / play */}
      <button onClick={handlePlay} className="h-6 w-6 flex items-center justify-center text-muted hover:text-cream" aria-label={isCurrent && playing ? 'Пауза' : 'Слушать'}>
        {isCurrent && playing ? (
          <span className="group-hover:hidden"><EqBars /></span>
        ) : (
          <span className="tabular-nums text-xs group-hover:hidden">{index != null ? index + 1 : ''}</span>
        )}
        <span className="hidden group-hover:inline text-cream">
          {loading && isCurrent ? (
            <span className="block h-3.5 w-3.5 animate-spin rounded-full border-2 border-cream border-t-transparent" />
          ) : isCurrent && playing ? (
            <Pause size={15} fill="currentColor" />
          ) : (
            <Play size={15} fill="currentColor" className="ml-0.5" />
          )}
        </span>
      </button>

      {/* cover + title */}
      <div className="flex items-center gap-3 min-w-0">
        <button onClick={handlePlay} className="relative h-10 w-10 flex-none overflow-hidden rounded-lg" aria-hidden="true" tabIndex={-1}>
          <Cover seed={track.id + track.title} palette={track.palette} className="h-full w-full" rounded="rounded-lg" />
        </button>
        <div className="min-w-0">
          <p className={`truncate text-[13.5px] font-medium leading-tight ${isCurrent ? 'text-blush' : 'text-cream'}`}>{track.title}</p>
          <p className="truncate text-[11px] text-muted leading-tight mt-0.5">{track.artist}</p>
        </div>
      </div>

      {/* album */}
      <p className="hidden md:block truncate text-[11.5px] text-muted">{showAlbum ? track.album : track.genre}</p>

      {/* like */}
      <button
        onClick={() => {
          const now = toggleLike(track.id);
          toast(now ? 'Добавили в любимое' : 'Убрали из любимого');
        }}
        className={`h-8 w-8 flex items-center justify-center rounded-full transition ${liked ? 'text-blush' : 'text-muted opacity-0 group-hover:opacity-100 hover:text-cream'}`}
        aria-label="В любимое"
      >
        <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
      </button>

      {/* add to playlist */}
      <button
        onClick={() => setAddToTrackId(track.id)}
        className="h-8 w-8 flex items-center justify-center rounded-full text-muted opacity-0 group-hover:opacity-100 hover:text-cream transition"
        aria-label="Добавить в плейлист"
      >
        <Plus size={17} />
      </button>

      {/* duration / remove */}
      <div className="flex items-center justify-end gap-1">
        {onRemove ? (
          <button
            onClick={onRemove}
            className="h-8 w-8 flex items-center justify-center rounded-full text-muted hover:text-blush transition"
            aria-label={removeLabel ?? 'Убрать'}
            title={removeLabel ?? 'Убрать'}
          >
            <X size={16} />
          </button>
        ) : (
          <span className="text-[11.5px] tabular-nums text-muted">{formatTime(track.duration)}</span>
        )}
      </div>
    </div>
  );
}
