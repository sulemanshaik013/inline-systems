import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities } from "@/data/capabilities";

export function FoundationStack() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -left-3 top-6 hidden h-full w-full rounded-lg border border-line-strong/70 bg-sand/60 sm:block"
      />
      <div
        aria-hidden="true"
        className="absolute -left-1.5 top-3 hidden h-full w-full rounded-lg border border-line bg-paper/70 sm:block"
      />

      <div className="relative overflow-hidden rounded-lg border border-line bg-paper shadow-[0_30px_70px_-50px_rgba(6,38,37,0.55)]">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">The foundation stack</p>
          <span className="tag tag-teal">AI-ready</span>
        </div>

        <div className="flex flex-col items-center px-2.5 py-4 sm:px-4">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <Link
                key={capability.slug}
                href={`/what-we-do/${capability.slug}/`}
                style={{ width: `${80 + index * 4}%` }}
                className="layer-row group mb-1 flex min-w-0 items-center gap-2.5 rounded border border-line/80 bg-canvas px-2.5 py-2.5 sm:gap-3 sm:px-3"
              >
                <span className="hidden font-heading text-[0.68rem] text-ink-mute sm:block">{String(index + 1).padStart(2, "0")}</span>
                <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-teal-700" strokeWidth={1.6} />
                <span className="min-w-0 flex-1 truncate text-[0.78rem] font-medium text-ink sm:text-[0.84rem]">
                  {capability.short}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-teal-700 opacity-0 transition-opacity group-hover:opacity-100"
                />
              </Link>
            );
          })}

          <div className="mt-2 w-full rounded bg-teal-950 px-3.5 py-3 text-white">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-teal-200">
                The foundation
              </span>
              <span className="text-[0.62rem] uppercase tracking-[0.12em] text-white/45">Since 2020</span>
            </div>
            <p className="mt-1.5 text-[0.74rem] leading-snug text-white/70">
              Assess · Design · Deploy · Operate
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-line border-t border-line bg-sand/40 text-center">
          <div className="px-2 py-3">
            <p className="font-heading text-[1.05rem] leading-none text-teal-900">2020</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.1em] text-ink-mute">founded</p>
          </div>
          <div className="px-2 py-3">
            <p className="font-heading text-[1.05rem] leading-none text-teal-900">6</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.1em] text-ink-mute">solution areas</p>
          </div>
          <div className="px-2 py-3">
            <p className="font-heading text-[1.05rem] leading-none text-teal-900">24x7</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.1em] text-ink-mute">operations</p>
          </div>
        </div>
      </div>
    </div>
  );
}
