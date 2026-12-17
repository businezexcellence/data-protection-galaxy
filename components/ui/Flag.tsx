// components/ui/Flag.tsx
// Shows a country flag as a small picture. Windows does not draw flag emojis
// (it shows two letters such as "SG"), so the emoji stored in the data is
// turned into its two-letter code and the matching image in /public/flags
// is shown instead. Works in server and client components.

export function flagCode(emoji: string): string | null {
  const cps = Array.from(emoji).map((ch) => ch.codePointAt(0) ?? 0);
  if (cps.length !== 2 || cps.some((cp) => cp < 0x1f1e6 || cp > 0x1f1ff)) return null;
  return cps.map((cp) => String.fromCharCode(cp - 0x1f1e6 + 97)).join("");
}

export function Flag({ emoji, className = "" }: { emoji: string; className?: string }) {
  const code = flagCode(emoji);
  if (!code) {
    return (
      <span aria-hidden="true" className={className}>
        {emoji}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/flags/${code}.webp`}
      alt=""
      aria-hidden="true"
      width={64}
      height={48}
      loading="lazy"
      decoding="async"
      className={`inline-block h-[1em] w-auto align-[-0.12em] ${className}`}
    />
  );
}
