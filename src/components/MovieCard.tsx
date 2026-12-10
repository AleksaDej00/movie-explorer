import { Link } from "react-router-dom";
import type { Movie } from "../types/movie";
import { useFavorites } from "../context/FavoritesContext";
import { formatRating, getYear } from "../utils/format";
import Poster from "./Poster";

export default function MovieCard({ movie }: { movie: Movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(movie.id);

  return (
    <article className="card">
      <Link to={`/movie/${movie.id}`}>
        <Poster path={movie.poster_path} alt={`${movie.title} poster`} />
      </Link>
      <button
        className={saved ? "fav on" : "fav"}
        onClick={() => toggleFavorite(movie)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
      >
        {saved ? "♥" : "♡"}
      </button>
      <div className="card-body">
        <h3><Link to={`/movie/${movie.id}`}>{movie.title}</Link></h3>
        <p className="muted small">{getYear(movie.release_date)} · ★ {formatRating(movie.vote_average)}</p>
      </div>
    </article>
  );
}
