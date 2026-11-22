import { House, ListMusic, MessagesSquare, Radio, Search, UserRound } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Avatar from './Avatar';
import { useChat } from '../store/chat';
import { useAuth } from '../store/auth';
import { usePlayer } from '../store/player';
import EqBars from './EqBars';

const NAV = [
  { to: '/', label: 'Главная', icon: House, exact: true },
  { to: '/search', label: 'Поиск', icon: Search, exact: false },
  { to: '/library', label: 'Моя волна', icon: ListMusic, exact: false },
  { to: '/live', label: 'Эфиры', icon: Radio, exact: false },
  { to: '/chats', label: 'Сообщения', icon: MessagesSquare, exact: false },
];

export default function Rail() {
  const unread = useChat((s) => Object.values(s.unread).reduce((a, b) => a + b, 0));
  const profile = useAuth((s) => s.profile);
  const currentUserId = useAuth((s) => s.currentUserId);
  const playing = usePlayer((s) => s.playing);
  const location = useLocation();

  return (
    <aside className="relative z-30 flex h-full w-[76px] flex-none flex-col items-center border-r hairline bg-ink-950/60 py-4">
      <Logo to="/" size={42} />

      <nav className="mt-8 flex flex-col items-center gap-1.5">
        {NAV.map(({ to, label, icon: Icon, exact }) => {
          const active = exact ? location.pathname === to : location.pathname.startsWith(to);
          const isChats = to === '/chats';
          return (
            <NavLink
              key={to}
              to={to}
              title={label}
              aria-label={label}
              className={`group relative flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 ${
                active ? 'bg-blush/15 text-blush' : 'text-muted hover:bg-cream/5 hover:text-cream'
              }`}
            >
              {active && <span className="absolute left-[-14px] h-7 w-[3.5px] rounded-r-full bg-blush" />}
              <Icon size={21} strokeWidth={active ? 2.3 : 1.8} />
              {isChats && unread > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-blush px-1 text-[9px] font-bold text-ink-900">
                  {unread > 9 ? '9+' : unread}
                </span>
              )}
              <span className="pointer-events-none absolute left-[64px] z-50 origin-left scale-90 whitespace-nowrap rounded-lg border hairline bg-ink-850 px-3 py-1.5 text-[11px] font-medium text-cream opacity-0 shadow-card transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                {label}
              </span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col items-center gap-4">
        {playing && (
          <div title="Сейчас играет" className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage/10">
            <EqBars color="#9BBCB7" className="h-4" />
          </div>
        )}
        <Link to="/profile" title="Мой профиль" aria-label="Мой профиль" className="group relative">
          <Avatar seed={profile?.avatar ?? currentUserId} size={44} className="ring-2 ring-transparent transition group-hover:ring-blush/60" />
          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-ink-950 bg-sage" />
        </Link>
      </div>
    </aside>
  );
}
