import { create } from "zustand";

type ActiveSection = "planet" | "player" | "projects" | "contact"; 

interface GameState {
    activeSection : ActiveSection;
    playing : boolean;
    togglePlaying: () => void;
    switchSection: (section: ActiveSection) => void;
}

export const useGameStore = create<GameState>((set) => ({
    activeSection: "planet",
    playing: false,
    togglePlaying: () => set((state) => ({ playing: !state.playing })),
    switchSection: (section: ActiveSection) => set(() => ({ activeSection: section })),
}));