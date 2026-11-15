import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { engagementComparison, engagementModels, getEngagementModel } from "@/data/engagement";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return engagementModels.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const model = getEngagementModel(slug);
  if (!model) return {};

  return pageMetadata({
    title: model.title,
    description: model.summary,
    path: `/how-we-do-it/${model.slug}/`,
  });
}

export default async function EngagementModelPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const model = getEngagementModel(slug);
  if (!model) notFound();

  const others = engagementModels.filter((item) => item.slug !== model.slug);
  const showComparison = model.slug === "technology-procurement";

  return (
    <>
      <PageHero
        eyebrow="Engagement model"
        title={model.title}
        description={
          <>
            <p className="text-[1.05rem] text-ink">{model.tagline}</p>
            <p className="mt-3">{model.summary}</p>
          </>
        }
        breadcrumbs={[{ label: "How we do it", href: "/how-we-do-it/" }, { label: model.title }]}
        actions={
          <>
            <ButtonLink href="/contact/">Talk to an expert</ButtonLink>
            <ButtonLink href="/how-we-do-it/" variant="secondary">
              Compare models
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                At a glance
              </span>
            </div>
            <dl className="divide-y divide-line">
              {model.stats.map((stat) => (
                <div key={stat.label} className="flex items-baseline justify-between gap-5 px-5 py-4">
                  <dt className="max-w-[12rem] text-[0.8rem] leading-snug text-ink-soft">{stat.label}</dt>
                  <dd className="shrink-0 font-heading text-[1.25rem] leading-none text-teal-900">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-line bg-sand/50 px-5 py-4">
              <p className="text-[0.72rem] leading-snug text-ink-mute">
                Scoped to your environment. No requirement to buy the full portfolio.
              </p>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">The starting point</p>
            <h2 className="h2 mt-4">{model.headline}</h2>
            <div className="prose-editorial mt-6 max-w-2xl">
              {model.intro.map((paragraph) => (
                <p key={paragraph} className="text-[1.02rem]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-line bg-paper p-5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                At a glance
              </p>
              <ul className="mt-3 space-y-2.5">
                {[
                  "A named account lead",
                  "Defined scope and pricing",
                  "Clear escalation paths",
                  "Regular performance review",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.88rem] text-ink-soft">
                    <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" strokeWidth={1.8} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 border-l-2 border-teal-700 bg-sand/60 py-5 pl-5 pr-4">
              <p className="font-heading text-[1.1rem] leading-snug text-ink">
                Not sure this is the right model?
              </p>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">
                The first conversation is about the outcome, not the contract. We will tell you if another model fits
                better.
              </p>
              <ArrowLink href="/contact/" className="mt-3 text-[0.8rem]">
                Ask us
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading
            eyebrow="How it works"
            title={model.modes.length === 3 ? "Three ways to work together." : "What the model covers."}
          />
          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-10">
            {model.modes.map((mode, index) => (
              <div key={mode.title} className="border-t border-line-strong pt-6">
                <span className="font-heading text-[0.8rem] tabular-nums text-teal-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="h3 mt-2 text-ink">{mode.title}</h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">{mode.body}</p>
                {mode.points && (
                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                    {mode.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[0.8rem] leading-snug text-ink-soft">
                        <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-teal-600/70" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {model.coverage && (
            <div className="mt-12 border-t border-line pt-8">
              <p className="eyebrow">Coverage</p>
              <ul className="mt-5 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                {model.coverage.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 border-b border-line py-2.5 text-[0.88rem] text-ink-soft">
                    <CircleCheck aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600/80" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {showComparison && (
        <section className="section">
          <div className="container-page">
            <SectionHeading
              eyebrow="Direct vs. through Inline Systems"
              title="What the purchase actually includes."
              description="A fair comparison looks past the invoice to what happens during deployment, escalation, and renewal."
            />
            <div className="mt-10 overflow-hidden rounded-lg border border-line bg-paper">
              <div className="hidden grid-cols-[1.1fr_1fr_1fr] border-b border-line bg-sand/70 md:grid">
                <div className="px-6 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                  Consideration
                </div>
                <div className="border-l border-line px-6 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                  Buying direct
                </div>
                <div className="border-l border-line bg-teal-50/60 px-6 py-3 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-teal-800">
                  Through Inline Systems
                </div>
              </div>
              {engagementComparison.map((row) => (
                <div key={row.label} className="grid border-b border-line last:border-b-0 md:grid-cols-[1.1fr_1fr_1fr]">
                  <div className="px-6 pt-4 font-medium text-ink md:py-4 md:text-[0.88rem]">{row.label}</div>
                  <div className="px-6 py-2 text-[0.86rem] leading-relaxed text-ink-soft md:border-l md:border-line md:py-4">
                    <span className="mr-2 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-mute md:hidden">
                      Direct
                    </span>
                    {row.direct}
                  </div>
                  <div className="px-6 pb-4 text-[0.86rem] leading-relaxed text-ink-soft md:border-l md:border-line md:bg-teal-50/40 md:py-4">
                    <span className="mr-2 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-teal-700 md:hidden">
                      Inline Systems
                    </span>
                    {row.inline}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow">Common questions</p>
              <h2 className="h2 mt-4">{model.short} FAQ.</h2>
            </div>
            <div className="lg:col-span-8">
              <FaqList items={model.faqs} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page section-sm">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Other models</p>
              <h2 className="h2 mt-4 text-[1.8rem]">How else we can work together.</h2>
            </div>
            <ArrowLink href="/how-we-do-it/">Compare all three</ArrowLink>
          </div>
          <div className="mt-7 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/how-we-do-it/${item.slug}/`}
                className="group flex items-center justify-between gap-4 bg-paper p-6 transition-colors hover:bg-teal-50"
              >
                <div>
                  <p className="font-heading text-[1.2rem] text-ink group-hover:text-teal-800">{item.title}</p>
                  <p className="mt-1 text-[0.8rem] text-ink-mute">{item.tagline}</p>
                </div>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700" />
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/how-we-do-it/" className="link-arrow text-[0.85rem]">
              All engagement models
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={`Talk about ${model.short.toLowerCase()}`}
        title="Tell us how you want to work."
        body="Bring the outcome and the constraints. We will shape the engagement around them."
        secondary={{ label: "See what we do", href: "/what-we-do/" }}
      />
    </>
  );
}
