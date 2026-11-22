import { create } from 'zustand';
import { engine } from '../audio/engine';
import { loadJSON, saveJSON } from '../lib/storage';
import { resolveTrack } from '../lib/trackResolver';
import { useLibrary } from './library';
import { toast } from './toast';
import { TRACKS } from '../data/tracks';

export type RepeatMode = 'off' | 'all' | 'one';

interface PlayerState {
  queue: string[];
  index: number;
  playing: boolean;
  loading: boolean;
  currentId: string | null;
  currentTime: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: RepeatMode;
  listenAccum: number;
  lastTick: number;
  playQueue: (ids: string[], startIndex?: number) => Promise<void>;
  playTrack: (id: string) => Promise<void>;
  toggle: () => Promise<void>;
  next: () => Promise<void>;
  prev: () => Promise<void>;
  seekTo: (t: number) => Promise<void>;
  setVolume: (v: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  removeFromQueue: (index: number) => void;
  clearQueue: () => void;
  jumpTo: (index: number) => Promise<void>;
  tick: () => void;
  handleEnded: () => void;
  stopAndClear: () => void;
}

const initialVolume = loadJSON<number>('volume', 0.9);
engine.setVolume(initialVolume);

export const usePlayer = create<PlayerState>((set, get) => {
  const playAt = async (index: number, queue?: string[]) => {
    const q = queue ?? get().queue;
    const id = q[index];
    if (!id) return;
    const track = resolveTrack(id);
    if (!track) {
      toast('Трек не найден — возможно, файл удалён');
      return;
    }
    set({ loading: true });
    try {
      await engine.play(track, 0);
      useLibrary.getState().pushRecent(id);
      useLibrary.getState().countPlay(track);
      set({
        queue: q,
        index,
        currentId: id,
        playing: true,
        loading: false,
        currentTime: 0,
        duration: engine.durationOf(track),
      });
    } catch (err) {
      console.error(err);
      toast('Не удалось воспроизвести трек');
      set({ loading: false, playing: false });
    }
  };

  return {
    queue: [],
    index: 0,
    playing: false,
    loading: false,
    currentId: null,
    currentTime: 0,
    duration: 0,
    volume: initialVolume,
    shuffle: false,
    repeat: 'off',
    listenAccum: 0,
    lastTick: 0,

    playQueue: async (ids, startIndex = 0) => {
      if (!ids.length) return;
      await playAt(startIndex, ids.slice());
    },

    playTrack: async (id) => {
      const { queue, index } = get();
      const existing = queue.indexOf(id);
      if (existing >= 0) {
        await playAt(existing);
      } else {
        await playAt(0, [id]);
      }
    },

    toggle: async () => {
      const { playing, currentId, currentTime, queue } = get();
      if (!currentId) {
        if (queue.length) await playAt(get().index);
        else await playAt(0, [TRACKS[0].id]);
        return;
      }
      const track = resolveTrack(currentId);
      if (!track) return;
      if (playing) {
        const pos = engine.pause();
        set({ playing: false, currentTime: pos });
      } else {
        set({ loading: true });
        try {
          await engine.play(track, currentTime);
          set({ playing: true, loading: false });
        } catch {
          toast('Не удалось возобновить воспроизведение');
          set({ loading: false });
        }
      }
    },

    next: async () => {
      const { queue, index, repeat, shuffle } = get();
      if (!queue.length) return;
      let nextIndex: number;
      if (shuffle && queue.length > 1) {
        do {
          nextIndex = Math.floor(Math.random() * queue.length);
        } while (nextIndex === index);
      } else {
        nextIndex = index + 1;
      }
      if (nextIndex >= queue.length) {
        if (repeat === 'all') nextIndex = 0;
        else {
          engine.stop();
          set({ playing: false, currentTime: 0, index: 0, currentId: null, queue: [] });
          return;
        }
      }
      await playAt(nextIndex);
    },

    prev: async () => {
      const { currentTime, index, queue } = get();
      if (currentTime > 3 || index === 0) {
        await get().seekTo(0);
        return;
      }
      await playAt(index - 1, queue);
    },

    seekTo: async (t) => {
      const clamped = Math.max(0, t);
      await engine.seekTo(clamped);
      set({ currentTime: clamped });
    },

    setVolume: (v) => {
      const vol = Math.max(0, Math.min(1, v));
      engine.setVolume(vol);
      saveJSON('volume', vol);
      set({ volume: vol });
    },

    toggleShuffle: () => set({ shuffle: !get().shuffle }),
    cycleRepeat: () => set({ repeat: get().repeat === 'off' ? 'all' : get().repeat === 'all' ? 'one' : 'off' }),

    removeFromQueue: (i) => {
      const { queue, index } = get();
      if (i === index) return; // don't remove the live track
      const next = queue.filter((_, idx) => idx !== i);
      set({ queue: next, index: i < index ? index - 1 : index });
    },

    clearQueue: () => {
      const { currentId, index } = get();
      if (!currentId) {
        set({ queue: [], index: 0 });
        return;
      }
      set({ queue: [currentId], index: 0 });
    },

    jumpTo: async (i) => {
      await playAt(i);
    },

    tick: () => {
      const { playing, currentId, duration, listenAccum, lastTick } = get();
      if (!playing || !currentId) {
        set({ lastTick: Date.now() });
        return;
      }
      const pos = engine.position();
      const now = Date.now();
      const dt = lastTick ? Math.min(2, (now - lastTick) / 1000) : 0.2;
      let accum = listenAccum + dt;
      let minutesToAdd = 0;
      while (accum >= 60) {
        accum -= 60;
        minutesToAdd += 1;
      }
      if (minutesToAdd > 0) useLibrary.getState().addMinutes(minutesToAdd);
      const cap = duration > 0 ? Math.min(pos, duration) : pos;
      set({ currentTime: cap, listenAccum: accum, lastTick: now });
    },

    handleEnded: () => {
      const { repeat, queue, index, shuffle } = get();
      if (repeat === 'one') {
        const id = queue[index];
        if (id) playAt(index);
        return;
      }
      void get().next();
    },

    stopAndClear: () => {
      engine.stop();
      set({ queue: [], index: 0, playing: false, loading: false, currentId: null, currentTime: 0, duration: 0 });
    },
  };
});

// Wire the engine's "track finished" callback once, at module scope.
engine.onEnded = () => {
  usePlayer.getState().handleEnded();
};
