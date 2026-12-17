// components/country/CountryPhoto.tsx
// Wide photo for a country page, shown from Unsplash with the credit Unsplash asks for.
import { photoSrc, withUtm, type CountryPhoto as Photo } from "@/data/country-visuals";

export default function CountryPhoto({ photo }: { photo: Photo }) {
  return (
    <figure className="relative mb-6 overflow-hidden rounded-2xl border border-white/10 bg-white/5 print:hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photoSrc(photo, 1600)}
        srcSet={`${photoSrc(photo, 800)} 800w, ${photoSrc(photo, 1200)} 1200w, ${photoSrc(photo, 1600)} 1600w`}
        sizes="(max-width: 1152px) 100vw, 1152px"
        alt={photo.alt}
        width={1600}
        height={600}
        fetchPriority="high"
        className="block h-56 w-full object-cover sm:h-72 md:h-[340px]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <figcaption className="absolute bottom-2 right-3 rounded-md bg-black/55 px-2.5 py-1 text-[11px] text-gray-200">
        Photo by{" "}
        <a href={withUtm(photo.photographerUrl)} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-white">
          {photo.photographer}
        </a>{" "}
        on{" "}
        <a href={withUtm(photo.photoPage)} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-white">
          Unsplash
        </a>
      </figcaption>
    </figure>
  );
}
