import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function CapabilityCard({
  index,
  title,
  summary,
  href,
  icon: Icon,
}: {
  index: number;
  title: string;
  summary: string;
  href: string;
  icon: LucideIcon;
}) {
  return (
    <Link
      href={href}
      className="card card-hover group flex h-full flex-col p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-10 w-10 place-items-center rounded border border-teal-100 bg-teal-50 text-teal-700">
          <Icon aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} />
        </span>
        <span className="font-heading text-[0.8rem] tabular-nums text-ink-mute">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="h3 mt-5 text-ink">{title}</h3>
      <p className="mt-2 flex-1 text-[0.88rem] leading-relaxed text-ink-soft">{summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-teal-800">
        Explore
        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}

export function IndustryCard({
  title,
  eyebrow,
  summary,
  href,
  index,
  icon: Icon,
}: {
  title: string;
  eyebrow: string;
  summary: string;
  href: string;
  index: number;
  icon: LucideIcon;
}) {
  return (
    <Link href={href} className="group relative flex flex-col justify-between overflow-hidden border border-line bg-paper p-5 transition-colors hover:border-teal-200 sm:p-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-5 font-heading text-[5.5rem] leading-none text-teal-900/[0.055] transition-colors group-hover:text-teal-900/[0.09]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <Icon aria-hidden="true" className="h-5 w-5 text-teal-700" strokeWidth={1.5} />
        <h3 className="h3 mt-5 text-ink">{title}</h3>
        <p className="mt-1.5 text-[0.78rem] uppercase tracking-[0.08em] text-ink-mute">{eyebrow}</p>
        <p className="mt-3 text-[0.88rem] leading-relaxed text-ink-soft">{summary}</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-teal-800">
        Explore sector
        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}

export function StoryCard({
  client,
  industry,
  headline,
  summary,
  metrics,
  href,
}: {
  client: string;
  industry: string;
  headline: string;
  summary: string;
  metrics: { value: string; label: string }[];
  href: string;
}) {
  return (
    <Link href={href} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-line bg-sand/50 px-5 py-3 sm:px-6">
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-teal-800">{industry}</span>
        <span className="text-[0.7rem] text-ink-mute">{client}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="h3 text-ink">{headline}</h3>
        <p className="mt-2.5 flex-1 text-[0.88rem] leading-relaxed text-ink-soft">{summary}</p>
        <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-4">
          {metrics.slice(0, 3).map((metric) => (
            <div key={metric.label}>
              <dt className="sr-only">{metric.label}</dt>
              <dd className="font-heading text-[1.05rem] leading-tight text-teal-900">{metric.value}</dd>
              <dd className="mt-1 text-[0.65rem] leading-tight text-ink-mute">{metric.label}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-teal-800">
          Read the story
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function PostCard({
  title,
  dek,
  date,
  topic,
  readTime,
  href,
  featured = false,
}: {
  title: string;
  dek: string;
  date: string;
  topic: string;
  readTime: string;
  href: string;
  featured?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group flex h-full flex-col border-t-2 pt-5 transition-colors ${
        featured ? "border-teal-700" : "border-line hover:border-teal-600"
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.7rem] uppercase tracking-[0.1em] text-ink-mute">
        <span className="text-teal-800">{topic}</span>
        <span aria-hidden="true" className="h-2.5 w-px bg-line-strong" />
        <time dateTime={date}>{date}</time>
        <span aria-hidden="true" className="h-2.5 w-px bg-line-strong" />
        <span>{readTime}</span>
      </div>
      <h3 className={`mt-3 ${featured ? "h3 text-[1.35rem]" : "text-[1.08rem] font-semibold leading-snug tracking-[-0.01em]"} text-ink transition-colors group-hover:text-teal-800`}>
        {title}
      </h3>
      <p className="mt-2 flex-1 text-[0.87rem] leading-relaxed text-ink-soft">{dek}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-teal-800">
        Read the article
        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
