import { create } from 'zustand';

export interface Toast {
  id: number;
  text: string;
}

interface ToastState {
  toasts: Toast[];
  push: (text: string) => void;
  remove: (id: number) => void;
}

let seq = 1;

export const useToast = create<ToastState>((set, get) => ({
  toasts: [],
  push: (text) => {
    const id = seq++;
    set({ toasts: [...get().toasts.slice(-2), { id, text }] });
    window.setTimeout(() => get().remove(id), 3600);
  },
  remove: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));

export const toast = (text: string) => useToast.getState().push(text);
