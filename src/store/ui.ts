import { create } from 'zustand';

interface UIState {
  queueOpen: boolean;
  nowPlayingOpen: boolean;
  addToTrackId: string | null;
  toggleQueue: () => void;
  setNowPlayingOpen: (v: boolean) => void;
  setAddToTrackId: (id: string | null) => void;
}

export const useUI = create<UIState>((set, get) => ({
  queueOpen: false,
  nowPlayingOpen: false,
  addToTrackId: null,
  toggleQueue: () => set({ queueOpen: !get().queueOpen }),
  setNowPlayingOpen: (v) => set({ nowPlayingOpen: v }),
  setAddToTrackId: (id) => set({ addToTrackId: id }),
}));
