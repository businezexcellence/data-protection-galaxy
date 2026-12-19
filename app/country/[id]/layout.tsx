// app/country/[id]/layout.tsx

import { guideSerif } from "@/app/fonts/serif";

// Same editorial serif the guides use, for country page headings and the lead.
const countrySerif = guideSerif;

export default function CountryLayout({ children }: { children: React.ReactNode }) {
  return <div className={countrySerif.variable}>{children}</div>;
}
