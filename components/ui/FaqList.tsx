import { Plus } from "lucide-react";
import type { Faq } from "@/data/capabilities";

type FaqListProps = {
  items: Faq[];
  tone?: "light" | "dark";
};

export function FaqList({ items, tone = "light" }: FaqListProps) {
  return (
    <div className={`divide-y ${tone === "dark" ? "divide-white/12" : "divide-line"}`}>
      {items.map((item) => (
        <details key={item.question} className="faq-item group py-5">
          <summary className="flex items-start justify-between gap-6 py-1">
            <span className={`faq-question font-heading text-[1.12rem] leading-snug transition-colors ${tone === "dark" ? "text-white" : "text-ink"}`}>
              {item.question}
            </span>
            <span
              className={`faq-icon mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-transform duration-300 ${
                tone === "dark" ? "border-white/25 text-white" : "border-line-strong text-ink-soft"
              }`}
            >
              <Plus aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
          </summary>
          <p className={`mt-3 max-w-3xl pr-10 text-[0.95rem] leading-relaxed ${tone === "dark" ? "text-white/68" : "text-ink-soft"}`}>
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
