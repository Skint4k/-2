import { create } from 'zustand';
import { loadJSON, saveJSON } from '../lib/storage';
import { THREADS, PERSONAS } from '../data/personas';
import { useAuth } from './auth';

export interface ChatMessage {
  id: string;
  threadId: string;
  author: string; // 'you' | persona id
  text: string;
  at: number;
}

interface PersistedChats {
  messages: Record<string, ChatMessage[]>;
  unread: Record<string, number>;
}

interface ChatState extends PersistedChats {
  typing: Record<string, boolean>;
  hydrated: boolean;
  hydrate: () => void;
  send: (threadId: string, text: string) => void;
  markRead: (threadId: string) => void;
  setTyping: (threadId: string, value: boolean) => void;
}

const personaById = (id: string) => PERSONAS.find((p) => p.id === id);

const seedMessages = (): Record<string, ChatMessage[]> => {
  const out: Record<string, ChatMessage[]> = {};
  for (const t of THREADS) {
    out[t.id] = t.seedMessages.map((m, i) => ({
      id: `seed_${t.id}_${i}`,
      threadId: t.id,
      author: m.author,
      text: m.text,
      at: m.at,
    }));
  }
  return out;
};

let activeThread: string | null = null;
export const setActiveThread = (id: string | null) => {
  activeThread = id;
};
export const getActiveThread = () => activeThread;

export const useChat = create<ChatState>((set, get) => {
  const persist = () => {
    saveJSON('chats', { messages: get().messages, unread: get().unread });
  };

  const appendMessage = (threadId: string, author: string, text: string) => {
    const msg: ChatMessage = { id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, threadId, author, text, at: Date.now() };
    const current = get().messages[threadId] ?? [];
    const next = [...current, msg].slice(-200);
    const unread = { ...get().unread };
    if (author !== 'you' && activeThread !== threadId) {
      unread[threadId] = (unread[threadId] ?? 0) + 1;
    }
    set({ messages: { ...get().messages, [threadId]: next }, unread });
    persist();
  };

  const personaReplyFor = (threadId: string, personaId: string, trigger: string) => {
    const persona = personaById(personaId);
    if (!persona) return;
    set({ typing: { ...get().typing, [threadId]: true } });
    const delay = 1000 + Math.random() * 1500;
    window.setTimeout(() => {
      const lower = trigger.toLowerCase();
      let reply: string | undefined;
      if (persona.keywords) {
        for (const [key, value] of Object.entries(persona.keywords)) {
          if (lower.includes(key)) {
            reply = value;
            break;
          }
        }
      }
      if (!reply) reply = persona.replies[Math.floor(Math.random() * persona.replies.length)];
      set({ typing: { ...get().typing, [threadId]: false } });
      appendMessage(threadId, personaId, reply);
    }, delay);
  };

  return {
    messages: {},
    unread: {},
    typing: {},
    hydrated: false,

    hydrate: () => {
      if (get().hydrated) return;
      const stored = loadJSON<PersistedChats | null>('chats', null);
      if (stored && stored.messages) {
        set({ messages: stored.messages, unread: stored.unread ?? {}, hydrated: true });
      } else {
        set({ messages: seedMessages(), unread: { 'dm-kira': 1 }, hydrated: true });
        persist();
      }
    },

    send: (threadId, text) => {
      const clean = text.trim();
      if (!clean) return;
      appendMessage(threadId, 'you', clean);
      const thread = THREADS.find((t) => t.id === threadId);
      if (!thread) return;
      if (thread.type === 'dm' && thread.personaId) {
        personaReplyFor(threadId, thread.personaId, clean);
      } else if (thread.type === 'group') {
        const candidates = (thread.members ?? []).filter((m) => m !== 'you');
        window.setTimeout(() => {
          if (Math.random() < 0.72 && candidates.length) {
            const picked = candidates[Math.floor(Math.random() * candidates.length)];
            personaReplyFor(threadId, picked, clean);
          }
        }, 600);
      }
    },

    markRead: (threadId) => {
      if (!get().unread[threadId]) return;
      set({ unread: { ...get().unread, [threadId]: 0 } });
      persist();
    },

    setTyping: (threadId, value) => set({ typing: { ...get().typing, [threadId]: value } }),
  };
});

export function chatDisplayName(author: string): string {
  if (author === 'you') {
    const s = useAuth.getState();
    const u = s.users.find((x) => x.id === s.currentUserId);
    return u?.displayName ?? 'Вы';
  }
  return personaById(author)?.name ?? 'Слушатель';
}

export function chatHue(author: string): [string, string] {
  if (author === 'you') return ['#E8B6B9', '#D48F94'];
  return personaById(author)?.hue ?? ['#9BBCB7', '#5F8A84'];
}
