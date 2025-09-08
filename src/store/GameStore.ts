import { create } from "zustand";
import * as THREE from "three";

type ActiveSection = "planet" | "player" | "projects" | "contact"; 
interface Cloud {
    id: number;
    position: THREE.Vector3;
}

interface GameState {
    activeSection : ActiveSection;
    playing : boolean;
    isLoading : boolean;
    clouds : Cloud[],
    togglePlaying: () => void;
    switchSection: (section: ActiveSection) => void;
    loadingComplete: (loading : boolean) => void;
    addCloud : (position : THREE.Vector3) => void;
}

export const useGameStore = create<GameState>((set) => ({
    activeSection: "planet",
    playing: false,
    isLoading: false,
    clouds: [],
    togglePlaying: () => set((state) => ({ playing: !state.playing })),
    switchSection: (section: ActiveSection) => set(() => ({ activeSection: section })),
    loadingComplete : (loading : boolean) => set(() => ({ isLoading: loading })),
    addCloud : (position : THREE.Vector3) => set((state) => ({ clouds: [...state.clouds, {id: state.clouds.length, position : position} ]})),
}));    