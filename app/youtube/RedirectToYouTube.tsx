"use client";

import { useEffect } from "react";

// Link-preview bots (WhatsApp, LinkedIn, X, Facebook, Slack) do not run JavaScript, so they read this
// page's Open Graph tags and show the custom preview. Real visitors are sent straight to the channel.
export default function RedirectToYouTube({ url }: { url: string }) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);
  return null;
}
