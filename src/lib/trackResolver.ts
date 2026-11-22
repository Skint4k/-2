import { TRACKS, trackById, type Track } from '../data/tracks';
import { useLibrary } from '../store/library';
import { hashString } from './rng';

const UPLOAD_PALETTES: [string, string, string][] = [
  ['#9BBCB7', '#E8B6B9', '#23160E'],
  ['#E8B6B9', '#5F4936', '#1A110B'],
  ['#B7D0CC', '#D48F94', '#23160E'],
  ['#F5E9E2', '#C99599', '#2A1C12'],
  ['#D48F94', '#9BBCB7', '#23160E'],
];

export function resolveTrack(id: string): Track | null {
  const builtin = trackById.get(id);
  if (builtin) return builtin;
  const up = useLibrary.getState().uploads.find((u) => u.id === id);
  if (!up) return null;
  const seed = up.seed || hashString(up.id);
  return {
    id: up.id,
    title: up.title,
    artist: up.artist,
    album: 'Загружено на WarmWave',
    genre: 'Загружено',
    style: 'lofi',
    duration: up.duration,
    bpm: 92,
    root: 60,
    scale: 'dorian',
    progression: [0, 3, 4, 5],
    seed,
    wave: 'sine',
    palette: UPLOAD_PALETTES[seed % UPLOAD_PALETTES.length],
    year: new Date().getFullYear(),
    source: 'upload',
  };
}

export function resolveTracks(ids: string[]): Track[] {
  const out: Track[] = [];
  for (const id of ids) {
    const t = resolveTrack(id);
    if (t) out.push(t);
  }
  return out;
}

export function allPlayableTracks(): Track[] {
  const uploads = useLibrary.getState().uploads.map((u) => resolveTrack(u.id)!) as Track[];
  return [...TRACKS, ...uploads];
}
