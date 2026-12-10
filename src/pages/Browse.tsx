import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { discoverMovies, getGenres, searchMovies } from "../api/tmdb";
import { SORT_OPTIONS } from "../types/movie";
import { useFetch } from "../hooks/useFetch";
import { useDebounce } from "../hooks/useDebounce";
import MovieGrid from "../components/MovieGrid";
import Pagination from "../components/Pagination";
import { SkeletonGrid } from "../components/Loading";
import ErrorBox from "../components/ErrorBox";

export default function Browse() {
  // The search, filters and page live in the URL (?q=batman&genre=28&page=2),
  // so the back button and shared links keep working.
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const genre = params.get("genre") ?? "";
  const sort = params.get("sort") ?? "popularity.desc";
  const page = Math.max(1, Number(params.get("page")) || 1);

  // Changes some URL params. An empty value removes that param.
  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setParams(next, { replace: true });
  }

  // The text box updates on every key press, but the URL (and the API call)
  // only changes after the user stops typing for half a second.
  const [text, setText] = useState(query);
  const debouncedText = useDebounce(text, 500);
  useEffect(() => {
    if (debouncedText.trim() !== query) update({ q: debouncedText.trim(), page: "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedText]);

  const genres = useFetch(getGenres, []);
  const { data, loading, error, reload } = useFetch(
    (signal) => (query ? searchMovies(query, page, signal) : discoverMovies(genre, sort, page, signal)),
    [query, genre, sort, page]
  );

  // Go back to the top when the page changes
  useEffect(() => {window.scrollTo({ top: 0 });}, [page]);

  const totalPages = Math.min(data?.total_pages ?? 1, 500); // TMDB only serves the first 500 pages
  const searching = query !== "";

  return (
    <>
      <h1>Browse movies</h1>

      <div className="filters">
        <input
          type="search"
          name="search"
          placeholder="Search movies by title"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Search movies"
        />
        <select
          name="genre"
          value={genre}
          disabled={searching}
          onChange={(e) => update({ genre: e.target.value, page: "" })}
          aria-label="Filter by genre"
        >
          <option value="">All genres</option>
          {(genres.data ?? []).map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
        <select
          name="sort"
          value={sort}
          disabled={searching}
          onChange={(e) => update({ sort: e.target.value, page: "" })}
          aria-label="Sort movies"
        >
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      {searching && <p className="muted small">Genre and sort are turned off while searching. Clear the search box to use them.</p>}

      {loading && <SkeletonGrid count={12} />}
      {error && <ErrorBox message={error.message} onRetry={reload} />}
      {data && (data.results.length === 0 ? (
        <p className="muted">No movies found. Try a different search or filter.</p>
      ) : (
        <>
          <p className="muted small">{data.total_results.toLocaleString("en-US")} results</p>
          <MovieGrid movies={data.results} />
          <Pagination page={page} totalPages={totalPages} onChange={(p) => update({ page: p === 1 ? "" : String(p) })} />
        </>
      ))}
    </>
  );
}
