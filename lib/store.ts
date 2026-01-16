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
  themeColor: string;
  isLooping: boolean; // <--- Состояние повтора

  setActiveTrack: (track: Track) => void;
  togglePlay: () => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setThemeColor: (color: string) => void;
  toggleLoop: () => void; // <--- Переключатель
}

export const usePlayerStore = create<PlayerStore>((set) => ({
  activeTrack: null,
  isPlaying: false,
  themeColor: '#121212',
  isLooping: false,

  setActiveTrack: (track) => set({ activeTrack: track, isPlaying: true }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setThemeColor: (color) => set({ themeColor: color }),
  
  // Переключаем true/false
  toggleLoop: () => set((state) => ({ isLooping: !state.isLooping })),
}))