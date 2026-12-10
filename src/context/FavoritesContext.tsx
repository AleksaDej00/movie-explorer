import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from "react";
import type { Movie } from "../types/movie";

type Action = { type: "add"; movie: Movie } | { type: "remove"; id: number };

function reducer(state: Movie[], action: Action): Movie[] {
  switch (action.type) {
    case "add":
      return state.some((m) => m.id === action.movie.id) ? state : [action.movie, ...state];
    case "remove":
      return state.filter((m) => m.id !== action.id);
  }
}

// ---- localStorage helpers ----
const KEY = "movie-explorer:favorites";

function isMovie(x: unknown): x is Movie {
  const m = x as Movie;
  return !!m && typeof m.id === "number" && typeof m.title === "string";
}

function loadFavorites(): Movie[] {
  try {
    const raw = localStorage.getItem(KEY);
    const data: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data.filter(isMovie) : [];
  } catch {
    return [];
  }
}

// Save only the fields we need (the detail page's object is much bigger)
function toSummary(m: Movie): Movie {
  return {
    id: m.id,
    title: m.title,
    overview: m.overview,
    poster_path: m.poster_path,
    release_date: m.release_date,
    vote_average: m.vote_average,
  };
}

// ---- Context ----
interface FavoritesContextValue {
  favorites: Movie[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (movie: Movie) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, dispatch] = useReducer(reducer, undefined, loadFavorites);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(favorites));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [favorites]);

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      isFavorite: (id) => favorites.some((m) => m.id === id),
      toggleFavorite: (movie) =>
        favorites.some((m) => m.id === movie.id)
          ? dispatch({ type: "remove", id: movie.id })
          : dispatch({ type: "add", movie: toSummary(movie) }),
    }),
    [favorites]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used inside FavoritesProvider");
  return ctx;
}
