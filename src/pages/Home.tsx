import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Eye, Heart, Library, ListMusic, ListPlus, Play, Radio } from 'lucide-react';
import Cover from '../components/Cover';
import PlaylistCard from '../components/PlaylistCard';
import { TRACKS } from '../data/tracks';
import { LIVE_CHANNELS } from '../data/personas';
import { useAuth } from '../store/auth';
import { useLibrary } from '../store/library';
import { usePlayer } from '../store/player';
import { resolveTracks } from '../lib/trackResolver';
import { greetingForHour, pluralMinutes } from '../lib/format';
import { useUI } from '../store/ui';

const MIXES = [
  { seed: 311, name: 'Неон и дождь', desc: 'Dreamwave и lo-fi: трасса в час ночи', match: (t: (typeof TRACKS)[number]) => t.style === 'dreamwave' || t.style === 'lofi', palette: ['#E8B6B9', '#9BBCB7', '#23160E'] as [string, string, string] },
  { seed: 97, name: 'Тёплая тишина', desc: 'Амбиент, который дышит вместе с вами', match: (t: (typeof TRACKS)[number]) => t.style === 'ambient', palette: ['#9BBCB7', '#F5E9E2', '#23160E'] as [string, string, string] },
  { seed: 733, name: 'Ночной город', desc: 'FM-волна, city pop и тёмная синта', match: (t: (typeof TRACKS)[number]) => t.style === 'fm' || t.style === 'citypop' || t.style === 'darkwave', palette: ['#D48F94', '#F5E9E2', '#1A110B'] as [string, string, string] },
];

