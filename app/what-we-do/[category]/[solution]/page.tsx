import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CircleCheck, Quote } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { capabilities, getSolution } from "@/data/capabilities";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

type Params = { category: string; solution: string };

export function generateStaticParams(): Params[] {
  return capabilities.flatMap((capability) =>
    capability.solutions.map((solution) => ({
      category: capability.slug,
      solution: solution.slug,
    })),
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, solution } = await params;
  const data = getSolution(category, solution);
  if (!data) return {};

  return pageMetadata({
    title: data.solution.title,
    description: data.solution.summary,
    path: `/what-we-do/${category}/${solution}/`,
  });
}

export default async function SolutionPage({ params }: { params: Promise<Params> }) {
  const { category, solution: solutionSlug } = await params;
  const data = getSolution(category, solutionSlug);
  if (!data) notFound();

  const { capability, solution } = data;
  const others = capability.solutions.filter((item) => item.slug !== solution.slug);

  return (
    <>
      <PageHero
        eyebrow={capability.title}
        title={solution.title}
        description={
          <>
            <p className="text-[1.05rem] text-ink">{solution.tagline}</p>
            <p className="mt-3">{solution.summary}</p>
          </>
        }
        breadcrumbs={[
          { label: "What we do", href: "/what-we-do/" },
          { label: capability.title, href: `/what-we-do/${capability.slug}/` },
          { label: solution.title },
        ]}
        actions={
          <>
            <ButtonLink href="/contact/">Talk to an expert</ButtonLink>
            <ButtonLink href={`/what-we-do/${capability.slug}/`} variant="secondary">
              Back to {capability.title}
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                What you get
              </span>
              <CircleCheck aria-hidden="true" className="h-4 w-4 text-teal-700" strokeWidth={1.7} />
            </div>
            <ul className="divide-y divide-line">
              {solution.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 px-5 py-4">
                  <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" strokeWidth={1.8} />
                  <span className="text-[0.88rem] leading-snug text-ink-soft">{outcome}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-line bg-sand/50 px-5 py-4">
              <p className="text-[0.72rem] leading-snug text-ink-mute">
                Scoped to the outcome. Delivered by the team that designs it.
              </p>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">Why it matters</p>
            <h2 className="h2 mt-4">The problem this solves.</h2>
            <div className="prose-editorial mt-6 max-w-2xl">
              <p className="text-[1.05rem]">{solution.intro}</p>
            </div>

            <div className="mt-8 border-t border-line">
              {solution.pressures.map((pressure, index) => (
                <div key={pressure} className="flex items-start gap-4 border-b border-line py-4">
                  <span className="font-heading text-[0.75rem] tabular-nums text-teal-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[0.92rem] leading-relaxed text-ink-soft">{pressure}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border-l-2 border-teal-700 bg-sand/60 py-6 pl-6 pr-5">
              <Quote aria-hidden="true" className="h-4 w-4 text-teal-700" strokeWidth={1.8} />
              <p className="mt-3 font-heading text-[1.3rem] leading-snug text-ink">
                {capability.pressure.title}
              </p>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">{capability.pressure.body}</p>
            </div>

            <div className="mt-6 rounded-lg border border-line bg-paper p-5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                Part of {capability.title}
              </p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{capability.summary}</p>
              <ArrowLink href={`/what-we-do/${capability.slug}/`} className="mt-4 text-[0.82rem]">
                View the full discipline
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading eyebrow="Our approach" title="How we deliver it." />
          <ol className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-14 lg:gap-10">
            {solution.approach.map((step, index) => (
              <li key={step.title} className="border-t border-line-strong pt-6">
                <span className="font-heading text-[0.8rem] tabular-nums text-teal-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="h3 mt-2 text-ink">{step.title}</h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="What's included"
            title="Services in this solution."
            description="Engage the full scope or a single service. Each is designed to produce a defined outcome."
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:mt-14">
            {solution.offerings.map((offering) => (
              <div key={offering.title} className="bg-paper p-6 sm:p-7">
                <h3 className="h4 text-ink">{offering.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{offering.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-ink relative overflow-hidden">
        <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-page relative section">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Outcomes</p>
              <h2 className="h2 mt-4 text-white">What changes when this works.</h2>
              <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-white/60">
                Success is measured against the business outcome, not the number of deliverables completed.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ul className="border-t border-white/15">
                {solution.outcomes.map((outcome, index) => (
                  <li key={outcome} className="flex items-start gap-4 border-b border-white/15 py-5">
                    <span className="font-heading text-[0.75rem] tabular-nums text-teal-200/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="font-heading text-[1.2rem] leading-snug text-white">{outcome}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line">
          <div className="container-page section-sm">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Keep exploring</p>
                <h2 className="h2 mt-4 text-[1.8rem]">More in {capability.title}.</h2>
              </div>
              <ArrowLink href={`/what-we-do/${capability.slug}/`}>View the discipline</ArrowLink>
            </div>
            <div className="mt-7 border-t border-line">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/what-we-do/${capability.slug}/${item.slug}/`}
                  className="group flex items-center justify-between gap-5 border-b border-line py-4"
                >
                  <div>
                    <p className="font-heading text-[1.1rem] text-ink transition-colors group-hover:text-teal-800">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[0.8rem] text-ink-mute">{item.tagline}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700" />
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href={`/what-we-do/${capability.slug}/`} className="link-arrow text-[0.85rem]">
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                All {capability.title} solutions
              </Link>
            </div>
          </div>
        </section>
      )}

      <CtaBand
        eyebrow={`Talk about ${solution.title.toLowerCase()}`}
        title="Bring us the outcome. We'll bring the plan."
        body="Tell us what you need the environment to do. We will tell you what it takes, what it costs, and where the risks sit."
        secondary={{ label: "How we do it", href: "/how-we-do-it/" }}
      />
    </>
  );
}
