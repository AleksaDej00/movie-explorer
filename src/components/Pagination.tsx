interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  return (
    <nav className="pagination" aria-label="Pagination">
      <button className="btn ghost" disabled={page <= 1} onClick={() => onChange(page - 1)}>← Previous</button>
      <span className="muted">Page {page} of {totalPages}</span>
      <button className="btn ghost" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Next →</button>
    </nav>
  );
}
