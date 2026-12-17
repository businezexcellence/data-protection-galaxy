// app/country/[id]/layout.tsx

import { Source_Serif_4 } from "next/font/google";

// Same editorial serif the guides use, for country page headings and the lead.
const countrySerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-guide-serif",
});

export default function CountryLayout({ children }: { children: React.ReactNode }) {
  return <div className={countrySerif.variable}>{children}</div>;
}
