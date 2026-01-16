import { create } from 'zustand'

export type Track = {
  id: any;
  title: string;
  artist: string;
  audio_url: string;
  image_url: string | null;
}

interface PlayerStore {
  activeTrack: Track | null;
  isPlaying: boolean;
  themeColor: string; // <--- НОВОЕ: Глобальный цвет темы
  
  setActiveTrack: (track: Track) => void;
  togglePlay: () => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setThemeColor: (color: string) => void; // <--- НОВОЕ: Функция смены цвета
}

export const usePlayerStore = create<PlayerStore>((set) => ({
  activeTrack: null,
  isPlaying: false,
  themeColor: '#38300b', // Цвет по умолчанию (тот самый оливковый)
  
  setActiveTrack: (track) => set({ activeTrack: track, isPlaying: true }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  
  // Функция смены цвета
  setThemeColor: (color) => set({ themeColor: color }),
}))