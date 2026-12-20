import { create } from "zustand";

interface CampersState {
  limit: number;
  page: number;
  setLimit: (limit: number) => void;
  setPage: (page: number) => void;
  incrementPage: () => void;
  resetPage: () => void;
}

export const useCampersStore = create<CampersState>((set) => ({
  limit: 4,
  page: 1,
  setLimit: (limit) => set({ limit }),
  setPage: (page) => set({ page }),
  incrementPage: () => set((state) => ({ page: state.page + 1 })),
  resetPage: () => set({ page: 1 }),
}));
