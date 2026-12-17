// components/ui/PhotoBand.tsx
// A wide photo across the top of a page, behind its heading, that fades into
// the page background (same look as the country page header). Put it inside a
// `relative` container; the content after it needs `relative z-10`.

import { homePhotoSrc, homeWithUtm, type HomePhoto } from "@/data/home-visuals";

interface Props {
  photo: HomePhoto;
  /** Height classes for the band, e.g. "h-[520px] md:h-[600px]" */
  heightClass?: string;
}

export default function PhotoBand({ photo, heightClass = "h-[520px] md:h-[600px]" }: Props) {
  return (
    <>
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 ${heightClass} transition-[height] duration-500`}
        style={{ maskImage: "linear-gradient(to bottom, black 55%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent)" }}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={homePhotoSrc(photo, 1920)}
          srcSet={`${homePhotoSrc(photo, 800)} 800w, ${homePhotoSrc(photo, 1280)} 1280w, ${homePhotoSrc(photo, 1920)} 1920w`}
          sizes="100vw"
          alt=""
          width={1920}
          height={900}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
      </div>
      <p className="absolute right-4 top-24 md:top-28 z-20 rounded-md bg-black/50 px-2.5 py-1 text-[10px] sm:text-[11px] text-gray-200 sm:right-8">
        {photo.caption} · Photo by{" "}
        <a href={homeWithUtm(photo.photographerUrl)} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-white">
          {photo.photographer}
        </a>{" "}
        on{" "}
        <a href={homeWithUtm(photo.photoPage)} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-white">
          Unsplash
        </a>
      </p>
    </>
  );
}
