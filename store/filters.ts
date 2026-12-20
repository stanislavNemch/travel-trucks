import { create } from "zustand";
import { initialFilters, type Filters } from "@/types";

interface FilterState {
  filters: Filters;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  setFilters: (filters: Filters) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  filters: initialFilters,
  setFilter: (key, value) =>
    set((state) => ({ filters: { ...state.filters, [key]: value } })),
  setFilters: (newFilters) => set({ filters: newFilters }),
  resetFilters: () => set({ filters: initialFilters }),
}));
