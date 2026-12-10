import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import MovieGrid from "../components/MovieGrid";

export default function Favorites() {
  const { favorites } = useFavorites();
  return (
    <>
      <h1>Your favorites</h1>
      {favorites.length === 0 ? (
        <div className="empty">
          <p>You haven’t saved any movies yet. Click the heart on a movie to add it here.</p>
          <Link to="/browse" className="btn">Browse movies</Link>
        </div>
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </>
  );
}
