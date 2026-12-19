// app/resources/guides/layout.tsx

import { guideSerif } from "@/app/fonts/serif";

// Editorial serif used only for guide headings and lead paragraphs.


export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  return <div className={guideSerif.variable}>{children}</div>;
}
