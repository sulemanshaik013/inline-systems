import type { ReactNode } from "react";

export function QuotePanel({
  quote,
  role,
  industry,
  tone = "light",
}: {
  quote: ReactNode;
  role: string;
  industry: string;
  tone?: "light" | "dark";
}) {
  return (
    <figure className={tone === "dark" ? "text-white" : "text-ink"}>
      <span aria-hidden="true" className={`font-heading text-4xl leading-none ${tone === "dark" ? "text-teal-200/60" : "text-teal-600/30"}`}>
        &ldquo;
      </span>
      <blockquote className={`mt-2 font-heading text-[1.18rem] leading-snug tracking-[-0.01em] sm:text-[1.3rem] ${tone === "dark" ? "text-white/90" : "text-ink"}`}>
        {quote}
      </blockquote>
      <figcaption className={`mt-5 border-t pt-4 text-[0.78rem] ${tone === "dark" ? "border-white/15 text-white/55" : "border-line text-ink-mute"}`}>
        <span className={`block font-medium ${tone === "dark" ? "text-white/85" : "text-ink"}`}>{role}</span>
        {industry}
      </figcaption>
    </figure>
  );
}
