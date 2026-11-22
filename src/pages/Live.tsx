import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, Eye, MessageSquare, Radio, Search, Send, UserCheck, UserPlus, Users } from 'lucide-react';
import LiveCanvas from '../components/LiveCanvas';
import Avatar from '../components/Avatar';
import { LIVE_CHANNELS, type LiveChannel } from '../data/personas';
import { toast } from '../store/toast';
import { hashString } from '../lib/rng';

interface LiveChatMsg {
  id: number;
  author: string;
  mine: boolean;
  text: string;
  at: number;
}

let msgSeq = 1;

export default function Live() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [category, setCategory] = useState<'Все' | 'Музыка' | 'Сообщество'>('Все');
  const [followed, setFollowed] = useState<Set<string>>(() => new Set());
  const [viewers, setViewers] = useState<Record<string, number>>(() =>
    Object.fromEntries(LIVE_CHANNELS.map((c) => [c.id, c.viewers]))
  );

  const selected = LIVE_CHANNELS.find((c) => c.id === selectedId) ?? null;

  // viewer count drift
  useEffect(() => {
    const id = window.setInterval(() => {
      setViewers((v) => {
        const next = { ...v };
        for (const c of LIVE_CHANNELS) {
          const delta = Math.round((Math.random() - 0.48) * 22);
          next[c.id] = Math.max(140, Math.min(1900, (next[c.id] ?? c.viewers) + delta));
        }
        return next;
      });
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const filtered = LIVE_CHANNELS.filter((c) => category === 'Все' || c.category === category);

  if (selected) {
    return (
      <WatchView
        channel={selected}
        viewers={viewers[selected.id] ?? selected.viewers}
        followed={followed.has(selected.id)}
        onToggleFollow={() => {
          setFollowed((prev) => {
            const next = new Set(prev);
            if (next.has(selected.id)) next.delete(selected.id);
            else next.add(selected.id);
            return next;
          });
          toast(followed.has(selected.id) ? 'Подписка отменена' : `Вы с ${selected.name} — уведомления включены`);
        }}
        onBack={() => setSelectedId(null)}
      />
    );
  }

  return (
    <div className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-3 font-display text-2xl font-semibold text-cream sm:text-4xl">
            Эфиры
            <span className="flex items-center gap-2 rounded-full bg-blush/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-blush">
              <span className="live-dot h-2 w-2 rounded-full bg-blush" /> live
            </span>
          </h1>
          <p className="mt-1.5 max-w-md text-[12px] leading-relaxed text-muted">
            Музыка, которую пишут на ваших глазах, уютные комнаты и разговоры у неонового огня. Зайдите — останьтесь.
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {(['Все', 'Музыка', 'Сообщество'] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`h-9 rounded-full px-4 text-[11.5px] font-semibold transition ${category === c ? 'bg-cream text-ink-900' : 'text-muted hover:text-cream'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((ch) => (
          <button
            key={ch.id}
            onClick={() => setSelectedId(ch.id)}
            className="group overflow-hidden rounded-3xl border hairline bg-cream/[0.04] text-left transition hover:border-blush/25 hover:bg-cream/[0.06]"
          >
            <div className="relative overflow-hidden">
              <LiveCanvas mode={ch.mode} className="aspect-video w-full transition duration-700 group-hover:scale-[1.03]" />
              <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md bg-ink-950/85 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-blush backdrop-blur-sm">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-blush" /> Live
              </span>
              <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-md bg-ink-950/85 px-2.5 py-1.5 text-[10px] font-medium tabular-nums text-cream/90 backdrop-blur-sm">
                <Eye size={11} /> {viewers[ch.id] ?? ch.viewers}
              </span>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-950/80 to-transparent" />
            </div>
            <div className="flex items-start gap-3 p-4">
              <Avatar seed={'persona:' + ch.id} size={44} className="mt-0.5 flex-none" />
              <div className="min-w-0">
                <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-cream">{ch.title}</p>
                <p className="mt-1.5 truncate text-[11px] font-medium text-sage">{ch.name} <span className="text-muted">· {ch.streamer}</span></p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted">{ch.category} · {ch.tags.slice(0, 2).join(' · ')}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ————————————————————————————————————————————————
// Watch mode: canvas + live chat
// ————————————————————————————————————————————————

function WatchView({
  channel,
  viewers,
  followed,
  onToggleFollow,
  onBack,
}: {
  channel: LiveChannel;
  viewers: number;
  followed: boolean;
  onToggleFollow: () => void;
  onBack: () => void;
}) {
  const [messages, setMessages] = useState<LiveChatMsg[]>(() => [
    { id: msgSeq++, author: 'ТеплыйПрибой', mine: false, text: 'всем привет с тёплой волны', at: Date.now() - 40000 },
    { id: msgSeq++, author: 'kapotnya_kid', mine: false, text: channel.chatPool[0], at: Date.now() - 21000 },
    { id: msgSeq++, author: 'moonfruit', mine: false, text: 'залетел(а) случайно — останусь надолго', at: Date.now() - 9000 },
  ]);
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState('');
  const chatRef = useRef<HTMLDivElement>(null);
  const startRef = useRef(Date.now() - 1000 * 60 * 74); // already «2 часа» в эфире
  const [uptime, setUptime] = useState('1:14:00');

  // simulated audience chatter
  useEffect(() => {
    const id = window.setInterval(() => {
      setMessages((prev) => {
        const names = ['neon_fox', 'ТеплыйПрибой', 'kapotnya_kid', 'moonfruit', 'lullaby', 'sine_wave', 'frosthome', 'vinylsun'];
        const next: LiveChatMsg = {
          id: msgSeq++,
          author: names[Math.floor(Math.random() * names.length)],
          mine: false,
          text: channel.chatPool[Math.floor(Math.random() * channel.chatPool.length)],
          at: Date.now(),
        };
        return [...prev, next].slice(-70);
      });
    }, 1500 + Math.random() * 1400);
    return () => window.clearInterval(id);
  }, [channel.id]);

  // uptime ticker
  useEffect(() => {
    const id = window.setInterval(() => {
      const s = Math.floor((Date.now() - startRef.current) / 1000);
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const sec = s % 60;
      setUptime(`${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // autoscroll chat
  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const visible = useMemo(
    () => (filter ? messages.filter((m) => m.text.toLowerCase().includes(filter.toLowerCase()) || m.author.toLowerCase().includes(filter.toLowerCase())) : messages),
    [messages, filter]
  );

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: msgSeq++, author: 'Вы', mine: true, text, at: Date.now() }].slice(-70));
    setDraft('');
  };

  const nameColor = (name: string) => (name === 'Вы' ? '#E8B6B9' : `hsl(${hashString(name) % 360} 42% 72%)`);

  return (
    <div className="px-4 pb-8 pt-5 sm:px-6 lg:px-8">
      <button onClick={onBack} className="flex items-center gap-1.5 text-[12px] font-semibold text-muted transition hover:text-cream">
        <ChevronLeft size={17} /> Все эфиры
      </button>

      <div className="mt-4 grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* ——— player column ——— */}
        <div className="min-w-0">
          <div className="relative overflow-hidden rounded-3xl border hairline bg-black shadow-card">
            <LiveCanvas mode={channel.mode} className="aspect-video w-full" />
            <span className="absolute left-4 top-4 flex items-center gap-2 rounded-md bg-blush px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.22em] text-ink-900">
              <span className="h-2 w-2 rounded-full bg-ink-900" /> Live
            </span>
            <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-md bg-ink-950/85 px-3 py-1.5 text-[11px] font-semibold tabular-nums text-cream backdrop-blur-sm">
              <Eye size={12} /> {viewers}
            </span>
            <span className="absolute bottom-4 right-4 rounded-md bg-ink-950/85 px-3 py-1.5 text-[10.5px] tabular-nums text-cream/80 backdrop-blur-sm">
              в эфире {uptime}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-start gap-4">
            <Avatar seed={'persona:' + channel.id} size={58} className="flex-none" />
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-lg font-semibold leading-snug text-cream sm:text-2xl">{channel.title}</h1>
              <p className="mt-1.5 text-[12.5px] font-semibold text-sage">{channel.name} <span className="font-normal text-muted">· {channel.streamer}</span></p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="rounded-md bg-blush/15 px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-blush">{channel.category}</span>
                {channel.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-cream/[0.06] px-2 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-muted">{tag}</span>
                ))}
              </div>
            </div>
            <button
              onClick={onToggleFollow}
              className={`flex h-12 flex-none items-center gap-2 rounded-full px-5 text-[12px] font-bold transition ${
                followed ? 'border border-sage/50 bg-sage/10 text-sage' : 'bg-blush text-ink-900 hover:bg-blush-soft'
              }`}
            >
              {followed ? <UserCheck size={17} /> : <UserPlus size={17} />}
              {followed ? 'Вы подписаны' : 'Подписаться'}
            </button>
          </div>
        </div>

        {/* ——— live chat column ——— */}
        <aside className="flex h-[540px] min-h-0 flex-col overflow-hidden rounded-3xl border hairline bg-ink-950/60 xl:h-auto xl:max-h-none">
          <div className="flex flex-none items-center justify-between border-b hairline px-4 py-3">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/80"><MessageSquare size={13} /> Чат эфира</p>
            <span className="flex items-center gap-1.5 text-[10.5px] tabular-nums text-muted"><Users size={12} /> {viewers}</span>
          </div>

          <div className="flex-none border-b hairline px-3 py-2">
            <div className="flex items-center gap-2 rounded-xl bg-cream/[0.04] px-3">
              <Search size={13} className="text-muted" />
              <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Фильтр чата…" className="h-8 min-w-0 flex-1 bg-transparent text-[11.5px] outline-none placeholder:text-muted" aria-label="Фильтр чата" />
            </div>
          </div>

          <div ref={chatRef} className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-3">
            {visible.map((m) => (
              <p key={m.id} className="text-[12px] leading-snug">
                <span className="font-bold" style={{ color: nameColor(m.author) }}>{m.author}</span>
                <span className="text-cream/45"> · </span>
                <span className="text-cream/[0.88]">{m.text}</span>
              </p>
            ))}
            {visible.length === 0 && <p className="pt-6 text-center text-[11px] text-muted">По фильтру «{filter}» тихо</p>}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex flex-none items-center gap-2 border-t hairline p-3"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Сообщение в эфир…"
              maxLength={220}
              className="h-11 min-w-0 flex-1 rounded-xl border hairline bg-cream/[0.05] px-4 text-[12px] outline-none placeholder:text-muted focus:border-blush/40"
              aria-label="Ваше сообщение"
            />
            <button type="submit" className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-blush text-ink-900 transition hover:bg-blush-soft" aria-label="Отправить">
              <Send size={17} />
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