export default function Home() {
  const navigate = useNavigate();
  const me = useAuth((s) => s.users.find((u) => u.id === s.currentUserId));
  const minutes = useLibrary((s) => s.minutes);
  const playlists = useLibrary((s) => s.playlists);
  const liked = useLibrary((s) => s.liked);
  const recents = useLibrary((s) => s.recents);
  const playQueue = usePlayer((s) => s.playQueue);
  const setAddToTrackId = useUI((s) => s.setAddToTrackId);

  const hour = new Date().getHours();
  const firstName = (me?.displayName ?? 'друг').split(' ')[0];
  const recentTracks = useMemo(() => resolveTracks(recents.slice(0, 8)), [recents]);
  const firstPlaylist = playlists[0];

  const playMix = (mix: (typeof MIXES)[number]) => {
    const ids = TRACKS.filter(mix.match).map((t) => t.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = (mix.seed * (i + 7) + i * 13) % (i + 1);
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    void playQueue(ids, 0);
  };

  return (
    <div className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      {/* ——— greeting ——— */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-cream sm:text-4xl">
            {greetingForHour(hour)}, <span className="text-gradient">{firstName}</span>
          </h1>
          <p className="mt-1.5 text-[12px] text-muted">
            {new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })} · вы слушаете волну уже {pluralMinutes(minutes)}
          </p>
        </div>
        <Link to="/library" className="group flex items-center gap-1.5 text-[12px] font-semibold text-sage transition hover:text-sage-soft">
          Вся моя волна
          <ChevronRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* ——— quick tiles ——— */}
      <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <button
          onClick={() => {
            if (liked.length) void playQueue(liked, 0);
            else navigate('/library');
          }}
          className="group flex h-16 items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-blush/25 to-blush/5 text-left transition hover:from-blush/35 hover:to-blush/10"
        >
          <span className="flex h-16 w-16 flex-none items-center justify-center bg-blush/30">
            <Heart size={22} className="text-blush" fill="currentColor" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-bold text-cream">Любимое</span>
            <span className="block text-[10.5px] text-muted">{liked.length} треков</span>
          </span>
          <Play size={18} className="mr-4 flex-none text-cream/0 transition group-hover:text-cream" fill="currentColor" />
        </button>

        <button
          onClick={() => (firstPlaylist ? navigate(`/playlist/${firstPlaylist.id}`) : navigate('/library'))}
          className="group flex h-16 items-center gap-3 overflow-hidden rounded-2xl bg-cream/[0.05] text-left transition hover:bg-cream/[0.08]"
        >
          {firstPlaylist ? (
            <Cover seed={firstPlaylist.seed} className="h-16 w-16 flex-none" rounded="rounded-none" palette={['#E8B6B9', '#9BBCB7', '#23160E']} />
          ) : (
            <span className="flex h-16 w-16 flex-none items-center justify-center bg-cream/10"><ListMusic size={22} className="text-muted" /></span>
          )}
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-bold text-cream">{firstPlaylist?.name ?? 'Создать плейлист'}</span>
            <span className="block text-[10.5px] text-muted">{firstPlaylist ? 'Ваш плейлист' : 'Руки чешутся?'}</span>
          </span>
          <ChevronRight size={18} className="mr-4 flex-none text-muted transition group-hover:text-cream" />
        </button>

        <button
          onClick={() => navigate('/live')}
          className="group flex h-16 items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-sage/20 to-transparent text-left transition hover:from-sage/30"
        >
          <span className="flex h-16 w-16 flex-none items-center justify-center bg-sage/15">
            <Radio size={22} className="text-sage" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-bold text-cream">Эфиры</span>
            <span className="flex items-center gap-1.5 text-[10.5px] text-sage"><span className="live-dot inline-block h-1.5 w-1.5 rounded-full bg-blush" /> {LIVE_CHANNELS.length} канала в прямом эфире</span>
          </span>
          <ChevronRight size={18} className="mr-4 flex-none text-muted transition group-hover:text-cream" />
        </button>
      </div>

      {/* ——— mixes ——— */}
      <section className="mt-9">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-[15px] font-semibold text-cream sm:text-lg">Сделано для вас</h2>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">генеративные миксы</span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {MIXES.map((mix) => (
            <button
              key={mix.seed}
              onClick={() => playMix(mix)}
              className="group relative flex h-40 flex-col justify-between overflow-hidden rounded-3xl border hairline p-5 text-left"
              style={{ background: `radial-gradient(120% 160% at 82% 8%, ${mix.palette[0]}33 0%, transparent 52%), radial-gradient(80% 120% at 0% 100%, ${mix.palette[1]}2e 0%, transparent 55%), #2A1C12` }}
            >
              <div className="relative">
                <p className="font-display text-[17px] font-semibold leading-snug text-cream">{mix.name}</p>
                <p className="mt-1.5 max-w-[210px] text-[10.5px] leading-snug text-cream/55">{mix.desc}</p>
              </div>
              <div className="relative flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/50">
                  <ListPlus size={12} /> Микс дня
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink-900 transition-all duration-300 group-hover:scale-110 group-hover:bg-blush">
                  <Play size={17} fill="currentColor" className="ml-0.5" />
                </span>
              </div>
              <Cover seed={mix.seed * 7 + 13} palette={mix.palette} className="pointer-events-none absolute -right-5 -top-6 h-32 w-32 rotate-12 opacity-40 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" rounded="rounded-2xl" />
            </button>
          ))}
        </div>
      </section>

      {/* ——— live now ——— */}
      <section className="mt-9">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-[15px] font-semibold text-cream sm:text-lg">В эфире сейчас</h2>
          <Link to="/live" className="group flex items-center gap-1 text-[11px] font-semibold text-sage hover:text-sage-soft">
            Все эфиры <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          {LIVE_CHANNELS.map((ch) => (
            <button
              key={ch.id}
              onClick={() => navigate('/live')}
              className="group w-44 flex-none snap-start overflow-hidden rounded-2xl border hairline bg-cream/[0.04] text-left transition hover:border-blush/30 sm:w-52"
            >
              <div className="relative flex h-24 items-center justify-center overflow-hidden sm:h-28" style={{ background: `linear-gradient(140deg, ${ch.hue[0]}55, transparent 60%), linear-gradient(230deg, ${ch.hue[1]}66, transparent 60%), #1A110B` }}>
                <Radio size={26} className="text-cream/25 transition group-hover:scale-110 group-hover:text-cream/40" />
                <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-md bg-ink-950/85 px-2 py-1 text-[8.5px] font-bold uppercase tracking-[0.18em] text-blush backdrop-blur-sm">
                  <span className="live-dot h-1.5 w-1.5 rounded-full bg-blush" /> Live
                </span>
                <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-ink-950/85 px-2 py-1 text-[9.5px] font-medium text-cream/85 backdrop-blur-sm">
                  <Eye size={10} /> {ch.viewers}
                </span>
              </div>
              <div className="p-3">
                <p className="truncate text-[12px] font-semibold text-cream">{ch.name}</p>
                <p className="mt-0.5 line-clamp-2 min-h-[2.1em] text-[10px] leading-snug text-muted">{ch.title}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ——— recently played ——— */}
      {recentTracks.length > 0 && (
        <section className="mt-9">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-[15px] font-semibold text-cream sm:text-lg">Недавно слушали</h2>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            {recentTracks.map((t) => (
              <div key={t.id} className="group relative w-36 flex-none snap-start rounded-2xl bg-cream/[0.04] p-3 transition hover:bg-cream/[0.07] sm:w-40">
                <button onClick={() => void playQueue([t.id], 0)} className="block w-full" aria-label={`Слушать ${t.title}`}>
                  <Cover seed={t.id + t.title} palette={t.palette} className="aspect-square w-full shadow-card" rounded="rounded-xl" />
                </button>
                <button
                  onClick={() => setAddToTrackId(t.id)}
                  className="absolute right-5 top-32 flex h-8 w-8 items-center justify-center rounded-full bg-ink-950/80 text-cream/80 opacity-0 backdrop-blur-sm transition group-hover:opacity-100 hover:text-blush"
                  aria-label="Добавить в плейлист"
                >
                  <ListPlus size={15} />
                </button>
                <p className="mt-2.5 truncate text-[12px] font-semibold text-cream">{t.title}</p>
                <p className="truncate text-[10.5px] text-muted">{t.artist}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ——— your playlists ——— */}
      {playlists.length > 0 && (
        <section className="mt-9">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-[15px] font-semibold text-cream sm:text-lg">Ваши плейлисты</h2>
            <Link to="/library" className="group flex items-center gap-1 text-[11px] font-semibold text-sage hover:text-sage-soft">
              <Library size={13} /> Все <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {playlists.slice(0, 5).map((p) => (
              <PlaylistCard key={p.id} playlistId={p.id} name={p.name} seed={p.seed} trackIds={p.trackIds} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
