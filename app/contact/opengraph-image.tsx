// Preview image for social sharing and AI answers.
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Talk to our DPDP & AI governance team";

export default function Image() {
  return renderOgImage({ eyebrow: "Contact", title: "Talk to our DPDP & AI governance team" });
}
