import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Check, ChevronLeft, Dices, Heart, ListMusic, Music2, Pause, Pencil, Play, Plus, Search, Shuffle, Trash2, X,
} from 'lucide-react';
import Cover from '../components/Cover';
import TrackRow from '../components/TrackRow';
import { useLibrary } from '../store/library';
import { usePlayer } from '../store/player';
import { useAuth } from '../store/auth';
import { toast } from '../store/toast';
import { resolveTrack, allPlayableTracks } from '../lib/trackResolver';
import { paletteFromSeed, pluralTracks } from '../components/PlaylistCard';
import { formatTime } from '../lib/format';
import { shuffle } from '../lib/rng';

export default function PlaylistDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isLikedView = id === 'liked';

  const playlists = useLibrary((s) => s.playlists);
  const liked = useLibrary((s) => s.liked);
  const renamePlaylist = useLibrary((s) => s.renamePlaylist);
  const deletePlaylist = useLibrary((s) => s.deletePlaylist);
  const shufflePlaylistCover = useLibrary((s) => s.shufflePlaylistCover);
  const addToPlaylist = useLibrary((s) => s.addToPlaylist);
  const removeFromPlaylist = useLibrary((s) => s.removeFromPlaylist);
  const toggleLike = useLibrary((s) => s.toggleLike);
  const me = useAuth((s) => s.users.find((u) => u.id === s.currentUserId));

  const playQueue = usePlayer((s) => s.playQueue);
  const toggle = usePlayer((s) => s.toggle);
  const currentId = usePlayer((s) => s.currentId);
  const playing = usePlayer((s) => s.playing);

  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [addQuery, setAddQuery] = useState('');

  const playlist = isLikedView ? null : playlists.find((p) => p.id === id);
  const trackIds = isLikedView ? liked : playlist?.trackIds ?? [];
  const tracks = useMemo(
    () => trackIds.map((tid) => resolveTrack(tid)).filter(Boolean) as NonNullable<ReturnType<typeof resolveTrack>>[],
    [trackIds]
  );
  const totalSeconds = tracks.reduce((acc, t) => acc + t.duration, 0);
  const totalMinutes = Math.round(totalSeconds / 60);

  const name = isLikedView ? 'Любимое' : playlist?.name ?? '';
  const seed: string | number = isLikedView ? 'warmwave-liked-heart' : playlist?.seed ?? 1;
  const containsCurrent = currentId != null && trackIds.includes(currentId);
  const showPause = containsCurrent && playing;

  useEffect(() => {
    if (playlist) setNameDraft(playlist.name);
  }, [playlist?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const suggestions = useMemo(() => {
    const q = addQuery.trim().toLowerCase();
    const inList = new Set(trackIds);
    return allPlayableTracks()
      .filter((t) => !inList.has(t.id))
      .filter((t) => !q || [t.title, t.artist, t.genre].some((f) => f.toLowerCase().includes(q)))
      .slice(0, 8);
  }, [addQuery, trackIds]);

  if (!isLikedView && !playlist) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
        <Music2 size={40} strokeWidth={1.2} className="text-muted" />
        <p className="font-display text-lg text-cream">Такого плейлиста нет</p>
        <p className="max-w-xs text-[12px] text-muted">Возможно, он был удалён. Ничего — музыка всегда найдётся.</p>
        <button onClick={() => navigate('/library')} className="rounded-full bg-blush px-6 py-2.5 text-[12.5px] font-bold text-ink-900 hover:bg-blush-soft">
          В «Моя волна»
        </button>
      </div>
    );
  }

  const startPlayback = (shuffled: boolean) => {
    if (!trackIds.length) return;
    const ids = shuffled ? shuffle(trackIds) : trackIds.slice();
    void playQueue(ids, 0);
  };

  const commitRename = () => {
    if (!playlist) return;
    const clean = nameDraft.trim();
    if (clean && clean !== playlist.name) {
      renamePlaylist(playlist.id, clean);
      toast('Название обновлено');
    } else {
      setNameDraft(playlist.name);
    }
    setEditing(false);
  };

  return (
    <div className="pb-12">
      {/* ——— back ——— */}
      <div className="px-4 pt-5 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition hover:bg-cream/5 hover:text-cream" aria-label="Назад">
          <ChevronLeft size={22} />
        </button>
      </div>

      {/* ——— header ——— */}
      <div className="relative px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56"
          style={{ background: `linear-gradient(180deg, ${isLikedView ? 'rgba(212,143,148,0.22)' : 'rgba(155,188,183,0.14)'} 0%, transparent 100%)` }}
        />
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end">
          {isLikedView ? (
            <div className="flex h-40 w-40 flex-none items-center justify-center rounded-3xl shadow-card sm:h-48 sm:w-48" style={{ background: 'linear-gradient(150deg,#D48F94 0%,#7A4B4F 60%,#2A1C12 135%)' }}>
              <Heart size={72} fill="#F5E9E2" className="text-cream" strokeWidth={1.4} />
            </div>
          ) : (
            <Cover seed={seed} palette={paletteFromSeed(seed)} className="h-40 w-40 flex-none shadow-card sm:h-48 sm:w-48" rounded="rounded-3xl" />
          )}

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-sage">{isLikedView ? 'Коллекция' : 'Плейлист'}</p>

            {/* name — inline editable for owned playlists */}
            {editing && playlist ? (
              <form onSubmit={(e) => { e.preventDefault(); commitRename(); }} className="mt-2 flex items-center gap-2">
                <input
                  autoFocus
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  onBlur={commitRename}
                  maxLength={64}
                  className="w-full max-w-xl rounded-xl border border-blush/40 bg-cream/[0.05] px-4 py-2 font-display text-xl font-semibold text-cream outline-none"
                  aria-label="Название плейлиста"
                />
                <button type="submit" className="flex h-11 w-11 items-center justify-center rounded-full bg-blush text-ink-900" aria-label="Сохранить">
                  <Check size={19} />
                </button>
              </form>
            ) : (
              <button onClick={() => playlist && setEditing(true)} className="group mt-2 flex max-w-full items-center gap-3 text-left" title={playlist ? 'Переименовать' : undefined}>
                <h1 className="font-display text-3xl font-extrabold leading-[1.1] text-cream sm:text-5xl break-words">{name}</h1>
                {playlist && <Pencil size={17} className="flex-none text-muted opacity-0 transition group-hover:opacity-100" />}
              </button>
            )}

            <p className="mt-3 text-[11.5px] text-cream/70">
              <span className="font-semibold text-cream">{me?.displayName}</span>
              <span className="mx-2 text-muted">·</span>
              {tracks.length} {pluralTracks(tracks.length)}{totalMinutes > 0 && <>, около {totalMinutes} мин</>}
            </p>

            {/* actions */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => (showPause ? void toggle() : startPlayback(false))}
                className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-blush text-ink-900 shadow-glow transition hover:scale-105 hover:bg-blush-soft"
                aria-label={showPause ? 'Пауза' : 'Слушать плейлист'}
              >
                {showPause ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" className="ml-0.5" />}
              </button>
              <button
                onClick={() => startPlayback(true)}
                className="flex h-12 w-12 items-center justify-center rounded-full border hairline text-cream/85 transition hover:border-sage/50 hover:text-sage"
                title="Перемешать"
                aria-label="Перемешать"
              >
                <Shuffle size={18} />
              </button>

              {!isLikedView && playlist && (
                <>
                  <button onClick={() => setAddOpen((v) => !v)} className={`flex h-12 items-center gap-2 rounded-full border px-4 text-[11.5px] font-semibold transition ${addOpen ? 'border-sage/50 text-sage' : 'hairline text-cream/85 hover:text-cream'}`}>
                    <Plus size={16} /> Добавить песни
                  </button>
                  <button onClick={() => shufflePlaylistCover(playlist.id)} className="flex h-12 w-12 items-center justify-center rounded-full border hairline text-cream/85 transition hover:text-blush" title="Перемешать обложку" aria-label="Перемешать обложку">
                    <Dices size={18} />
                  </button>
                  {confirmDelete ? (
                    <span className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          deletePlaylist(playlist.id);
                          toast('Плейлист удалён');
                          navigate('/library');
                        }}
                        className="h-12 rounded-full bg-blush px-4 text-[11.5px] font-bold text-ink-900"
                      >
                        Удалить точно
                      </button>
                      <button onClick={() => setConfirmDelete(false)} className="h-12 rounded-full border hairline px-4 text-[11.5px] font-semibold text-muted hover:text-cream">
                        Отмена
                      </button>
                    </span>
                  ) : (
                    <button onClick={() => setConfirmDelete(true)} className="flex h-12 w-12 items-center justify-center rounded-full border hairline text-cream/85 transition hover:border-blush/40 hover:text-blush" title="Удалить плейлист" aria-label="Удалить плейлист">
                      <Trash2 size={18} />
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* ——— add songs panel ——— */}
        {addOpen && playlist && (
          <div className="mt-6 max-w-2xl rounded-3xl border hairline bg-cream/[0.04] p-4">
            <div className="flex items-center gap-2 rounded-2xl border hairline bg-ink-950/40 px-4">
              <Search size={16} className="flex-none text-muted" />
              <input
                autoFocus
                value={addQuery}
                onChange={(e) => setAddQuery(e.target.value)}
                placeholder="Поиск среди треков WarmWave…"
                className="h-12 min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted"
              />
              <button onClick={() => setAddQuery('')} aria-label="Очистить"><X size={16} className="text-muted hover:text-cream" /></button>
            </div>
            <div className="mt-2 max-h-72 overflow-y-auto">
              {suggestions.map((t) => (
                <div key={t.id} className="group flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-cream/5">
                  <Cover seed={t.id + t.title} palette={t.palette} className="h-10 w-10 flex-none" rounded="rounded-md" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12.5px] font-medium text-cream">{t.title}</p>
                    <p className="truncate text-[10.5px] text-muted">{t.artist}</p>
                  </div>
                  <span className="text-[10px] tabular-nums text-muted">{formatTime(t.duration)}</span>
                  <button
                    onClick={() => {
                      addToPlaylist(playlist.id, t.id);
                      toast(`Добавлено в «${playlist.name}»`);
                    }}
                    className="flex h-9 w-9 flex-none items-center justify-center rounded-full border hairline text-cream/80 transition hover:border-blush hover:text-blush"
                    aria-label="Добавить"
                  >
                    <Plus size={17} />
                  </button>
                </div>
              ))}
              {suggestions.length === 0 && <p className="px-3 py-6 text-center text-[12px] text-muted">Ничего не нашлось под «{addQuery}»</p>}
            </div>
          </div>
        )}
      </div>

      {/* ——— tracklist ——— */}
      <div className="mt-7 px-2 sm:px-4 lg:px-6">
        <div className="grid grid-cols-[1.6rem_minmax(0,1fr)_2.2rem_2.2rem_2.6rem] items-center gap-2 border-b hairline px-2 pb-2 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-muted md:grid-cols-[1.6rem_minmax(0,1fr)_7.5rem_2.2rem_2.2rem_2.6rem] md:px-3">
          <span className="text-center">#</span>
          <span>Название</span>
          <span className="hidden md:block">Жанр</span>
          <span />
          <span />
          <span className="justify-self-end">Время</span>
        </div>

        <div className="mt-1.5 space-y-0.5">
          {tracks.map((t, i) => (
            <TrackRow
              key={`${t.id}-${i}`}
              track={t}
              index={i}
              contextIds={tracks.map((x) => x.id)}
              onRemove={
                isLikedView
                  ? () => {
                      toggleLike(t.id);
                      toast('Убрали из любимого');
                    }
                  : () => {
                      if (playlist) removeFromPlaylist(playlist.id, t.id);
                      toast('Убрано из плейлиста');
                    }
              }
              removeLabel={isLikedView ? 'Убрать из любимого' : 'Убрать из плейлиста'}
            />
          ))}
        </div>

        {tracks.length === 0 && (
          <button onClick={() => setAddOpen(true)} className="mt-10 flex w-full flex-col items-center gap-3 rounded-3xl border border-dashed border-cream/15 py-14 text-center transition hover:border-sage/40">
            <ListMusic size={38} strokeWidth={1.2} className="text-muted" />
            <span className="text-[13px] font-medium text-cream">Пока пусто — но это временно</span>
            <span className="text-[11px] text-muted">Нажмите, чтобы добавить первые песни</span>
          </button>
        )}
      </div>
    </div>
  );
}
