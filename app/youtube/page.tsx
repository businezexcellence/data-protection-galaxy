import type { Metadata } from "next";
import RedirectToYouTube from "./RedirectToYouTube";

const CHANNEL_URL = "https://www.youtube.com/@BusinezExcellence";
const TITLE = "India’s DPDP Act, Explained Simply — Businez Excellence on YouTube";
const DESCRIPTION =
  "Watch Shilpi Kulshrestha explain India’s Digital Personal Data Protection Act, 2023 in short, practical clips: consent, data principal rights, breaches, DPOs and penalties.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/youtube" },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    url: "/youtube",
    siteName: "Businez Excellence",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/youtube-share.jpg",
        width: 1200,
        height: 630,
        alt: "India’s DPDP Act, Explained Simply — with Shilpi Kulshrestha on the Businez Excellence YouTube channel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/youtube-share.jpg"],
  },
};

export default function YouTubePage() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-6 py-24">
      <RedirectToYouTube url={CHANNEL_URL} />
      <div className="max-w-xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          India’s DPDP Act, Explained Simply
        </h1>
        <p className="text-gray-300 mb-8">
          Opening the Businez Excellence YouTube channel — short, practical clips on the DPDP Act with
          Shilpi Kulshrestha.
        </p>
        <a
          href={CHANNEL_URL}
          className="inline-block rounded-full bg-teal-400 px-6 py-3 font-semibold text-slate-900 hover:bg-teal-300 transition"
        >
          Open the YouTube channel
        </a>
      </div>
    </main>
  );
}
