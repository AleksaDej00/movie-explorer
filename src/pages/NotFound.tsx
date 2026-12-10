import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="empty">
      <h1>Page not found</h1>
      <p className="muted">That page or movie doesn’t exist.</p>
      <Link to="/" className="btn">Go to the homepage</Link>
    </div>
  );
}
