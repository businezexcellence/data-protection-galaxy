// components/home/HomePhoto.tsx
// A photo for the home page that fills its box, with a small credit line.
// Inside a card that is already a link, pass linked={false} so the credit
// is plain text (a link inside a link is not valid HTML).

import { homePhotoSrc, homeWithUtm, type HomePhoto as Photo } from "@/data/home-visuals";

interface Props {
  photo: Photo;
  /** Classes for the box: size, rounding, borders */
  className?: string;
  /** Width to request from Unsplash */
  width?: number;
  /** Load straight away (only for photos in the first screen) */
  priority?: boolean;
  /** Credit as links (default) or as plain text */
  linked?: boolean;
  /** Hide the credit line */
  hideCredit?: boolean;
  /** How wide the photo shows on screen, for the browser to pick a file size */
  sizes?: string;
}

export default function HomePhoto({
  photo,
  className = "",
  width = 900,
  priority = false,
  linked = true,
  hideCredit = false,
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: Props) {
  // offer a few file sizes so phones and small cards download less
  const widths = [320, 480, 640, 960, 1280].filter((w) => w <= Math.max(width, 480) * 1.5);
  return (
    <figure className={`relative overflow-hidden bg-white/5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={homePhotoSrc(photo, width)}
        srcSet={widths.map((w) => `${homePhotoSrc(photo, w)} ${w}w`).join(", ")}
        sizes={sizes}
        alt={photo.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!hideCredit && (
        <figcaption className="absolute bottom-1.5 right-2 rounded bg-black/55 px-1.5 py-0.5 text-[9px] leading-tight text-white/75 backdrop-blur-sm">
          {linked ? (
            <>
              Photo:{" "}
              <a href={homeWithUtm(photo.photographerUrl)} target="_blank" rel="noopener noreferrer" className="hover:text-white underline-offset-2 hover:underline">
                {photo.photographer}
              </a>{" "}
              /{" "}
              <a href={homeWithUtm("https://unsplash.com/")} target="_blank" rel="noopener noreferrer" className="hover:text-white underline-offset-2 hover:underline">
                Unsplash
              </a>
            </>
          ) : (
            <>Photo: {photo.photographer} / Unsplash</>
          )}
        </figcaption>
      )}
    </figure>
  );
}
