import type { Genre, Movie, MovieDetails, Paginated } from "../types/movie";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string | undefined;
console.log("TMDB KEY:", API_KEY);
// An Error that also remembers the HTTP status (404, 401...), so pages can react to it
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type Params = Record<string, string | number | undefined>;

// One function that every API call goes through
async function request<T>(path: string, params: Params = {}, signal?: AbortSignal): Promise<T> {
  if (!API_KEY) {
    throw new ApiError("Missing API key. Add VITE_TMDB_API_KEY to your .env file and restart the dev server.", 0);
  }

  const url = new URL(BASE_URL + path);
  url.searchParams.set("api_key", API_KEY);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, { signal });
  if (!response.ok) {
    if (response.status === 401) throw new ApiError("The API key is invalid.", 401);
    if (response.status === 404) throw new ApiError("Not found.", 404);
    throw new ApiError(`Request failed (status ${response.status}).`, response.status);
  }
  return response.json() as Promise<T>;
}

export const getTrending = (signal?: AbortSignal) =>
  request<Paginated<Movie>>("/trending/movie/week", {}, signal);

export const getTopRated = (signal?: AbortSignal) =>
  request<Paginated<Movie>>("/movie/top_rated", {}, signal);

export const getGenres = (signal?: AbortSignal) =>
  request<{ genres: Genre[] }>("/genre/movie/list", {}, signal).then((data) => data.genres);

export const searchMovies = (query: string, page: number, signal?: AbortSignal) =>
  request<Paginated<Movie>>("/search/movie", { query, page, include_adult: "false" }, signal);

export const discoverMovies = (genre: string, sort: string, page: number, signal?: AbortSignal) => {
  const today = new Date().toISOString().slice(0, 10);
  return request<Paginated<Movie>>(
    "/discover/movie",
    {
      with_genres: genre,
      sort_by: sort,
      page,
      include_adult: "false",
      // Without these, "highest rated" is full of movies with 2 votes, and "newest" shows unreleased films
      "vote_count.gte": sort === "vote_average.desc" ? 300 : sort === "primary_release_date.desc" ? 20 : undefined,
      "primary_release_date.lte": sort === "primary_release_date.desc" ? today : undefined,
    },
    signal
  );
};

export const getMovie = (id: number, signal?: AbortSignal) =>
  request<MovieDetails>(`/movie/${id}`, { append_to_response: "credits" }, signal);
