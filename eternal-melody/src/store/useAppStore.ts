import { create } from 'zustand';

interface AppState {
  // Loading
  isLoading: boolean;
  loadingProgress: number;
  setLoading: (v: boolean) => void;
  setLoadingProgress: (v: number) => void;

  // Journey started (after Begin button click)
  journeyStarted: boolean;
  startJourney: () => void;

  // Audio
  audioEnabled: boolean;
  audioPlaying: boolean;
  audioVolume: number;
  audioDuration: number;
  audioCurrentTime: number;
  setAudioEnabled: (v: boolean) => void;
  setAudioPlaying: (v: boolean) => void;
  setAudioVolume: (v: number) => void;
  setAudioDuration: (v: number) => void;
  setAudioCurrentTime: (v: number) => void;

  // Active scene tracking
  activeScene: number;
  setActiveScene: (v: number) => void;

  // Cursor
  cursorVariant: 'default' | 'hover' | 'click' | 'text' | 'drag';
  setCursorVariant: (v: AppState['cursorVariant']) => void;

  // Surprise / Easter eggs
  easterEggsFound: string[];
  addEasterEgg: (id: string) => void;

  // Theatre mode
  theatreMode: boolean;
  setTheatreMode: (v: boolean) => void;

  // Scroll progress (0–1)
  scrollProgress: number;
  setScrollProgress: (v: number) => void;

  // Finale triggered
  finaleTriggered: boolean;
  setFinaleTriggered: (v: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Loading
  isLoading: true,
  loadingProgress: 0,
  setLoading: (v) => set({ isLoading: v }),
  setLoadingProgress: (v) => set({ loadingProgress: v }),

  // Journey
  journeyStarted: false,
  startJourney: () => set({ journeyStarted: true }),

  // Audio
  audioEnabled: false,
  audioPlaying: false,
  audioVolume: 0.7,
  audioDuration: 0,
  audioCurrentTime: 0,
  setAudioEnabled: (v) => set({ audioEnabled: v }),
  setAudioPlaying: (v) => set({ audioPlaying: v }),
  setAudioVolume: (v) => set({ audioVolume: v }),
  setAudioDuration: (v) => set({ audioDuration: v }),
  setAudioCurrentTime: (v) => set({ audioCurrentTime: v }),

  // Scene
  activeScene: 0,
  setActiveScene: (v) => set({ activeScene: v }),

  // Cursor
  cursorVariant: 'default',
  setCursorVariant: (v) => set({ cursorVariant: v }),

  // Easter eggs
  easterEggsFound: [],
  addEasterEgg: (id) =>
    set((state) => ({
      easterEggsFound: state.easterEggsFound.includes(id)
        ? state.easterEggsFound
        : [...state.easterEggsFound, id],
    })),

  // Theatre
  theatreMode: false,
  setTheatreMode: (v) => set({ theatreMode: v }),

  // Scroll
  scrollProgress: 0,
  setScrollProgress: (v) => set({ scrollProgress: v }),

  // Finale
  finaleTriggered: false,
  setFinaleTriggered: (v) => set({ finaleTriggered: v }),
}));
