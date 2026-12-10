import { imageUrl } from "../utils/format";

interface Props {
  path: string | null;
  alt: string;
  size?: "w185" | "w342" | "w500";
}

// Shows the image, or a grey "No image" box when the movie has none
export default function Poster({ path, alt, size = "w342" }: Props) {
  const src = imageUrl(path, size);
  return src ? (
    <img className="poster" src={src} alt={alt} loading="lazy" />
  ) : (
    <div className="poster no-poster">No image</div>
  );
}
