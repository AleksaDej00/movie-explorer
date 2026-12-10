import { useEffect, useState } from "react";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

/**
 * Runs an async function and tracks its loading / error / data state.
 * It runs again whenever a value in `deps` changes (like a useEffect dependency array).
 */
export function useFetch<T>(fetcher: (signal: AbortSignal) => Promise<T>, deps: unknown[]) {
  const [state, setState] = useState<FetchState<T>>({ data: null, loading: true, error: null });
  const [attempt, setAttempt] = useState(0); // bumping this re-runs the effect ("Try again")

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    fetcher(controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err: unknown) => {
        // A cancelled request is expected (see the cleanup below), not a real error
        if (err instanceof DOMException && err.name === "AbortError") return;
        setState({
          data: null,
          loading: false,
          error: err instanceof Error ? err : new Error("Something went wrong."),
        });
      });

    // Cleanup: if the inputs change or the page closes, cancel the old request
    // so a slow, outdated response can never overwrite a newer one.
    return () => controller.abort();
    // `fetcher` is a new function on every render, so we depend on `deps` instead
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  return { ...state, reload: () => setAttempt((n) => n + 1) };
}
