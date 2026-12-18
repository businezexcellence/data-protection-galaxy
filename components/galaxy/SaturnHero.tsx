// components/galaxy/SaturnHero.tsx
// The ringed planet in the /galaxy hero, with motion:
//  - glowing grains of light turn inside the ring plane (the inner band faster
//    than the outer one, like a real ring), so the ring is seen rotating; the half
//    of the ring behind the planet passes behind it, the near half in front of it
//  - a shell of tiny energy sparks swirls round the planet inside a pulsing aura
// All pictures are our own renders (public/images/planets/...).
//
// Speed: no JavaScript and no canvas. Each moving layer is a still picture that
// the browser only rotates or fades (CSS transform / opacity), which the
// graphics card does almost for free. The ring is a flat circle of grains,
// spun in its own plane, then tilted (rotateX) and turned to match the ring of
// the render. Everything stops for visitors who ask for reduced motion, and
// while the hero is off screen (see globals.css).

// Every layer uses the same scale as the planet render: its width is
// 2 x 2.35 planet radii, and the planet radius is 21.5% of the render's width.
const LAYER = "101.05%";

function RingHalf({ front }: { front: boolean }) {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 aspect-square"
      style={{ width: LAYER, translate: "-50% -50%", rotate: "-12.14deg" }}
    >
      {/* the near half of the ring is the lower half (in the ring's own frame) */}
      <div className="absolute inset-0" style={{ clipPath: front ? "inset(50% -5% -5% -5%)" : "inset(-5% -5% 50% -5%)" }}>
        <div className="absolute inset-0" style={{ transform: "rotateX(70.33deg)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/planets/ring-grains-outer.webp" alt="" width={720} height={720} decoding="async" fetchPriority="low" className="lg-spin-slow absolute inset-0 h-full w-full" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/planets/ring-grains-inner.webp" alt="" width={720} height={720} decoding="async" fetchPriority="low" className="lg-spin-fast absolute inset-0 h-full w-full" />
        </div>
      </div>
    </div>
  );
}

export default function SaturnHero({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      {/* pulsing aura */}
      <div
        className="lg-aura absolute rounded-full"
        style={{ left: "20%", top: "20%", width: "60%", height: "60%", background: "radial-gradient(circle, rgba(255,214,150,.3) 0%, rgba(94,234,212,.14) 45%, transparent 70%)" }}
      />
      {/* energy sparks swirling round the planet (behind it) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/planets/aura-sparks.webp" alt="" width={720} height={720} decoding="async" fetchPriority="low" className="lg-spin-sparks pointer-events-none absolute left-1/2 top-1/2" style={{ width: LAYER, translate: "-50% -50%" }} />
      <RingHalf front={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/planets/big/saturn.webp"
        srcSet="/images/planets/big/saturn-520.webp 520w, /images/planets/big/saturn.webp 900w"
        sizes="(min-width: 768px) 62vw, 78vw"
        alt=""
        width={900}
        height={900}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full"
      />
      <RingHalf front />
      {/* a second, larger shell of sparks in front, turning the other way and twinkling */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/planets/aura-sparks.webp" alt="" width={720} height={720} decoding="async" fetchPriority="low" className="lg-spin-sparks-rev pointer-events-none absolute left-1/2 top-1/2" style={{ width: "112%", translate: "-50% -50%" }} />
    </div>
  );
}
