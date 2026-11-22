import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pause, Play, Search, SearchX, X } from 'lucide-react';
import Cover from '../components/Cover';
import TrackRow from '../components/TrackRow';
import { GENRES, TRACKS } from '../data/tracks';
import { allPlayableTracks } from '../lib/trackResolver';
import { useLibrary } from '../store/library';
import { usePlayer } from '../store/player';
import { hashString } from '../lib/rng';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState<string | null>(null);
  const navigate = useNavigate();
  const playQueue = usePlayer((s) => s.playQueue);
  const toggle = usePlayer((s) => s.toggle);
  const currentId = usePlayer((s) => s.currentId);
  const playing = usePlayer((s) => s.playing);
  const playlists = useLibrary((s) => s.playlists);

  useEffect(() => {
    const el = document.getElementById('ww-search-input');
    el?.focus();
  }, []);

  const q = query.trim().toLowerCase();
  const effective = genre ? genre.toLowerCase() : q;

  const results = useMemo(() => {
    if (!effective) return [];
    return allPlayableTracks().filter((t) =>
      [t.title, t.artist, t.album, t.genre].some((f) => f.toLowerCase().includes(effective))
    );
  }, [effective]);

  const matchedPlaylists = useMemo(() => {
    if (!q) return [];
    return playlists.filter((p) => p.name.toLowerCase().includes(q));
  }, [q, playlists]);

  const artists = useMemo(() => {
    if (!effective) return [];
    const map = new Map<string, number>();
    for (const t of TRACKS) {
      if ([t.title, t.artist, t.album, t.genre].some((f) => f.toLowerCase().includes(effective))) {
        map.set(t.artist, (map.get(t.artist) ?? 0) + 1);
      }
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  }, [effective]);

  const topTrack = results[0];
  const isTopPlaying = topTrack && currentId === topTrack.id && playing;

  const pickGenre = (g: string) => {
    setGenre((cur) => (cur === g ? null : g));
    setQuery('');
  };

  const clearAll = () => {
    setQuery('');
    setGenre(null);
  };

  return (
    <div className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      {/* ——— search bar ——— */}
      <div className="relative max-w-2xl">
        <Search size={19} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-sage" />
        <input
          id="ww-search-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setGenre(null);
          }}
          placeholder="Трек, исполнитель, альбом или жанр…"
          autoComplete="off"
          spellCheck={false}
          className="h-14 w-full rounded-2xl border hairline bg-cream/[0.06] pl-14 pr-14 text-[15px] text-cream placeholder:text-muted outline-none transition focus:border-sage/50 focus:bg-cream/[0.08]"
          aria-label="Поиск по WarmWave"
        />
        {(query || genre) && (
          <button onClick={clearAll} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted transition hover:bg-cream/5 hover:text-cream" aria-label="Очистить">
            <X size={18} />
          </button>
        )}
      </div>

      {/* ——— genre chips ——— */}
      <div className="mt-4 flex flex-wrap gap-2">
        {GENRES.slice(0, 10).map((g) => {
          const active = genre === g.id;
          return (
            <button
              key={g.id}
              onClick={() => pickGenre(g.id)}
              className={`rounded-full border px-4 py-2 text-[11px] font-semibold tracking-wide transition-all duration-200 ${
                active
                  ? 'border-transparent bg-blush text-ink-900 shadow-glow'
                  : 'hairline border bg-cream/[0.04] text-cream/75 hover:border-blush/40 hover:text-cream'
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      {/* ——— results ——— */}
      {effective ? (
        results.length === 0 && matchedPlaylists.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <SearchX size={44} strokeWidth={1.2} className="text-muted" />
            <p className="font-display text-lg text-cream">Ничего не нашлось</p>
            <p className="max-w-sm text-[12px] leading-relaxed text-muted">
              Попробуйте иначе: «неон», «дождь», «lo-fi» или имя исполнителя. А ещё — загрузите свою песню в «Моя волна».
            </p>
            <button onClick={clearAll} className="mt-1 rounded-full bg-blush px-6 py-2.5 text-[12.5px] font-bold text-ink-900 transition hover:bg-blush-soft">
              Очистить поиск
            </button>
          </div>
        ) : (
          <div className="mt-7 grid gap-8 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* top result + artists + playlists */}
            <div className="space-y-6">
              {topTrack && (
                <section>
                  <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">Топ-результат</h2>
                  <div className="group relative overflow-hidden rounded-3xl border hairline bg-cream/[0.05] p-6 transition hover:bg-cream/[0.07]">
                    <Cover seed={topTrack.id + topTrack.title} palette={topTrack.palette} className="h-36 w-36 shadow-card" rounded="rounded-2xl" />
                    <p className="mt-5 font-display text-2xl font-semibold leading-tight text-cream">{topTrack.title}</p>
                    <p className="mt-1.5 text-[13px] text-cream/75">
                      {topTrack.artist} <span className="mx-1.5 text-muted">·</span> <span className="text-muted">{topTrack.genre}</span>
                    </p>
                    <button
                      onClick={() => (isTopPlaying ? void toggle() : void playQueue(results.map((t) => t.id), 0))}
                      className="absolute bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-blush text-ink-900 shadow-glow transition hover:scale-110 hover:bg-blush-soft"
                      aria-label={isTopPlaying ? 'Пауза' : 'Слушать'}
                    >
                      {isTopPlaying ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" className="ml-0.5" />}
                    </button>
                  </div>
                </section>
              )}

              {artists.length > 0 && (
                <section>
                  <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">Исполнители</h2>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-4">
                    {artists.map(([name, count]) => (
                      <button
                        key={name}
                        onClick={() => setQuery(name)}
                        className="flex flex-col items-center gap-2 rounded-2xl border hairline bg-cream/[0.04] p-4 transition hover:bg-cream/[0.07]"
                      >
                        <span
                          className="flex h-16 w-16 items-center justify-center rounded-full font-display text-lg text-ink-900"
                          style={{ background: `linear-gradient(140deg, hsl(${hashString(name) % 360} 32% 72%), hsl(${(hashString(name) + 60) % 360} 28% 52%))` }}
                        >
                          {name.slice(0, 1)}
                        </span>
                        <span className="w-full truncate text-center text-[11px] font-semibold text-cream">{name}</span>
                        <span className="text-[9.5px] uppercase tracking-wider text-muted">{count} треков</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {matchedPlaylists.length > 0 && (
                <section>
                  <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">Ваши плейлисты</h2>
                  <div className="flex flex-wrap gap-2">
                    {matchedPlaylists.map((p) => (
                      <button key={p.id} onClick={() => navigate(`/playlist/${p.id}`)} className="rounded-full border hairline bg-cream/[0.04] px-4 py-2 text-[11.5px] font-medium text-cream/85 transition hover:bg-cream/[0.08] hover:text-cream">
                        {p.name}
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* tracks list */}
            <section>
              <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">Треки · {results.length}</h2>
              <div className="space-y-0.5">
                {results.slice(0, 9).map((t, i) => (
                  <TrackRow key={t.id} track={t} index={i} contextIds={results.map((r) => r.id)} />
                ))}
              </div>
            </section>
          </div>
        )
      ) : (
        /* ——— genre browse ——— */
        <section className="mt-7">
          <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">Просмотрите жанры</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
            {GENRES.map((g, i) => (
              <button
                key={g.id}
                onClick={() => pickGenre(g.id)}
                className="relative h-28 overflow-hidden rounded-2xl p-4 text-left transition-transform duration-300 hover:scale-[1.03] sm:h-32"
                style={{ background: `linear-gradient(150deg, ${g.palette[0]} 0%, ${g.palette[1]} 130%)` }}
              >
                <span className="font-display text-[14px] font-semibold leading-tight text-ink-950 drop-shadow-sm sm:text-[15px]">{g.label}</span>
                <Cover
                  seed={i * 91 + 17}
                  palette={[g.palette[0], g.palette[1], '#23160E']}
                  className="absolute -bottom-3 -right-4 h-20 w-20 rotate-[20deg] opacity-90 shadow-card sm:h-24 sm:w-24"
                  rounded="rounded-xl"
                />
              </button>
            ))}
          </div>
          <p className="mt-6 max-w-lg text-[11.5px] leading-relaxed text-muted">
            Совет волны: начните с жанра, а не с названия — WarmWave подскажет треки по настроению. Ctrl K, чтобы вернуться сюда в любой момент.
          </p>
        </section>
      )}
    </div>
  );
}
