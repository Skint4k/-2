import { useEffect, useState } from 'react';
import { Check, ListMusic, Plus, X } from 'lucide-react';
import { useUI } from '../store/ui';
import { useLibrary } from '../store/library';
import { resolveTrack } from '../lib/trackResolver';
import { toast } from '../store/toast';
import Cover from './Cover';
import { paletteFromSeed, pluralTracks } from './PlaylistCard';

/** Global "add to playlist" dialog, opened from any track context. */
export default function AddToPlaylistDialog() {
  const trackId = useUI((s) => s.addToTrackId);
  const setAddToTrackId = useUI((s) => s.setAddToTrackId);
  const playlists = useLibrary((s) => s.playlists);
  const addToPlaylist = useLibrary((s) => s.addToPlaylist);
  const createPlaylist = useLibrary((s) => s.createPlaylist);
  const [newName, setNewName] = useState('');

  useEffect(() => {
    setNewName('');
  }, [trackId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAddToTrackId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setAddToTrackId]);

  if (!trackId) return null;
  const track = resolveTrack(trackId);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Добавить в плейлист">
      <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={() => setAddToTrackId(null)} />
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border hairline bg-ink-850 shadow-card">
        <div className="flex items-center justify-between border-b hairline px-6 py-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sage">Добавить в плейлист</p>
            <p className="mt-1 truncate text-[15px] font-semibold text-cream">{track?.title ?? 'Трек'}</p>
          </div>
          <button onClick={() => setAddToTrackId(null)} className="rounded-full p-2 text-muted hover:bg-cream/5 hover:text-cream" aria-label="Закрыть">
            <X size={18} />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-3">
          {playlists.length === 0 && (
            <p className="px-3 py-6 text-center text-[12.5px] text-muted">Плейлистов пока нет — создайте первый ниже.</p>
          )}
          {playlists.map((p) => {
            const contains = p.trackIds.includes(trackId);
            return (
              <button
                key={p.id}
                onClick={() => {
                  if (contains) {
                    toast('Уже есть в этом плейлисте');
                    return;
                  }
                  addToPlaylist(p.id, trackId);
                  toast(`Добавлено в «${p.name}»`);
                }}
                className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-cream/5"
              >
                <Cover seed={p.seed} palette={paletteFromSeed(p.seed)} className="h-11 w-11 flex-none" rounded="rounded-lg" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-cream">{p.name}</span>
                  <span className="block text-[11px] text-muted">{p.trackIds.length} {pluralTracks(p.trackIds.length)}</span>
                </span>
                {contains ? (
                  <Check size={17} className="flex-none text-sage" />
                ) : (
                  <Plus size={17} className="flex-none text-muted" />
                )}
              </button>
            );
          })}
        </div>

        <form
          className="flex items-center gap-2 border-t hairline p-3"
          onSubmit={(e) => {
            e.preventDefault();
            const name = newName.trim();
            if (!name) return;
            const id = createPlaylist(name);
            addToPlaylist(id, trackId);
            toast(`«${name}» создан — трек внутри`);
            setNewName('');
          }}
        >
          <ListMusic size={17} className="ml-2 flex-none text-muted" />
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Новый плейлист…"
            className="h-11 min-w-0 flex-1 bg-transparent text-[13px] text-cream placeholder:text-muted focus:outline-none"
            maxLength={64}
          />
          <button type="submit" className="flex-none rounded-full bg-blush px-4 py-2 text-[12px] font-semibold text-ink-900 hover:bg-blush-soft transition">
            Создать
          </button>
        </form>
      </div>
    </div>
  );
}
