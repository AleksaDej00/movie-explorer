import { Link, useParams } from "react-router-dom";
import { ApiError, getMovie } from "../api/tmdb";
import { useFetch } from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import { formatRating, formatRuntime, getYear, imageUrl } from "../utils/format";
import Poster from "../components/Poster";
import { Spinner } from "../components/Loading";
import ErrorBox from "../components/ErrorBox";
import NotFound from "./NotFound";

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const movieId = Number(id);
  const { data: movie, loading, error, reload } = useFetch((signal) => getMovie(movieId, signal), [movieId]);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading) return <Spinner />;
  if (error instanceof ApiError && error.status === 404) return <NotFound />;
  if (error) return <ErrorBox message={error.message} onRetry={reload} />;
  if (!movie) return null;

  const saved = isFavorite(movie.id);
  const backdrop = imageUrl(movie.backdrop_path, "w1280");
  const heroStyle = backdrop
    ? { backgroundImage: `linear-gradient(90deg, rgba(13,16,23,0.96), rgba(13,16,23,0.75)), url(${backdrop})` }
    : undefined;
  const facts = [getYear(movie.release_date), formatRuntime(movie.runtime), `★ ${formatRating(movie.vote_average)}`]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <Link to="/browse" className="muted">← Back to browse</Link>

      <section className="detail-hero" style={heroStyle}>
        <Poster path={movie.poster_path} alt={`${movie.title} poster`} size="w500" />
        <div>
          <h1>{movie.title}</h1>
          {movie.tagline && <p className="muted"><em>{movie.tagline}</em></p>}
          <p>{facts}</p>
          <div className="chips">
            {movie.genres.map((g) => <span key={g.id} className="chip">{g.name}</span>)}
          </div>
          <p>{movie.overview || "No description available."}</p>
          <button className={saved ? "btn ghost" : "btn"} onClick={() => toggleFavorite(movie)}>
            {saved ? "♥ Remove from favorites" : "♡ Add to favorites"}
          </button>
        </div>
      </section>

      <h2>Cast</h2>
      {movie.credits.cast.length === 0 ? (
        <p className="muted">No cast information available.</p>
      ) : (
        <ul className="cast">
          {movie.credits.cast.slice(0, 8).map((person) => (
            <li key={person.id}>
              <Poster path={person.profile_path} alt={person.name} size="w185" />
              <strong>{person.name}</strong>
              <span className="muted small">{person.character}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
