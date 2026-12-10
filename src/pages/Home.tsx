import { Link } from "react-router-dom";
import { getTopRated, getTrending } from "../api/tmdb";
import MovieSection from "../components/MovieSection";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Find your next favourite movie</h1>
        <p>Browse what’s trending, search the whole catalogue and save movies to your list.</p>
        <Link to="/browse" className="btn">Browse all movies</Link>
      </section>
      <MovieSection title="Trending this week" load={getTrending} />
      <MovieSection title="Top rated" load={getTopRated} />
    </>
  );
}
