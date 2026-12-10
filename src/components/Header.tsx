import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Header() {
  const { favorites } = useFavorites();
  return (
    <header className="topbar">
      <div className="wrap topbar-in">
        <Link to="/" className="brand">🎬 Movie Explorer</Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/browse">Browse</NavLink>
          <NavLink to="/favorites">Favorites ({favorites.length})</NavLink>
        </nav>
      </div>
    </header>
  );
}
