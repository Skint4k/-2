import { useEffect, useMemo, useRef, useState } from 'react';
import { BellOff, CheckCheck, Hash, MessageCircle, MoonStar, Phone, FlaskConical, Send, Smile, Users, Video } from 'lucide-react';
import Avatar from '../components/Avatar';
import { THREADS, type ChatThread } from '../data/personas';
import { useChat, chatDisplayName, setActiveThread } from '../store/chat';
import { useAuth } from '../store/auth';
import { toast } from '../store/toast';
import { clockTime, timeAgo } from '../lib/format';
import { hashString } from '../lib/rng';

const QUICK_EMOJI = ['🔥', '🎵', '💙', '✨', '🕊️', '🌊', '🎧', '☕'];

export default function Chats() {
  const messages = useChat((s) => s.messages);
  const unread = useChat((s) => s.unread);
  const me = useAuth((s) => s.users.find((u) => u.id === s.currentUserId));

  const [activeId, setActiveId] = useState<string>(THREADS[0].id);
  const [filter, setFilter] = useState('');

  const active = THREADS.find((t) => t.id === activeId) ?? null;

  const filteredThreads = useMemo(
    () => THREADS.filter((t) => !filter.trim() || t.name.toLowerCase().includes(filter.trim().toLowerCase())),
    [filter]
  );

  const lastMessageOf = (tid: string) => {
    const list = messages[tid];
    return list && list.length ? list[list.length - 1] : null;
  };

  return (
    <div className="grid h-full min-h-0 grid-cols-1 md:grid-cols-[320px_minmax(0,1fr)]">
      {/* ——— thread list ——— */}
      <div className={`min-h-0 flex-col border-r hairline bg-ink-950/40 ${active ? 'hidden md:flex' : 'flex'}`}>
        <div className="flex-none border-b hairline p-4">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-lg font-semibold text-cream">Сообщения</h1>
            <button
              onClick={() => toast('Новый диалог скоро появится в меню')}
              className="rounded-full p-2 text-muted transition hover:bg-cream/5 hover:text-cream"
              aria-label="Новое сообщение"
            >
              <MessageCircle size={18} />
            </button>
          </div>
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Поиск по диалогам…"
            className="mt-3 h-10 w-full rounded-xl border hairline bg-cream/[0.05] px-4 text-[12px] outline-none placeholder:text-muted focus:border-sage/40"
            aria-label="Поиск диалогов"
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          {filteredThreads.map((thread) => {
            const last = lastMessageOf(thread.id);
            const count = unread[thread.id] ?? 0;
            const isActive = thread.id === active?.id;
            return (
              <button
                key={thread.id}
                onClick={() => setActiveId(thread.id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition ${
                  isActive ? 'bg-blush/[0.13]' : 'hover:bg-cream/[0.05]'
                }`}
              >
                <ThreadAvatar thread={thread} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={`truncate text-[12.5px] ${count ? 'font-bold text-cream' : 'font-semibold text-cream/90'}`}>{thread.name}</span>
                    {last && <span className="flex-none text-[9px] tabular-nums text-muted">{timeAgo(last.at)}</span>}
                  </div>
                  <div className="mt-0.5 flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] text-muted">
                      {last ? (last.author === 'you' ? 'Вы: ' : '') + last.text : 'Диалог только начинается'}
                    </span>
                    {count > 0 && (
                      <span className="flex h-[18px] min-w-[18px] flex-none items-center justify-center rounded-full bg-blush px-1.5 text-[9px] font-extrabold text-ink-900">
                        {count}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
          {filteredThreads.length === 0 && <p className="px-4 py-10 text-center text-[12px] text-muted">Ничего похожего в диалогах нет</p>}
        </div>
      </div>

      {/* ——— conversation ——— */}
      <div className={`min-h-0 flex-col ${active ? 'flex' : 'hidden md:flex'}`}>
        {active ? (
          <Conversation thread={active} meId={me?.id ?? 'you'} meName={me?.displayName ?? 'Вы'} onBack={() => setActiveId('')} />
        ) : (
          <div className="hidden h-full flex-col items-center justify-center gap-3 text-center md:flex">
            <Users size={36} strokeWidth={1.2} className="text-muted" />
            <p className="text-[13px] font-medium text-cream/80">Выберите диалог слева</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ————————————————————————————————————————————————

function Conversation({ thread, meId, meName, onBack }: { thread: ChatThread; meId: string; meName: string; onBack: () => void }) {
  const messages = useChat((s) => s.messages[thread.id]);
  const typing = useChat((s) => s.typing[thread.id]);
  const send = useChat((s) => s.send);
  const markRead = useChat((s) => s.markRead);

  const [draft, setDraft] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const list = useMemo(() => messages ?? [], [messages]);

  useEffect(() => {
    setActiveThread(thread.id);
    markRead(thread.id);
    return () => setActiveThread(null);
  }, [thread.id, markRead]);

  useEffect(() => {
    markRead(thread.id);
  }, [list.length, thread.id, markRead]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [list.length, typing]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text) return;
    send(thread.id, text);
    setDraft('');
    setShowEmoji(false);
  };

  return (
    <>
      {/* header */}
      <div className="flex flex-none items-center gap-3 border-b hairline px-4 py-3 sm:px-5">
        <button onClick={onBack} className="rounded-full p-1.5 text-muted hover:text-cream md:hidden" aria-label="К списку диалогов">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <ThreadAvatar thread={thread} size={40} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13.5px] font-bold text-cream">{thread.name}</p>
          <p className="truncate text-[10px] text-sage">{thread.detail}</p>
        </div>
        <div className="flex flex-none items-center gap-0.5">
          <button onClick={() => toast('Звонки появятся в WarmWave 1.0 — терпение, волна')} className="rounded-full p-2.5 text-muted transition hover:bg-cream/5 hover:text-cream" aria-label="Голосовой звонок" title="Голосовой звонок">
            <Phone size={18} />
          </button>
          <button onClick={() => toast('Видеосозвоны уже в бэклоге — ждут свою неделю')} className="rounded-full p-2.5 text-muted transition hover:bg-cream/5 hover:text-cream" aria-label="Видеозвонок" title="Видеозвонок">
            <Video size={18} />
          </button>
          <button onClick={() => toast('Уведомления для этого диалога выключены до завтра')} className="rounded-full p-2.5 text-muted transition hover:bg-cream/5 hover:text-cream" aria-label="Выключить уведомления" title="Выключить уведомления">
            <BellOff size={18} />
          </button>
        </div>
      </div>

      {/* messages */}
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3 py-2">
          <span className="h-px flex-1 bg-cream/10" />
          <span className="rounded-full border hairline px-3 py-1 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-muted">Сегодня</span>
          <span className="h-px flex-1 bg-cream/10" />
        </div>

        <div className="mt-2 space-y-4">
          {list.map((m, i) => {
            const mine = m.author === 'you';
            const prevMsg = i > 0 ? list[i - 1] : null;
            const grouped = !!prevMsg && prevMsg.author === m.author && m.at - prevMsg.at < 5 * 60 * 1000;
            return (
              <div key={m.id} className={`flex gap-3 ${mine ? 'flex-row-reverse' : ''}`}>
                {!grouped && <Avatar seed={mine ? meId : 'persona:' + m.author} size={38} className="mt-0.5 flex-none" />}
                <div className={`flex max-w-[78%] flex-col sm:max-w-[65%] ${mine ? 'items-end' : 'items-start'} ${grouped ? (mine ? 'mr-[50px]' : 'ml-[50px]') : ''}`}>
                  {!grouped && (
                    <div className={`mb-1 flex items-baseline gap-2 ${mine ? 'flex-row-reverse' : ''}`}>
                      <span className="text-[10.5px] font-bold" style={{ color: mine ? '#E8B6B9' : `hsl(${hashString(m.author) % 360} 42% 74%)` }}>
                        {mine ? meName : chatDisplayName(m.author)}
                      </span>
                      <span className="text-[9px] tabular-nums text-muted">{clockTime(m.at)}</span>
                    </div>
                  )}
                  <div
                    className={`rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
                      mine ? 'rounded-tr-md bg-blush/20 text-[#F9E0E0]' : 'rounded-tl-md bg-cream/[0.06] text-cream/95'
                    }`}
                  >
                    {m.text}
                  </div>
                  {mine && i === list.length - 1 && (
                    <span className="mt-1 flex items-center gap-1 text-[9px] text-muted">
                      <CheckCheck size={11} className="text-sage" /> доставлено
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {typing && (
            <div className="flex items-center gap-3">
              <ThreadAvatar thread={thread} size={30} />
              <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-cream/[0.06] px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 animate-typing rounded-full bg-muted" style={{ animationDelay: `${d * 0.14}s` }} />
                ))}
              </div>
            </div>
          )}
          {list.length === 0 && !typing && (
            <p className="py-10 text-center text-[12px] text-muted">Тут ещё никто ничего не сказал. Начните первыми — волна любит смелых.</p>
          )}
        </div>
      </div>

      {/* composer */}
      <div className="relative flex-none border-t hairline p-3">
        {showEmoji && (
          <div className="absolute bottom-[4.6rem] left-3 z-10 flex gap-1 rounded-2xl border hairline bg-ink-850 p-2 shadow-card">
            {QUICK_EMOJI.map((e) => (
              <button key={e} type="button" onClick={() => setDraft((d) => d + e)} className="flex h-9 w-9 items-center justify-center rounded-xl text-lg transition hover:bg-cream/10">
                {e}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={submit} className="flex items-center gap-2">
          <button type="button" onClick={() => setShowEmoji((v) => !v)} className="flex h-11 w-11 flex-none items-center justify-center rounded-xl text-muted transition hover:bg-cream/5 hover:text-cream" aria-label="Смайлики">
            <Smile size={19} />
          </button>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={thread.type === 'group' ? `Написать в #${thread.name}…` : `Написать ${thread.name}…`}
            maxLength={500}
            className="h-11 min-w-0 flex-1 rounded-xl border hairline bg-cream/[0.05] px-4 text-[13px] outline-none placeholder:text-muted focus:border-blush/40"
            aria-label="Сообщение"
          />
          <button type="submit" className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-blush text-ink-900 transition hover:bg-blush-soft" aria-label="Отправить">
            <Send size={17} />
          </button>
        </form>
      </div>
    </>
  );
}

function ThreadAvatar({ thread, size = 48 }: { thread: ChatThread; size?: number }) {
  if (thread.type === 'dm') {
    return <Avatar seed={'persona:' + thread.personaId} size={size} className="flex-none" />;
  }
  const Icon = thread.icon === 'moon' ? MoonStar : thread.icon === 'flask' ? FlaskConical : Hash;
  return (
    <span
      className="flex flex-none items-center justify-center rounded-2xl text-cream/90"
      style={{ width: size, height: size, background: `linear-gradient(140deg, ${thread.hue[0]}66, ${thread.hue[1]}aa)` }}
    >
      <Icon size={Math.round(size * 0.42)} />
    </span>
  );
}
