import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { InsightsExplorer } from "@/components/insights/InsightsExplorer";
import { posts } from "@/data/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Practical analysis on AI, security, cloud, infrastructure, digital workplace, and strategy from the Inline Systems engineering and advisory teams.",
  path: "/insights/",
});

export default function InsightsPage() {
  const latest = posts[0];

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Straight talk from a <em className="italic text-teal-800">trusted partner.</em>
          </>
        }
        description="Clear thinking on AI, security, cloud, infrastructure, and the decisions that determine whether technology delivers. Written by the people doing the work."
        breadcrumbs={[{ label: "Insights" }]}
        actions={
          <>
            <ButtonLink href="#library">Browse the library</ButtonLink>
            <ButtonLink href="/contact/" variant="secondary">
              Ask the team
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                Latest
              </span>
              <span className="tag tag-teal">{latest.topic}</span>
            </div>
            <Link href={`/insights/${latest.slug}/`} className="group block p-5 sm:p-6">
              <time dateTime={latest.dateISO} className="text-[0.72rem] text-ink-mute">
                {latest.date}
              </time>
              <h2 className="h3 mt-2 text-ink transition-colors group-hover:text-teal-800">{latest.title}</h2>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-soft">{latest.dek}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-teal-800">
                Read the article
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        }
      />

      <section className="section" id="library">
        <div className="container-page">
          <SectionHeading
            eyebrow="The library"
            title="Read by topic."
            description="Filter by discipline or search the full library."
            action={<ButtonLink href="/what-we-do/" variant="secondary">The portfolio</ButtonLink>}
          />
          <div className="mt-8">
            <InsightsExplorer />
          </div>
        </div>
      </section>

      <CtaBand
        title="Have a question the articles didn't answer?"
        body="Ask the team directly. The first conversation is about the problem, not a sales pitch."
        secondary={{ label: "See what we do", href: "/what-we-do/" }}
      />
    </>
  );
}
