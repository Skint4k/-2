import { useState } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Sparkles, Waves } from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth } from '../store/auth';
import brandArt from '../assets/warmwave-brand.jpg';

export default function Login() {
  const currentUserId = useAuth((s) => s.currentUserId);
  const login = useAuth((s) => s.login);
  const register = useAuth((s) => s.register);
  const demoLogin = useAuth((s) => s.demoLogin);
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (currentUserId) return <Navigate to="/" replace />;

  const from = (location.state as { from?: string } | null)?.from;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    window.setTimeout(() => {
      const err = mode === 'login' ? login(username, password) : register(username, displayName, password);
      setBusy(false);
      if (err) {
        setError(err);
        return;
      }
      navigate(from && from !== '/login' ? from : '/', { replace: true });
    }, 450);
  };

  const inputCls =
    'h-12 w-full rounded-xl border hairline bg-cream/[0.045] px-4 text-[13.5px] text-cream placeholder:text-muted outline-none transition focus:border-sage/50 focus:bg-cream/[0.07]';

  return (
    <div className="flex h-full w-full overflow-hidden bg-ink-950 text-cream">
      {/* ——— left: brand art ——— */}
      <div className="relative hidden min-w-0 flex-1 lg:block">
        <img
          src={brandArt}
          alt="WarmWave — арт на палитре бренда: пыльно-бирюзовый, тёмно-коричневый, пион"
          className="absolute inset-0 h-full w-full object-cover object-[38%_30%]"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/10 via-ink-950/25 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />

        <div className="absolute inset-0 flex flex-col justify-between p-10 xl:p-14">
          <Logo size={52} to={null} />

          <div className="max-w-xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-sage" />
              <span className="h-2.5 w-2.5 rounded-full bg-blush" />
              <span className="h-2.5 w-2.5 rounded-full bg-cream/70" />
              <span className="ml-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-cream/70">палитра WarmWave</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.06] xl:text-6xl">
              Тёплая волна<br />
              <span className="text-gradient">вашей музыки</span>
            </h1>
            <p className="mt-6 max-w-md text-[14.5px] leading-relaxed text-cream/85">
              Все треки мира на вашей волне. Плейлисты, собранные руками. Аккаунт, который можно украсить
              как угодно. Эфиры и свой мессенджер — Spotify по духу, Twitch и Discord по характеру.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/60">
              <span className="rounded-full border hairline bg-ink-950/50 px-3.5 py-2 backdrop-blur-sm">Spotify</span>
              <span className="text-blush">×</span>
              <span className="rounded-full border hairline bg-ink-950/50 px-3.5 py-2 backdrop-blur-sm">Twitch</span>
              <span className="text-sage">×</span>
              <span className="rounded-full border hairline bg-ink-950/50 px-3.5 py-2 backdrop-blur-sm">Discord</span>
            </div>
          </div>
        </div>
      </div>

      {/* ——— right: auth form ——— */}
      <div className="relative flex w-full flex-col justify-center overflow-y-auto px-6 py-10 sm:px-10 lg:w-[480px] lg:flex-none xl:w-[540px] lg:px-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(232,182,185,0.09), transparent 65%)' }} />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(155,188,183,0.09), transparent 65%)' }} />

        <div className="relative mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo size={44} to={null} />
          </div>

          <h2 className="font-display text-2xl font-semibold text-cream sm:text-3xl">
            {mode === 'login' ? 'С возвращением' : 'Присоединяйтесь'}
          </h2>
          <p className="mt-2 text-[12.5px] text-muted">
            {mode === 'login' ? 'Волна скучала. Войдите — продолжим с того же места.' : 'Пара деталей — и вы на нашей частоте.'}
          </p>

          {/* tabs */}
          <div className="mt-7 grid grid-cols-2 gap-1 rounded-2xl border hairline bg-cream/[0.04] p-1">
            {(
              [
                ['login', 'Вход'],
                ['register', 'Регистрация'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setError(null);
                }}
                className={`h-11 rounded-xl text-[12.5px] font-semibold transition-all duration-300 ${
                  mode === m ? 'bg-blush text-ink-900 shadow' : 'text-muted hover:text-cream'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="displayName" className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Имя на волне
                </label>
                <input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Как к вам обращаться"
                  className={inputCls}
                  autoComplete="nickname"
                  maxLength={48}
                />
              </div>
            )}
            <div>
              <label htmlFor="username" className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
                Ник
              </label>
              <input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="nikname_wave"
                className={inputCls}
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                maxLength={20}
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
                Пароль
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'register' ? 'Минимум 6 символов' : 'Ваш пароль'}
                  className={`${inputCls} pr-12`}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  required
                />
                <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-cream" aria-label={showPw ? 'Скрыть пароль' : 'Показать пароль'}>
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div role="alert" className="rounded-xl border border-blush/30 bg-blush/10 px-4 py-3 text-[12px] leading-snug text-blush-soft">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blush text-[13.5px] font-bold text-ink-900 transition hover:bg-blush-soft disabled:opacity-70"
            >
              {busy ? <Loader2 size={18} className="animate-spin" /> : <Waves size={18} />}
              {mode === 'login' ? 'Войти на волну' : 'Создать аккаунт'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
            <span className="h-px flex-1 bg-cream/10" />или<span className="h-px flex-1 bg-cream/10" />
          </div>

          <button
            onClick={() => {
              demoLogin();
              navigate('/', { replace: true });
            }}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-sage/40 bg-sage/10 text-[13px] font-semibold text-sage transition hover:bg-sage/20 hover:text-sage-soft"
          >
            <Sparkles size={17} />
            Войти как демо-слушатель
          </button>

          <p className="mt-6 text-center text-[10.5px] leading-relaxed text-muted/80">
            WarmWave 0.9 — данные хранятся локально в вашем браузере: профили, плейлисты и загруженные
            треки. Ничего не улетает на сервер, потому что сервера пока нет — только волна.
          </p>
        </div>
      </div>
    </div>
  );
}
