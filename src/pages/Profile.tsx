import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera, Check, Code2, Flame, Gamepad2, Github, Globe, Headphones, Image as ImageIcon,
  Library, LogOut, Music2, RotateCcw, Send, Share2, Twitch, Twitter, Upload, UserPen,
} from 'lucide-react';
import Avatar from '../components/Avatar';
import PlaylistCard from '../components/PlaylistCard';
import { useAuth, BANNER_PRESETS, AVATAR_PRESETS } from '../store/auth';
import { useLibrary } from '../store/library';
import { usePlayer } from '../store/player';
import { toast } from '../store/toast';
import { fileToDataURL } from '../lib/image';
import { pluralMinutes } from '../lib/format';
import brandArt from '../assets/warmwave-brand.jpg';

const CSS_EXAMPLE = `/* ваша волна — ваши правила */
::selection { background: #9BBCB7; color: #23160E; }
::-webkit-scrollbar-thumb { background: #E8B6B9; }
.hairline { border-color: rgba(232,182,185,0.22); }`;

export default function Profile() {
  const navigate = useNavigate();
  const me = useAuth((s) => s.users.find((u) => u.id === s.currentUserId));
  const currentUserId = useAuth((s) => s.currentUserId)!;
  const profile = useAuth((s) => s.profile)!;
  const updateProfile = useAuth((s) => s.updateProfile);
  const updateSocials = useAuth((s) => s.updateSocials);
  const updateEffects = useAuth((s) => s.updateEffects);
  const resetProfile = useAuth((s) => s.resetProfile);
  const logout = useAuth((s) => s.logout);

  const minutes = useLibrary((s) => s.minutes);
  const liked = useLibrary((s) => s.liked);
  const uploads = useLibrary((s) => s.uploads);
  const playlists = useLibrary((s) => s.playlists);
  const genreCounts = useLibrary((s) => s.genreCounts);
  const topGenre = useMemo(() => {
    const entries = Object.entries(genreCounts);
    if (!entries.length) return null;
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0][0];
  }, [genreCounts]);
  const playerStop = usePlayer((s) => s.stopAndClear);
  const libraryReset = useLibrary((s) => s.reset);

  const [tab, setTab] = useState<'profile' | 'custom'>('profile');
  const avatarFileRef = useRef<HTMLInputElement>(null);
  const bannerFileRef = useRef<HTMLInputElement>(null);

  const sparks = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: (i * 71 + 13) % 100,
        size: 2 + ((i * 37) % 4),
        delay: (i * 0.45) % 3.4,
        duration: 2.6 + ((i * 29) % 22) / 10,
      })),
    []
  );

  const effects = profile.effects;
  const banner = profile.banner;
  const bannerIsBrand = banner === 'brand';
  const bannerPreset = BANNER_PRESETS.find((b) => b.id === banner);
  const bannerIsImage = banner.startsWith('data:') || bannerIsBrand;

  const handleLogout = () => {
    playerStop();
    libraryReset();
    logout();
    toast('До встречи на тёплой волне');
    navigate('/login', { replace: true });
  };

  const handleAvatarFile = async (f: File | undefined) => {
    if (!f) return;
    try {
      const dataUrl = await fileToDataURL(f, 256, 0.85);
      updateProfile({ avatar: dataUrl });
      toast('Новая аватарка — очень вы');
    } catch {
      toast('Не удалось прочитать изображение');
    }
  };

  const handleBannerFile = async (f: File | undefined) => {
    if (!f) return;
    try {
      const dataUrl = await fileToDataURL(f, 1600, 0.82);
      updateProfile({ banner: dataUrl });
      toast('Фон обновлён');
    } catch {
      toast('Не удалось прочитать изображение');
    }
  };

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(`@${me?.username}`);
      toast('Ник скопирован — делитесь волной');
    } catch {
      toast(`Ваш ник: @${me?.username}`);
    }
  };

  const socialDefs: { key: keyof typeof profile.socials; label: string; placeholder: string; icon: JSX.Element }[] = [
    { key: 'twitch', label: 'Twitch', placeholder: 'nickname', icon: <Twitch size={15} /> },
    { key: 'discord', label: 'Discord', placeholder: 'ник или @ник', icon: <Gamepad2 size={15} /> },
    { key: 'telegram', label: 'Telegram', placeholder: '@username', icon: <Send size={15} /> },
    { key: 'github', label: 'GitHub', placeholder: 'username', icon: <Github size={15} /> },
    { key: 'x', label: 'X / Twitter', placeholder: '@handle', icon: <Twitter size={15} /> },
    { key: 'site', label: 'Сайт', placeholder: 'warmwave.example', icon: <Globe size={15} /> },
  ];

  const linkFor = (key: keyof typeof profile.socials, value: string): string | null => {
    const v = value.trim();
    if (!v) return null;
    if (v.startsWith('http://') || v.startsWith('https://')) return v;
    const clean = v.replace(/^@/, '');
    switch (key) {
      case 'twitch': return `https://twitch.tv/${clean}`;
      case 'telegram': return `https://t.me/${clean}`;
      case 'github': return `https://github.com/${clean}`;
      case 'x': return `https://x.com/${clean}`;
      case 'site': return `https://${v}`;
      default: return null;
    }
  };

  const libraryCount = liked.length + uploads.length;
  const memberSince = me ? new Date(me.createdAt).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' }) : '';

  return (
    <div className="pb-14">
      {/* ——————————— banner ——————————— */}
      <div
        className={`relative h-44 overflow-hidden sm:h-56 ${effects.grain ? 'ww-grain' : ''} ${effects.crt ? 'ww-crt' : ''}`}
        style={!bannerIsImage && bannerPreset ? { background: bannerPreset.css } : undefined}
      >
        {bannerIsImage && (
          <img
            src={bannerIsBrand ? brandArt : banner}
            alt="Фон профиля"
            className={`h-full w-full object-cover ${bannerIsBrand ? 'object-[38%_22%]' : 'object-center'}`}
            draggable={false}
          />
        )}
        {effects.sparks &&
          sparks.map((s) => (
            <span
              key={s.id}
              className="pointer-events-none absolute bottom-2 rounded-full bg-blush"
              style={{
                left: `${s.left}%`,
                width: s.size,
                height: s.size,
                opacity: 0,
                boxShadow: '0 0 6px 1px rgba(232,182,185,0.8)',
                animation: `rise ${s.duration}s ease-out ${s.delay}s infinite`,
              }}
            />
          ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#23160E] via-[#23160E]/35 to-transparent" />
        <button
          onClick={() => setTab('custom')}
          className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full border border-cream/20 bg-ink-950/60 px-4 py-2 text-[10.5px] font-semibold text-cream/90 backdrop-blur-md transition hover:bg-ink-950/80 hover:text-cream"
        >
          <Camera size={13} /> Изменить фон
        </button>
      </div>

      {/* ——————————— identity row ——————————— */}
      <div className="px-4 sm:px-8">
        <div className="-mt-14 flex flex-wrap items-end justify-between gap-4 sm:-mt-20">
          <div className={effects.ring ? 'ww-ring' : ''}>
            {effects.ring && <div className="ring-spin" aria-hidden="true" />}
            <div className={effects.ring ? 'ring-inner' : ''}>
              <div className={effects.glow ? 'ww-glow rounded-full' : 'rounded-full'}>
                <Avatar seed={profile.avatar ?? currentUserId} size={128} className="h-28 w-28 sm:h-36 sm:w-36" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 pb-2">
            <button onClick={() => void copyHandle()} className="flex h-11 items-center gap-2 rounded-full border hairline bg-cream/[0.04] px-4 text-[11px] font-semibold text-cream/85 transition hover:text-cream" title="Копировать ник">
              <Share2 size={14} /> <span className="hidden sm:inline">@{me?.username}</span>
            </button>
            <button onClick={handleLogout} className="flex h-11 w-11 items-center justify-center rounded-full border border-blush/25 text-blush transition hover:bg-blush/10" aria-label="Выйти" title="Выйти из аккаунта">
              <LogOut size={17} />
            </button>
          </div>
        </div>

        <h1 className="mt-4 font-display text-2xl font-extrabold text-cream sm:text-4xl">{me?.displayName}</h1>
        <p className="mt-1 text-[11.5px] text-muted">@{me?.username} · на волне с {memberSince}</p>

        {/* status line */}
        <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full border border-sage/25 bg-sage/10 py-1.5 pl-3 pr-4">
          <Music2 size={13} className="flex-none text-sage" />
          <span className="truncate text-[12px] font-medium text-sage-soft">{profile.status || 'слушаю тёплую волну'}</span>
        </div>

        {profile.bio && <p className="mt-4 max-w-xl whitespace-pre-line text-[13.5px] leading-relaxed text-cream/85">{profile.bio}</p>}

        {/* socials */}
        {socialDefs.some(({ key }) => profile.socials[key].trim()) && (
          <div className="mt-4 flex flex-wrap gap-2">
            {socialDefs.map(({ key, label, icon }) => {
              const value = profile.socials[key].trim();
              if (!value) return null;
              const href = linkFor(key, value);
              const inner = (
                <>
                  {icon}
                  <span className="max-w-[140px] truncate">{value}</span>
                </>
              );
              const cls =
                'flex h-9 items-center gap-2 rounded-full border hairline bg-cream/[0.04] px-3.5 text-[11px] font-medium text-cream/85 transition hover:border-sage/40 hover:text-cream';
              return href ? (
                <a key={key} href={href} target="_blank" rel="noreferrer noopener" className={cls} title={label}>
                  {inner}
                </a>
              ) : (
                <button key={key} className={cls} title={`${label} — нажмите, чтобы скопировать`} onClick={() => { void navigator.clipboard?.writeText(value).catch(() => undefined); toast(`${label}: ник скопирован`); }}>
                  {inner}
                </button>
              );
            })}
          </div>
        )}

        {/* ——————————— tabs ——————————— */}
        <div className="mt-7 flex items-center gap-1.5 border-b hairline pb-px">
          {(
            [
              ['profile', 'Профиль'],
              ['custom', 'Кастомизация — руками'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`relative h-11 px-4 text-[12px] font-semibold transition sm:px-6 ${tab === id ? 'text-cream' : 'text-muted hover:text-cream/80'}`}
            >
              {label}
              {tab === id && <span className="absolute inset-x-3 -bottom-px h-[2.5px] rounded-t-full bg-blush" />}
            </button>
          ))}
        </div>
      </div>

      {/* ——————————— tab: profile ——————————— */}
      {tab === 'profile' && (
        <div className="px-4 pt-6 sm:px-8">
          {/* stats */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: <Headphones size={20} className="text-sage" />, value: pluralMinutes(minutes), label: 'прослушано на волне' },
              { icon: <Library size={20} className="text-blush" />, value: String(libraryCount), label: libraryCount === 1 ? 'трек в вашей коллекции' : 'треков в вашей коллекции' },
              { icon: <Flame size={20} className="text-blush-deep" />, value: topGenre ?? '—', label: 'ваш главный жанр' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-4 rounded-2xl border hairline bg-cream/[0.04] p-4">
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-ink-950/50">{s.icon}</span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-[15px] font-semibold text-cream">{s.value}</span>
                  <span className="mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-muted">{s.label}</span>
                </span>
              </div>
            ))}
          </div>

          {/* playlists preview */}
          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-[15px] font-semibold text-cream">Ваши плейлисты</h2>
              <button onClick={() => navigate('/library')} className="text-[11px] font-semibold text-sage hover:text-sage-soft">Вся моя волна →</button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {playlists.slice(0, 6).map((p) => (
                <PlaylistCard key={p.id} playlistId={p.id} name={p.name} seed={p.seed} trackIds={p.trackIds} />
              ))}
              {playlists.length === 0 && <p className="col-span-full py-6 text-[12px] text-muted">Плейлистов пока нет — самое время собрать первый в «Моя волна».</p>}
            </div>
          </div>
        </div>
      )}

      {/* ——————————— tab: customization ——————————— */}
      {tab === 'custom' && (
        <div className="space-y-6 px-4 pt-6 sm:px-8">
          {/* avatar */}
          <section className="rounded-3xl border hairline bg-cream/[0.03] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[14px] font-semibold text-cream">Аватарка</h2>
                <p className="mt-1 text-[11px] text-muted">Генеративный портрет, который нарисует только вам — или загрузите своё.</p>
              </div>
              <button onClick={() => avatarFileRef.current?.click()} className="flex h-10 flex-none items-center gap-2 rounded-full border hairline px-4 text-[11px] font-semibold text-cream/85 transition hover:text-cream">
                <Upload size={13} /> Загрузить
              </button>
              <input ref={avatarFileRef} type="file" accept="image/*" hidden onChange={(e) => void handleAvatarFile(e.target.files?.[0])} />
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button onClick={() => updateProfile({ avatar: null })} className={`relative flex h-16 w-16 items-center justify-center rounded-2xl border p-1 transition ${profile.avatar === null ? 'border-blush shadow-glow' : 'hairline hover:border-cream/25'}`} title="По умолчанию — по вашему нику">
                <Avatar seed={currentUserId} size={56} />
              </button>
              {AVATAR_PRESETS.map((preset) => (
                <button
                  key={preset}
                  onClick={() => updateProfile({ avatar: `preset:${preset}` })}
                  className={`relative h-16 w-16 overflow-hidden rounded-2xl border transition ${profile.avatar === `preset:${preset}` ? 'border-blush shadow-glow' : 'hairline hover:border-cream/25'}`}
                  aria-label={`Аватар ${preset}`}
                >
                  <Avatar seed={`preset:${preset}`} size={64} />
                </button>
              ))}
            </div>
          </section>

          {/* banner */}
          <section className="rounded-3xl border hairline bg-cream/[0.03] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[14px] font-semibold text-cream">Фон профиля</h2>
                <p className="mt-1 text-[11px] text-muted">Ваш «постер». Плакат WarmWave, градиент или своя картинка.</p>
              </div>
              <button onClick={() => bannerFileRef.current?.click()} className="flex h-10 flex-none items-center gap-2 rounded-full border hairline px-4 text-[11px] font-semibold text-cream/85 transition hover:text-cream">
                <ImageIcon size={13} /> Своё фото
              </button>
              <input ref={bannerFileRef} type="file" accept="image/*" hidden onChange={(e) => void handleBannerFile(e.target.files?.[0])} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {BANNER_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => updateProfile({ banner: preset.id })}
                  className={`relative h-20 overflow-hidden rounded-2xl border transition ${banner === preset.id ? 'border-blush shadow-glow' : 'hairline hover:border-cream/25'}`}
                  title={preset.label}
                  aria-label={preset.label}
                >
                  {preset.id === 'brand' ? (
                    <img src={brandArt} alt="" className="h-full w-full object-cover object-[38%_25%]" />
                  ) : (
                    <span className="block h-full w-full" style={{ background: preset.css }} />
                  )}
                  {banner === preset.id && (
                    <span className="absolute bottom-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-blush text-ink-900"><Check size={12} strokeWidth={3.5} /></span>
                  )}
                </button>
              ))}
              {banner.startsWith('data:') && (
                <span className="relative h-20 overflow-hidden rounded-2xl border border-blush shadow-glow">
                  <img src={banner} alt="" className="h-full w-full object-cover" />
                  <span className="absolute bottom-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-blush text-ink-900"><Check size={12} strokeWidth={3.5} /></span>
                </span>
              )}
            </div>
          </section>

          {/* status + bio */}
          <section className="rounded-3xl border hairline bg-cream/[0.03] p-5 sm:p-6">
            <h2 className="font-display text-[14px] font-semibold text-cream">Статус и о себе</h2>
            <label className="mt-4 block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted" htmlFor="ww-status">Статус</label>
            <input
              id="ww-status"
              value={profile.status}
              maxLength={64}
              onChange={(e) => updateProfile({ status: e.target.value })}
              className="mt-1.5 h-12 w-full rounded-xl border hairline bg-cream/[0.05] px-4 text-[13px] outline-none focus:border-sage/50"
              placeholder="слушаю тёплую волну"
            />
            <label className="mt-4 block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted" htmlFor="ww-bio">О себе</label>
            <textarea
              id="ww-bio"
              value={profile.bio}
              rows={3}
              maxLength={280}
              onChange={(e) => updateProfile({ bio: e.target.value })}
              className="mt-1.5 w-full resize-y rounded-xl border hairline bg-cream/[0.05] p-4 text-[13px] leading-relaxed outline-none focus:border-sage/50"
              placeholder="Кто вы на волне: любимые жанры, ночные привычки, любимое небо…"
            />
            <p className="mt-1 text-right text-[9.5px] tabular-nums text-muted">{profile.bio.length}/280</p>
          </section>

          {/* socials */}
          <section className="rounded-3xl border hairline bg-cream/[0.03] p-5 sm:p-6">
            <h2 className="font-display text-[14px] font-semibold text-cream">Социальные сети</h2>
            <p className="mt-1 text-[11px] text-muted">Вставьте ники или ссылки — иконки появятся у вас в профиле.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {socialDefs.map(({ key, label, placeholder, icon }) => (
                <label key={key} className="block">
                  <span className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{icon} {label}</span>
                  <input
                    value={profile.socials[key]}
                    onChange={(e) => updateSocials({ [key]: e.target.value })}
                    placeholder={placeholder}
                    className="h-11 w-full rounded-xl border hairline bg-cream/[0.05] px-4 text-[12.5px] outline-none placeholder:text-muted/70 focus:border-sage/50"
                  />
                </label>
              ))}
            </div>
          </section>

          {/* effects */}
          <section className="rounded-3xl border hairline bg-cream/[0.03] p-5 sm:p-6">
            <h2 className="font-display text-[14px] font-semibold text-cream">Эффекты</h2>
            <p className="mt-1 text-[11px] text-muted">Маленькие заклинания поверх профиля. Комбинируйте.</p>
            <div className="mt-4 divide-y divide-cream/[0.06]">
              {(
                [
                  ['glow', 'Неоновое свечение', 'аватар и обложка светятся пион-аурой'],
                  ['ring', 'Кольцо винила', 'вращающаяся градиентная рамка вокруг аватара'],
                  ['grain', 'Плёночное зерно', 'живая зернистость поверх фона, как на старой кассете'],
                  ['crt', 'CRT-строки', 'строчная развёртка эфира из 90-х'],
                  ['sparks', 'Летящие искры', 'лёгкая россыпь искр над баннером'],
                ] as [keyof typeof effects, string, string][]
              ).map(([key, title, desc]) => (
                <div key={key} className="flex items-center justify-between gap-4 py-3.5">
                  <div>
                    <p className="text-[12.5px] font-semibold text-cream/90">{title}</p>
                    <p className="mt-0.5 text-[10.5px] text-muted">{desc}</p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={effects[key]}
                    aria-label={title}
                    data-on={effects[key]}
                    onClick={() => updateEffects({ [key]: !effects[key] })}
                    className="toggle"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* custom css */}
          <section className="rounded-3xl border border-sage/20 bg-sage/[0.04] p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-[14px] font-semibold text-cream"><Code2 size={16} className="text-sage" /> Кодинг · ваш CSS</h2>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              Пишете — WarmWave применяет сразу. Только ваш браузер, только ваш аккаунт. Напоминаем, что настоящих веб-дизайнеров учат 5 лет, но вы уже на верном пути.
            </p>
            <textarea
              value={profile.customCss}
              onChange={(e) => updateProfile({ customCss: e.target.value })}
              spellCheck={false}
              rows={5}
              placeholder="/* .hairline { border-color: hotpink; } */"
              className="mt-3 w-full resize-y rounded-xl border hairline bg-ink-950/60 p-4 font-mono text-[11.5px] leading-relaxed text-sage-soft outline-none placeholder:text-muted/60 focus:border-sage/40"
              aria-label="Ваш CSS"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button onClick={() => updateProfile({ customCss: CSS_EXAMPLE })} className="flex h-10 items-center gap-2 rounded-full border hairline px-4 text-[11px] font-semibold text-sage transition hover:bg-sage/10">
                <Code2 size={13} /> Вставить пример
              </button>
              <button onClick={() => updateProfile({ customCss: '' })} className="flex h-10 items-center gap-2 rounded-full border hairline px-4 text-[11px] font-semibold text-muted transition hover:text-cream">
                <RotateCcw size={13} /> Очистить
              </button>
              <span className="text-[9.5px] uppercase tracking-[0.2em] text-muted/70">применяется мгновенно</span>
            </div>
          </section>

          {/* danger zone */}
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-blush/15 bg-blush/[0.03] p-5 sm:p-6">
            <div>
              <h2 className="font-display text-[13px] font-semibold text-cream">Сбросить оформление</h2>
              <p className="mt-1 text-[10.5px] text-muted">Аватар, фон, эффекты, CSS и соцсети вернутся к заводским. Плейлисты и любимое не тронем.</p>
            </div>
            <button onClick={() => { resetProfile(); toast('Оформление сброшено к заводскому'); }} className="flex h-11 items-center gap-2 rounded-full border border-blush/30 px-5 text-[11px] font-semibold text-blush transition hover:bg-blush/10">
              <RotateCcw size={14} /> Сбросить
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
