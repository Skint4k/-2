import { Pause, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Cover from './Cover';
import { usePlayer } from '../store/player';
import { useLibrary } from '../store/library';

interface PlaylistCardProps {
  playlistId: string;
  name: string;
  seed: number | string;
  trackIds: string[];
  subtitle?: string;
  palette?: [string, string, string];
}

export default function PlaylistCard({ playlistId, name, seed, trackIds, subtitle, palette }: PlaylistCardProps) {
  const navigate = useNavigate();
  const playQueue = usePlayer((s) => s.playQueue);
  const currentId = usePlayer((s) => s.currentId);
  const playing = usePlayer((s) => s.playing);
  const toggle = usePlayer((s) => s.toggle);
  const count = useLibrary((s) => s.playlists.find((p) => p.id === playlistId)?.trackIds.length ?? trackIds.length);

  const ids = trackIds;
  const isPlayingThis = playing && ids.includes(currentId ?? '');

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlayingThis) {
      void toggle();
      return;
    }
    if (ids.length) void playQueue(ids, 0);
  };

  return (
    <button
      onClick={() => navigate(`/playlist/${playlistId}`)}
      className="card-hover group relative flex flex-col gap-3 rounded-2xl border border-transparent bg-cream/[0.04] p-4 text-left"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-xl shadow-card">
        <Cover seed={seed} palette={palette ?? paletteFromSeed(seed)} className="h-full w-full" rounded="rounded-xl" />
        <span
          onClick={handlePlay}
          role="button"
          aria-label={isPlayingThis ? 'Пауза' : 'Слушать'}
          className="absolute bottom-2.5 right-2.5 flex h-12 w-12 items-center justify-center rounded-full bg-blush text-ink-900 opacity-0 shadow-glow transition-all duration-300 group-hover:opacity-100 hover:scale-110 translate-y-1 group-hover:translate-y-0"
        >
          {isPlayingThis ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" className="ml-0.5" />}
        </span>
      </div>
      <div className="min-w-0">
        <p className="truncate text-[13.5px] font-semibold text-cream">{name}</p>
        <p className="mt-0.5 truncate text-[11.5px] text-muted">{subtitle ?? `${count} ${pluralTracks(count)}`}</p>
      </div>
    </button>
  );
}

export function paletteFromSeed(seed: number | string): [string, string, string] {
  const s = typeof seed === 'number' ? seed : Math.abs([...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7));
  const palettes: [string, string, string][] = [
    ['#E8B6B9', '#9BBCB7', '#23160E'],
    ['#9BBCB7', '#D48F94', '#23160E'],
    ['#F5E9E2', '#C99599', '#2A1C12'],
    ['#B7D0CC', '#E8B6B9', '#1A110B'],
    ['#D48F94', '#5F4936', '#23160E'],
    ['#F4CFD1', '#4E392A', '#1A110B'],
  ];
  return palettes[s % palettes.length];
}

export function pluralTracks(n: number): string {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'трек';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'трека';
  return 'треков';
}
