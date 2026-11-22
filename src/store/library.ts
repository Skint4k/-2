import { create } from 'zustand';
import { loadJSON, saveJSON, idbDeleteAudio } from '../lib/storage';
import type { Track } from '../data/tracks';

export interface Playlist {
  id: string;
  name: string;
  seed: number;
  trackIds: string[];
  createdAt: number;
}

export interface UploadedTrackMeta {
  id: string;
  title: string;
  artist: string;
  duration: number;
  seed: number;
  addedAt: number;
}

interface PersistedSlice {
  playlists: Playlist[];
  liked: string[];
  uploads: UploadedTrackMeta[];
  recents: string[];
  minutes: number;
  playCounts: Record<string, number>;
  genreCounts: Record<string, number>;
}

const defaultSlice = (): PersistedSlice => ({
  playlists: [
    { id: 'pl_night_' + Math.random().toString(36).slice(2, 7), name: 'Ночная волна', seed: 907, trackIds: ['t02', 't06', 't08', 't20', 't25', 't01'], createdAt: Date.now() - 86400000 * 6 },
    { id: 'pl_warm_' + Math.random().toString(36).slice(2, 7), name: 'Тёплый вечер', seed: 415, trackIds: ['t09', 't11', 't19', 't28', 't15'], createdAt: Date.now() - 86400000 * 3 },
  ],
  liked: ['t07', 't02', 't09', 't28'],
  uploads: [],
  recents: ['t07', 't25', 't09', 't01', 't20', 't02'],
  minutes: 214,
  playCounts: { t02: 14, t07: 9, t09: 21, t25: 6, t20: 11, t01: 8 },
  genreCounts: { 'Lo-fi': 12, Dreamwave: 9, 'Dream Pop': 3, 'Midnight FM': 4 },
});

const emptySlice = (): PersistedSlice => ({
  playlists: [],
  liked: [],
  uploads: [],
  recents: [],
  minutes: 0,
  playCounts: {},
  genreCounts: {},
});

interface LibraryState extends PersistedSlice {
  uid: string | null;
  loadFor: (uid: string) => void;
  reset: () => void;
  isLiked: (id: string) => boolean;
  toggleLike: (id: string) => boolean;
  createPlaylist: (name: string) => string;
  renamePlaylist: (id: string, name: string) => void;
  deletePlaylist: (id: string) => void;
  shufflePlaylistCover: (id: string) => void;
  addToPlaylist: (pid: string, trackId: string) => boolean;
  removeFromPlaylist: (pid: string, trackId: string) => void;
  pushRecent: (id: string) => void;
  countPlay: (track: Track) => void;
  addMinutes: (n: number) => void;
  addUpload: (meta: UploadedTrackMeta) => void;
  removeUpload: (id: string) => void;
  topGenre: () => string | null;
}

export const useLibrary = create<LibraryState>((set, get) => {
  const persist = () => {
    const { uid, playlists, liked, uploads, recents, minutes, playCounts, genreCounts } = get();
    if (!uid) return;
    saveJSON(`library:${uid}`, { playlists, liked, uploads, recents, minutes, playCounts, genreCounts });
  };

  return {
    uid: null,
    ...emptySlice(),

    loadFor: (uid) => {
      const stored = loadJSON<PersistedSlice | null>(`library:${uid}`, null);
      const slice = stored ?? defaultSlice();
      set({ uid, ...slice });
      if (!stored) persist();
    },

    reset: () => set({ uid: null, ...emptySlice() }),

    isLiked: (id) => get().liked.includes(id),

    toggleLike: (id) => {
      const liked = get().liked;
      const next = liked.includes(id) ? liked.filter((x) => x !== id) : [id, ...liked];
      set({ liked: next });
      persist();
      return next.includes(id);
    },

    createPlaylist: (name) => {
      const id = 'pl_' + Math.random().toString(36).slice(2, 9);
      const playlist: Playlist = {
        id,
        name: name.trim() || 'Новый плейлист',
        seed: Math.floor(Math.random() * 10000),
        trackIds: [],
        createdAt: Date.now(),
      };
      set({ playlists: [playlist, ...get().playlists] });
      persist();
      return id;
    },

    renamePlaylist: (id, name) => {
      set({ playlists: get().playlists.map((p) => (p.id === id ? { ...p, name: name.trim() || p.name } : p)) });
      persist();
    },

    deletePlaylist: (id) => {
      set({ playlists: get().playlists.filter((p) => p.id !== id) });
      persist();
    },

    shufflePlaylistCover: (id) => {
      set({ playlists: get().playlists.map((p) => (p.id === id ? { ...p, seed: Math.floor(Math.random() * 100000) } : p)) });
      persist();
    },

    addToPlaylist: (pid, trackId) => {
      const pl = get().playlists.find((p) => p.id === pid);
      if (!pl || pl.trackIds.includes(trackId)) return false;
      set({ playlists: get().playlists.map((p) => (p.id === pid ? { ...p, trackIds: [...p.trackIds, trackId] } : p)) });
      persist();
      return true;
    },

    removeFromPlaylist: (pid, trackId) => {
      set({ playlists: get().playlists.map((p) => (p.id === pid ? { ...p, trackIds: p.trackIds.filter((t) => t !== trackId) } : p)) });
      persist();
    },

    pushRecent: (id) => {
      const recents = [id, ...get().recents.filter((x) => x !== id)].slice(0, 12);
      set({ recents });
      persist();
    },

    countPlay: (track) => {
      const playCounts = { ...get().playCounts, [track.id]: (get().playCounts[track.id] ?? 0) + 1 };
      const genreCounts = { ...get().genreCounts, [track.genre]: (get().genreCounts[track.genre] ?? 0) + 1 };
      set({ playCounts, genreCounts });
      persist();
    },

    addMinutes: (n) => {
      set({ minutes: get().minutes + n });
      persist();
    },

    addUpload: (meta) => {
      set({ uploads: [meta, ...get().uploads] });
      persist();
    },

    removeUpload: (id) => {
      idbDeleteAudio(id).catch(() => undefined);
      set({
        uploads: get().uploads.filter((u) => u.id !== id),
        liked: get().liked.filter((x) => x !== id),
        recents: get().recents.filter((x) => x !== id),
        playlists: get().playlists.map((p) => ({ ...p, trackIds: p.trackIds.filter((t) => t !== id) })),
      });
      persist();
    },

    topGenre: () => {
      const entries = Object.entries(get().genreCounts);
      if (!entries.length) return null;
      entries.sort((a, b) => b[1] - a[1]);
      return entries[0][0];
    },
  };
});
