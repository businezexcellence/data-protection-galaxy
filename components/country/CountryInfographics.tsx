// components/country/CountryInfographics.tsx
// The four infographic cards for a country page (server component, no client JS).
import Image from "next/image";
import type { CountryInfographic } from "@/data/country-visuals";

export default function CountryInfographics({
  name,
  items,
}: {
  name: string;
  items: CountryInfographic[];
}) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="country-visuals" className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
      <h2 id="country-visuals" className="mb-5 border-b border-white/10 pb-4 text-xl font-bold text-white">
        {name} in 4 visuals
      </h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {items.map((item) => (
          <figure key={item.kind} className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
            <a href={item.src} target="_blank" rel="noopener" aria-label={`Open full size: ${item.caption}`}>
              <Image
                src={item.src}
                alt={item.alt}
                width={1200}
                height={675}
                sizes="(max-width: 768px) 100vw, 560px"
                className="block h-auto w-full transition-transform duration-500 hover:scale-[1.02]"
              />
            </a>
            <figcaption className="px-4 py-2.5 text-sm text-gray-300">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-4 text-xs text-gray-500">
        Summary as of December 2026, based on the tracker on this page. Tap a card to open it full size.
      </p>
    </section>
  );
}
