import { create } from "zustand";

export type ViewMode = 'grid' | 'list';

interface UIState {
    searchQuery: string;
    viewMode: ViewMode;

    setSearchQuery: (query: string) => void;
    setViewMode: (mode: ViewMode) => void;
    toggleViewMode: () => void;
}

export const useUIStore = create<UIState>((set) => ({
    searchQuery: '',
    viewMode: 'grid',

    setSearchQuery: (query) => set({ searchQuery: query }),
    setViewMode: (mode) => set({ viewMode: mode }),
    toggleViewMode: () => set((state) => ({
        viewMode: state.viewMode === 'grid' ? 'list' : 'grid',
    }))
}))