import type { Movie, Paginated } from "../types/movie";
import { useFetch } from "../hooks/useFetch";
import MovieGrid from "./MovieGrid";
import { SkeletonGrid } from "./Loading";
import ErrorBox from "./ErrorBox";

interface Props {
  title: string;
  load: (signal: AbortSignal) => Promise<Paginated<Movie>>;
}

// A titled row of movies that fetches its own data (used on the home page)
export default function MovieSection({ title, load }: Props) {
  const { data, loading, error, reload } = useFetch(load, []);
  return (
    <section>
      <h2>{title}</h2>
      {loading && <SkeletonGrid count={5} />}
      {error && <ErrorBox message={error.message} onRetry={reload} />}
      {data && <MovieGrid movies={data.results.slice(0, 10)} />}
    </section>
  );
}
