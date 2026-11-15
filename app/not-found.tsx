import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { capabilities } from "@/data/capabilities";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
      <div className="container-narrow relative py-20 text-center lg:py-28">
        <p className="eyebrow eyebrow-plain justify-center">404</p>
        <h1 className="display mt-5 text-ink">
          That page isn&apos;t <em className="italic text-teal-800">here.</em>
        </h1>
        <p className="lead mx-auto mt-5 max-w-lg">
          The link may be outdated, or the page may have moved. The portfolio is a good place to pick up the thread.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to the homepage</ButtonLink>
          <ButtonLink href="/what-we-do/" variant="secondary">
            Explore what we do
          </ButtonLink>
        </div>

        <div className="mt-14 border-t border-line pt-8 text-left">
          <div className="flex items-center gap-2">
            <Compass aria-hidden="true" className="h-4 w-4 text-teal-700" />
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
              Popular destinations
            </p>
          </div>
          <div className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {capabilities.map((capability) => (
              <Link
                key={capability.slug}
                href={`/what-we-do/${capability.slug}/`}
                className="group flex items-center justify-between gap-3 border-b border-line py-2.5 text-[0.9rem] text-ink-soft transition-colors hover:text-teal-800"
              >
                {capability.title}
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
            <Link
              href="/industries/"
              className="group flex items-center justify-between gap-3 border-b border-line py-2.5 text-[0.9rem] text-ink-soft transition-colors hover:text-teal-800"
            >
              Industries
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/insights/"
              className="group flex items-center justify-between gap-3 border-b border-line py-2.5 text-[0.9rem] text-ink-soft transition-colors hover:text-teal-800"
            >
              Insights
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
