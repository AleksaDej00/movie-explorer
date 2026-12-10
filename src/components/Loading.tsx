export function Spinner() {
  return <div className="spinner" role="status" aria-label="Loading" />;
}

// Grey placeholder cards shown while a list is loading
export function SkeletonGrid({ count }: { count: number }) {
  return (
    <div className="grid" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="card skeleton" />
      ))}
    </div>
  );
}
