import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Camper } from "@/types";

interface FavoritesState {
  favorites: Camper[];
  addFavorite: (camper: Camper) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (camper) =>
        set((state) =>
          state.favorites.some((item) => item.id === camper.id)
            ? state
            : { favorites: [...state.favorites, camper] },
        ),
      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((item) => item.id !== id),
        })),
      isFavorite: (id) => get().favorites.some((item) => item.id === id),
    }),
    {
      name: "favorites-storage",
    },
  ),
);
