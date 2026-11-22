import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FolderPlus, HardDriveUpload, Heart, ListMusic, Loader2, Music2, Plus, Upload } from 'lucide-react';
import PlaylistCard from '../components/PlaylistCard';
import TrackRow from '../components/TrackRow';
import { useLibrary } from '../store/library';
import { resolveTrack } from '../lib/trackResolver';
import { idbPutAudio } from '../lib/storage';
import { toast } from '../store/toast';
import { hashString } from '../lib/rng';
import { pluralTracks } from '../components/PlaylistCard';

type Tab = 'all' | 'playlists' | 'uploads';

export default function Library() {
  const navigate = useNavigate();
  const playlists = useLibrary((s) => s.playlists);
  const liked = useLibrary((s) => s.liked);
  const uploads = useLibrary((s) => s.uploads);
  const createPlaylist = useLibrary((s) => s.createPlaylist);
  const addUpload = useLibrary((s) => s.addUpload);
  const removeUpload = useLibrary((s) => s.removeUpload);

  const [tab, setTab] = useState<Tab>('all');
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const uploadTracks = useMemo(() => uploads.map((u) => resolveTrack(u.id)!).filter(Boolean), [uploads]);
  const likedTracks = useMemo(() => liked.map((id) => resolveTrack(id)).filter(Boolean) as NonNullable<ReturnType<typeof resolveTrack>>[], [liked]);

  const submitCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    const id = createPlaylist(name);
    setNewName('');
    setCreating(false);
    navigate(`/playlist/${id}`);
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    let ok = 0;
    for (const file of Array.from(files)) {
      try {
        const buffer = await file.arrayBuffer();
        let duration = 0;
        try {
          const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const probe = new Ctx();
          const decoded = await probe.decodeAudioData(buffer.slice(0));
          duration = decoded.duration;
          void probe.close();
        } catch {
          duration = 180;
        }
        const id = 'up_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
        await idbPutAudio(id, buffer);
        const pretty = file.name.replace(/\.[^.]+$/, '').replace(/[_.-]+/g, ' ').trim() || 'Без названия';
        addUpload({ id, title: pretty, artist: 'Загружено вами', duration: Math.round(duration), seed: hashString(id), addedAt: Date.now() });
        ok += 1;
      } catch (err) {
        console.error(err);
        toast(`«${file.name}» не удалось прочитать`);
      }
    }
    setUploading(false);
    if (ok) toast(ok === 1 ? 'Трек в вашей волне' : `${ok} трека в вашей волне`);
  };

  const showPlaylists = tab === 'all' || tab === 'playlists';
  const showUploads = tab === 'all' || tab === 'uploads';

  return (
    <div className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      {/* ——— header ——— */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-cream sm:text-4xl">Моя волна</h1>
          <p className="mt-1 text-[11.5px] text-muted">Плейлисты руками, любимые треки и то, что вы принесли с собой</p>
        </div>
        <div className="flex items-center gap-2">
          <input ref={fileRef} type="file" accept="audio/*" multiple hidden onChange={(e) => void handleFiles(e.target.files)} />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="flex h-11 items-center gap-2 rounded-full border hairline bg-cream/[0.05] px-4 text-[12px] font-semibold text-cream/90 transition hover:bg-cream/[0.09] hover:text-cream disabled:opacity-60"
          >
            {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
            <span className="hidden sm:inline">{uploading ? 'Загружаю…' : 'Загрузить песню'}</span>
          </button>
          <button
            onClick={() => setCreating(true)}
            className="flex h-11 items-center gap-2 rounded-full bg-blush px-4 text-[12px] font-bold text-ink-900 transition hover:bg-blush-soft"
          >
            <Plus size={17} strokeWidth={2.6} />
            <span className="hidden sm:inline">Создать плейлист</span>
          </button>
        </div>
      </div>

      {/* ——— inline create form ——— */}
      {creating && (
        <form onSubmit={submitCreate} className="mt-5 flex max-w-lg items-center gap-2 rounded-2xl border border-blush/30 bg-blush/5 p-2">
          <FolderPlus size={18} className="ml-2 flex-none text-blush" />
          <input
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Название плейлиста…"
            className="h-11 min-w-0 flex-1 bg-transparent text-[13px] text-cream placeholder:text-muted outline-none"
            maxLength={64}
          />
          <button type="button" onClick={() => setCreating(false)} className="rounded-full px-3 py-2 text-[11px] font-semibold text-muted hover:text-cream">Отмена</button>
          <button type="submit" className="rounded-full bg-blush px-4 py-2 text-[11px] font-bold text-ink-900">Создать</button>
        </form>
      )}

      {/* ——— tabs ——— */}
      <div className="mt-6 flex items-center gap-1.5">
        {(
          [
            ['all', 'Всё'],
            ['playlists', 'Плейлисты'],
            ['uploads', `Загружено · ${uploads.length}`],
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`h-9 rounded-full px-4 text-[11.5px] font-semibold transition ${
              tab === id ? 'bg-cream text-ink-900' : 'text-muted hover:text-cream'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ——— liked + playlists grid ——— */}
      {showPlaylists && (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {/* liked songs special card */}
          <button
            onClick={() => navigate('/playlist/liked')}
            className="card-hover group relative col-span-2 flex flex-col justify-between overflow-hidden rounded-2xl p-5 text-left sm:col-span-2"
            style={{ background: 'linear-gradient(150deg, #D48F94 0%, #7A4B4F 58%, #2A1C12 130%)' }}
          >
            <Heart size={30} fill="#F5E9E2" className="text-cream" />
            <span>
              <span className="block font-display text-[19px] font-semibold text-cream">Любимое</span>
              <span className="mt-1 block text-[11px] text-cream/70">{likedTracks.length} {pluralTracks(likedTracks.length)} · всё, что зашло в сердце</span>
            </span>
          </button>

          {playlists.map((p) => (
            <PlaylistCard key={p.id} playlistId={p.id} name={p.name} seed={p.seed} trackIds={p.trackIds} />
          ))}

          {playlists.length === 0 && (
            <button onClick={() => setCreating(true)} className="flex h-full min-h-[10rem] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-cream/15 p-6 text-center transition hover:border-blush/40">
              <Music2 size={28} strokeWidth={1.4} className="text-muted" />
              <span className="text-[12px] font-medium text-muted">Первый плейлист уже ждёт названия</span>
            </button>
          )}
        </div>
      )}

      {/* ——— uploads ——— */}
      {showUploads && (
        <section className="mt-7">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">Загруженные треки</h2>
            {uploads.length > 0 && <span className="text-[10.5px] text-muted">Хранится только на этом устройстве</span>}
          </div>

          {uploadTracks.length === 0 ? (
            <button
              onClick={() => fileRef.current?.click()}
              className="mt-3 flex w-full flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-sage/30 bg-sage/[0.04] px-6 py-14 text-center transition hover:border-sage/50 hover:bg-sage/[0.07]"
            >
              <HardDriveUpload size={34} strokeWidth={1.3} className="text-sage" />
              <span className="text-[13.5px] font-semibold text-cream">Перетащите или выберите аудиофайлы</span>
              <span className="max-w-sm text-[11px] leading-relaxed text-muted">MP3, WAV, FLAC, M4A — то, что вы давно хотели слышать в одном плеере со всем остальным.</span>
            </button>
          ) : (
            <div className="mt-2 space-y-0.5">
              {uploadTracks.map((t, i) => (
                <TrackRow
                  key={t.id}
                  track={t}
                  index={i}
                  contextIds={uploadTracks.map((x) => x.id)}
                  onRemove={() => {
                    removeUpload(t.id);
                    toast('Файл удалён из волны');
                  }}
                  removeLabel="Удалить файл"
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* ——— downloads hint ——— */}
      <div className="mt-8 flex items-start gap-3 rounded-2xl border hairline bg-cream/[0.03] p-4">
        <ListMusic size={18} className="mt-0.5 flex-none text-sage" />
        <p className="text-[11px] leading-relaxed text-muted">
          Всё, что вы загружаете, декодируется прямо в браузере и живёт в локальном хранилище (IndexedDB) — без серверов и подписок.
          Очистите данные сайта — файлы исчезнут вместе с ними.
        </p>
      </div>

    </div>
  );
}
