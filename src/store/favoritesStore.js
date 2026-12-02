import { create } from "zustand";
import { persist } from "zustand/middleware";

// Each favorite: { id, name, country, latitude, longitude }
export const useFavoritesStore = create(
  persist(
    (set) => ({
      favorites: [],
      addFavorite: (city) =>
        set((state) =>
          state.favorites.some((f) => f.id === city.id)
            ? state
            : { favorites: [...state.favorites, city] }
        ),
      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.id !== id),
        })),
    }),
    { name: "weather-favorites" }
  )
);
