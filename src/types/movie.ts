export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null; // can be null: not every movie has a poster
  release_date: string;
  vote_average: number;       // 0 to 10
}

export interface Genre {
  id: number;
  name: string;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface MovieDetails extends Movie {
  backdrop_path: string | null;
  tagline: string;
  runtime: number | null;
  genres: Genre[];
  credits: { cast: CastMember[] };
}

export interface Paginated<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most popular" },
  { value: "vote_average.desc", label: "Highest rated" },
  { value: "primary_release_date.desc", label: "Newest" },
] as const;
