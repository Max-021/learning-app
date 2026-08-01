import { create } from "zustand";

export type ViewMode = 'grid' | 'list';

interface UIState {
    searchQuery: string;
    selectedCategory: string;
    viewMode: ViewMode;

    setSearchQuery: (query: string) => void;
    setSelectedCategory: (category: string) => void;
    setViewMode: (mode: ViewMode) => void;
    toggleViewMode: () => void;
}

export const useUIStore = create<UIState>((set) => ({
    searchQuery: '',
    selectedCategory: 'all',
    viewMode: 'grid',

    setSearchQuery: (query) => set({ searchQuery: query }),
    setSelectedCategory: (category) => set({ selectedCategory: category }),
    setViewMode: (mode) => set({ viewMode: mode }),
    toggleViewMode: () => set((state) => ({
        viewMode: state.viewMode === 'grid' ? 'list' : 'grid',
    }))
}))