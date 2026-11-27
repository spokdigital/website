"use client";

import { useEffect } from "react";
import { InlineWidget } from "react-calendly";

export default function CalendlyEmbed() {
  useEffect(() => {
    function handleMessage(e: MessageEvent) {
      if (
        e.origin === "https://calendly.com" &&
        e.data?.event === "calendly.event_scheduled"
      ) {
        window.fbq?.("track", "Schedule", { content_name: "book_a_call" });
      }
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <InlineWidget
      url="https://calendly.com/info-spokdigital/30min?background_color=612828&text_color=ffffff&primary_color=ffbdbd"
      styles={{ height: "720px" }}
    />
  );
}