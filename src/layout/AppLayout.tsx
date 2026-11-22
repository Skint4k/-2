import { useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Rail from '../components/Rail';
import PlayerBar from '../components/PlayerBar';
import QueuePanel from '../components/QueuePanel';
import NowPlayingOverlay from '../components/NowPlayingOverlay';
import AddToPlaylistDialog from '../components/AddToPlaylistDialog';
import Toasts from '../components/Toasts';
import Avatar from '../components/Avatar';
import { useAuth } from '../store/auth';
import { useLibrary } from '../store/library';
import { usePlayer } from '../store/player';
import { useUI } from '../store/ui';
import { toast } from '../store/toast';

const CRUMBS: [RegExp, string][] = [
  [/^\/$/, 'Главная'],
  [/^\/search/, 'Поиск'],
  [/^\/library/, 'Моя волна'],
  [/^\/playlist\//, 'Плейлист'],
  [/^\/live/, 'Эфиры'],
  [/^\/chats/, 'Сообщения'],
  [/^\/profile/, 'Профиль'],
];

function isEditableTarget(t: EventTarget | null): boolean {
  if (!(t instanceof HTMLElement)) return false;
  const tag = t.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable;
}

export default function AppLayout() {
  const profile = useAuth((s) => s.profile);
  const currentUserId = useAuth((s) => s.currentUserId);
  const queueOpen = useUI((s) => s.queueOpen);
  const loadFor = useLibrary((s) => s.loadFor);
  const navigate = useNavigate();
  const location = useLocation();

  // hydrate this user's library (seeds defaults for brand-new accounts)
  useEffect(() => {
    if (currentUserId) loadFor(currentUserId);
  }, [currentUserId, loadFor]);

  // scroll to top on navigation
  useEffect(() => {
    document.getElementById('ww-scroll')?.scrollTo({ top: 0 });
  }, [location.pathname]);

  // inject the user's hand-written CSS (the "Кодинг" tab)
  useEffect(() => {
    const id = 'warmwave-user-css';
    let el = document.getElementById(id) as HTMLStyleElement | null;
    const css = profile?.customCss?.trim();
    if (!css) {
      el?.remove();
      return;
    }
    if (!el) {
      el = document.createElement('style');
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = css;
    return () => {
      // keep styles only while mounted; cleanup handled by next effect run
    };
  }, [profile?.customCss]);

  // global keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const meta = e.ctrlKey || e.metaKey;
      if (meta && (e.code === 'KeyK')) {
        e.preventDefault();
        navigate('/search');
        return;
      }
      if (isEditableTarget(e.target)) return;
      const p = usePlayer.getState();
      const ui = useUI.getState();
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          void p.toggle();
          break;
        case 'ArrowRight':
          void p.seekTo(Math.min(p.duration, p.currentTime + 5));
          break;
        case 'ArrowLeft':
          void p.seekTo(Math.max(0, p.currentTime - 5));
          break;
        case 'ArrowUp':
          e.preventDefault();
          p.setVolume(p.volume + 0.05);
          break;
        case 'ArrowDown':
          e.preventDefault();
          p.setVolume(p.volume - 0.05);
          break;
        case 'KeyL': {
          if (!p.currentId) break;
          const now = useLibrary.getState().toggleLike(p.currentId);
          toast(now ? 'Добавили в любимое' : 'Убрали из любимого');
          break;
        }
        case 'KeyF':
          ui.setNowPlayingOpen(!ui.nowPlayingOpen);
          break;
        case 'Escape':
          ui.setAddToTrackId(null);
          ui.setNowPlayingOpen(false);
          break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  const crumb = CRUMBS.find(([re]) => re.test(location.pathname))?.[1] ?? 'WarmWave';
  const me = useAuth((s) => s.users.find((u) => u.id === s.currentUserId));

  return (
    <div className="noise-bg flex h-full w-full overflow-hidden text-cream">
      <Rail />

      <main className="flex min-w-0 flex-1 flex-col">
        {/* ——— top bar ——— */}
        <header className="flex h-14 flex-none items-center justify-between border-b hairline px-4 sm:px-6">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-muted">{crumb}</p>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => navigate('/search')}
              className="hidden items-center gap-2 rounded-full border hairline bg-cream/[0.04] py-1.5 pl-3 pr-2 text-[11px] text-muted transition hover:text-cream sm:flex"
            >
              <Search size={13} />
              Поиск
              <kbd className="rounded-md border hairline bg-ink-800 px-1.5 py-0.5 text-[9.5px] font-semibold text-sage">Ctrl K</kbd>
            </button>
            <Link to="/profile" className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition hover:bg-cream/5" aria-label="Мой профиль">
              <Avatar seed={profile?.avatar ?? currentUserId} size={30} />
              <span className="hidden max-w-[120px] truncate text-[12px] font-medium text-cream/85 lg:block">
                {me?.displayName}
              </span>
            </Link>
          </div>
        </header>

        {/* ——— content + queue ——— */}
        <div className="flex min-h-0 flex-1">
          <div id="ww-scroll" className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
            <Outlet />
          </div>
          {queueOpen && <QueuePanel />}
        </div>

        <PlayerBar />
      </main>

      <NowPlayingOverlay />
      <AddToPlaylistDialog />
      <Toasts />
    </div>
  );
}
