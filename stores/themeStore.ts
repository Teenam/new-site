import { create } from 'zustand';

export type Theme = 'default' | 'liquid' | 'neon';

interface ThemeState {
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  currentTheme: 'default',
  setTheme: (theme) => set({ currentTheme: theme }),
}));
