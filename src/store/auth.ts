import { create } from 'zustand';
import { hashString } from '../lib/rng';
import { loadJSON, saveJSON, removeKey } from '../lib/storage';

export interface UserAccount {
  id: string;
  username: string;
  displayName: string;
  passHash: string;
  createdAt: number;
}

export interface ProfileEffects {
  glow: boolean;
  grain: boolean;
  crt: boolean;
  sparks: boolean;
  ring: boolean;
}

export interface ProfileSocials {
  discord: string;
  twitch: string;
  telegram: string;
  github: string;
  x: string;
  site: string;
}

export interface ProfileData {
  bio: string;
  status: string;
  banner: string; // 'brand' | preset id | dataURL
  avatar: string | null; // preset seed | dataURL | null = generative from user id
  effects: ProfileEffects;
  socials: ProfileSocials;
  customCss: string;
}

export const BANNER_PRESETS: { id: string; css: string; label: string }[] = [
  { id: 'brand', css: '', label: 'Плакат WarmWave' },
  { id: 'sage', css: 'linear-gradient(120deg,#9BBCB7,#3E2C1F 120%)', label: 'Шалфей' },
  { id: 'blush', css: 'linear-gradient(120deg,#E8B6B9,#4E2020 125%)', label: 'Пион' },
  { id: 'dusk', css: 'linear-gradient(140deg,#23160E 10%,#D48F94 90%)', label: 'Сумерки' },
  { id: 'tide', css: 'radial-gradient(circle at 20% 20%,#9BBCB7 0%,#23160E 70%)', label: 'Прилив' },
  { id: 'vinyl', css: 'repeating-radial-gradient(circle at 78% 120%,#3E2C1F 0 6px,#23160E 6px 12px)', label: 'Винил' },
];

export const AVATAR_PRESETS = ['aurora', 'ember', 'moss', 'rose', 'tide', 'comet', 'juniper', 'coral'];

const defaultProfile = (): ProfileData => ({
  bio: '',
  status: 'слушаю тёплую волну',
  banner: 'brand',
  avatar: null,
  effects: { glow: true, grain: false, crt: false, sparks: false, ring: true },
  socials: { discord: '', twitch: '', telegram: '', github: '', x: '', site: '' },
  customCss: '',
});

const hashPassword = (s: string): string =>
  ('0000000' + (hashString(s + '::warmwave') >>> 0).toString(16)).slice(-8) +
  ('0000000' + (hashString('ww::' + s) >>> 0).toString(16)).slice(-8);

const loadProfile = (uid: string): ProfileData => {
  const p = loadJSON<Partial<ProfileData> | null>(`profile:${uid}`, null);
  if (!p) return defaultProfile();
  return {
    ...defaultProfile(),
    ...p,
    effects: { ...defaultProfile().effects, ...(p.effects ?? {}) },
    socials: { ...defaultProfile().socials, ...(p.socials ?? {}) },
  };
};

const saveProfile = (uid: string, p: ProfileData) => saveJSON(`profile:${uid}`, p);

interface AuthState {
  users: UserAccount[];
  currentUserId: string | null;
  profile: ProfileData | null;
  hydrated: boolean;
  login: (username: string, password: string) => string | null;
  register: (username: string, displayName: string, password: string) => string | null;
  demoLogin: () => void;
  logout: () => void;
  updateProfile: (patch: Partial<ProfileData>) => void;
  updateSocials: (patch: Partial<ProfileSocials>) => void;
  updateEffects: (patch: Partial<ProfileEffects>) => void;
  resetProfile: () => void;
  displayNameOf: (uid: string) => string;
}

export const useAuth = create<AuthState>((set, get) => {
  const completeSignIn = (user: UserAccount) => {
    saveJSON('session', user.id);
    set({ currentUserId: user.id, profile: loadProfile(user.id) });
  };

  return {
    users: [],
    currentUserId: null,
    profile: null,
    hydrated: false,

    login: (username, password) => {
      const u = get().users.find((x) => x.username.toLowerCase() === username.trim().toLowerCase());
      if (!u) return 'Такого аккаунта нет. Может, зарегистрируемся?';
      if (u.passHash !== hashPassword(password)) return 'Пароль не подходит. Попробуйте ещё раз.';
      completeSignIn(u);
      return null;
    },

    register: (username, displayName, password) => {
      const name = username.trim().toLowerCase();
      if (!/^[a-zа-яё0-9_-]{3,20}$/i.test(name)) return 'Ник: 3–20 символов, буквы, цифры, _ и -';
      if (password.length < 6) return 'Пароль должен быть не короче 6 символов.';
      if (get().users.some((u) => u.username.toLowerCase() === name)) return 'Этот ник уже занят. Попробуйте другой.';
      const user: UserAccount = {
        id: 'u_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36),
        username: name,
        displayName: displayName.trim() || name,
        passHash: hashPassword(password),
        createdAt: Date.now(),
      };
      const users = [...get().users, user];
      saveJSON('users', users);
      set({ users });
      completeSignIn(user);
      return null;
    },

    demoLogin: () => {
      const existing = get().users.find((u) => u.username === 'guest_wave');
      if (existing) {
        completeSignIn(existing);
        return;
      }
      const user: UserAccount = {
        id: 'u_demo' + Date.now().toString(36),
        username: 'guest_wave',
        displayName: 'Гость Волны',
        passHash: hashPassword('warmwave'),
        createdAt: Date.now(),
      };
      const users = [...get().users, user];
      saveJSON('users', users);
      set({ users });
      completeSignIn(user);
    },

    logout: () => {
      removeKey('session');
      set({ currentUserId: null, profile: null });
    },

    updateProfile: (patch) => {
      const { currentUserId, profile } = get();
      if (!currentUserId || !profile) return;
      const next = { ...profile, ...patch };
      saveProfile(currentUserId, next);
      set({ profile: next });
    },

    updateSocials: (patch) => {
      const { currentUserId, profile } = get();
      if (!currentUserId || !profile) return;
      const next = { ...profile, socials: { ...profile.socials, ...patch } };
      saveProfile(currentUserId, next);
      set({ profile: next });
    },

    updateEffects: (patch) => {
      const { currentUserId, profile } = get();
      if (!currentUserId || !profile) return;
      const next = { ...profile, effects: { ...profile.effects, ...patch } };
      saveProfile(currentUserId, next);
      set({ profile: next });
    },

    resetProfile: () => {
      const { currentUserId } = get();
      if (!currentUserId) return;
      const fresh = defaultProfile();
      saveProfile(currentUserId, fresh);
      set({ profile: fresh });
    },

    displayNameOf: (uid) => get().users.find((u) => u.id === uid)?.displayName ?? 'Слушатель',
  };
});

// Hydrate on module load (called once from main.tsx before render)
export function hydrateAuth() {
  const users = loadJSON<UserAccount[]>('users', []);
  const session = loadJSON<string | null>('session', null);
  const valid = session && users.some((u) => u.id === session) ? session : null;
  useAuth.setState({
    users,
    currentUserId: valid,
    profile: valid ? loadProfile(valid) : null,
    hydrated: true,
  });
}
