export type ImageSize = "w185" | "w342" | "w500" | "w1280";

export function imageUrl(path: string | null, size: ImageSize): string | null {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}

export const getYear = (date: string): string => (date ? date.slice(0, 4) : "TBA");

export const formatRating = (value: number): string => (value > 0 ? value.toFixed(1) : "N/A");

export function formatRuntime(minutes: number | null): string {
  if (!minutes) return "";
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}
