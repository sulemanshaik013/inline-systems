import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CircleCheck, Quote } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stat } from "@/components/ui/Stat";
import { CtaBand } from "@/components/sections/CtaBand";
import { capabilities, getCapability } from "@/data/capabilities";
import { industries } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

type Params = { category: string };

export function generateStaticParams(): Params[] {
  return capabilities.map((capability) => ({ category: capability.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const capability = getCapability(category);
  if (!capability) return {};

  return pageMetadata({
    title: capability.title,
    description: capability.summary,
    path: `/what-we-do/${capability.slug}/`,
  });
}

export default async function CapabilityPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  const capability = getCapability(category);
  if (!capability) notFound();

  const Icon = capability.icon;
  const relatedIndustries = industries.filter((industry) =>
    industry.focus.some((item) => item.capability === capability.slug),
  );
  const otherCapabilities = capabilities.filter((item) => item.slug !== capability.slug);

  return (
    <>
      <PageHero
        eyebrow={capability.title}
        title={capability.headline}
        description={
          <>
            <p className="text-[1.05rem] text-ink">{capability.tagline}</p>
            <p className="mt-3">{capability.summary}</p>
          </>
        }
        breadcrumbs={[{ label: "What we do", href: "/what-we-do/" }, { label: capability.title }]}
        actions={
          <>
            <ButtonLink href="/contact/">Talk to an expert</ButtonLink>
            <ButtonLink href="#solutions" variant="secondary">
              Explore solutions
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                At a glance
              </span>
              <Icon aria-hidden="true" className="h-4 w-4 text-teal-700" strokeWidth={1.6} />
            </div>
            <dl className="divide-y divide-line">
              <div className="flex items-baseline justify-between gap-4 px-5 py-3.5">
                <dt className="text-[0.8rem] text-ink-soft">Solutions</dt>
                <dd className="font-heading text-[1.1rem] text-teal-900">{capability.solutions.length}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 px-5 py-3.5">
                <dt className="text-[0.8rem] text-ink-soft">Delivery model</dt>
                <dd className="text-right text-[0.8rem] font-medium text-ink">Project or managed</dd>
              </div>
              <div className="px-5 py-5">
                <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                  Ecosystem
                </dt>
                <dd className="mt-2.5 flex flex-wrap gap-1.5">
                  {capability.partners.map((partner) => (
                    <span key={partner} className="tag">
                      {partner}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="border-t border-line bg-sand/50 px-5 py-4">
              <ArrowLink href="/partners/" className="text-[0.8rem]">
                Partner ecosystem
              </ArrowLink>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">The starting point</p>
            <h2 className="h2 mt-4">What we see in the field.</h2>
            <div className="prose-editorial mt-6 max-w-2xl">
              {capability.intro.map((paragraph) => (
                <p key={paragraph} className="text-[1.02rem]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border-l-2 border-teal-700 bg-sand/60 py-6 pl-6 pr-5">
              <Quote aria-hidden="true" className="h-4 w-4 text-teal-700" strokeWidth={1.8} />
              <p className="mt-3 font-heading text-[1.3rem] leading-snug text-ink">{capability.pressure.title}</p>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">{capability.pressure.body}</p>
            </div>
            <div className="mt-6 rounded-lg border border-line bg-paper p-5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                Common entry points
              </p>
              <ul className="mt-3 space-y-2">
                {capability.solutions.slice(0, 3).map((solution) => (
                  <li key={solution.slug}>
                    <Link
                      href={`/what-we-do/${capability.slug}/${solution.slug}/`}
                      className="group flex items-center justify-between gap-3 text-[0.86rem] text-ink-soft transition-colors hover:text-teal-800"
                    >
                      {solution.title}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ink-mute transition-colors group-hover:text-teal-700" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading
            eyebrow="Our approach"
            title="How the work gets done."
            description="A consistent method, applied to the specific constraints of this discipline."
          />
          <ol
            className={`mt-10 grid gap-8 lg:mt-14 lg:gap-10 ${
              capability.approach.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"
            }`}
          >
            {capability.approach.map((step, index) => (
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

      <section className="section" id="solutions">
        <div className="container-page">
          <SectionHeading
            eyebrow="Solutions"
            title={`${capability.solutions.length} ways into ${capability.title.toLowerCase()}.`}
            description="Each solution is scoped to stand alone, and designed to connect with the others when the program expands."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14">
            {capability.solutions.map((solution, index) => (
              <Link
                key={solution.slug}
                href={`/what-we-do/${capability.slug}/${solution.slug}/`}
                className="card card-hover group flex flex-col p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-heading text-[0.78rem] tabular-nums text-teal-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-ink-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700"
                  />
                </div>
                <h3 className="h3 mt-4 text-ink">{solution.title}</h3>
                <p className="mt-1.5 font-heading text-[0.95rem] italic text-teal-800">{solution.tagline}</p>
                <p className="mt-3 flex-1 text-[0.88rem] leading-relaxed text-ink-soft">{solution.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-teal-800">
                  Explore solution
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand/60">
        <div className="container-page section">
          <div className="grid gap-8 sm:grid-cols-3">
            {capability.stats.map((stat) => (
              <Stat key={stat.label} value={stat.value} label={stat.label} source={stat.source} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">In context</p>
            <h2 className="h2 mt-4">Where this work matters most.</h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
              The same discipline looks different under different constraints. These are the sectors where our teams
              apply it most often.
            </p>
            <ArrowLink href="/industries/" className="mt-6">
              All industries
            </ArrowLink>
          </div>
          <div className="lg:col-span-7">
            <ul className="border-t border-line">
              {relatedIndustries.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}/`}
                    className="group flex items-center justify-between gap-4 border-b border-line py-4"
                  >
                    <div>
                      <p className="font-heading text-[1.15rem] text-ink transition-colors group-hover:text-teal-800">
                        {industry.title}
                      </p>
                      <p className="mt-0.5 text-[0.78rem] text-ink-mute">{industry.eyebrow}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page section">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow">Common questions</p>
              <h2 className="h2 mt-4">{capability.title} FAQ.</h2>
            </div>
            <div className="lg:col-span-8">
              <FaqList items={capability.faqs} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page section-sm">
          <p className="eyebrow">Keep exploring</p>
          <h2 className="h2 mt-4 text-[1.8rem]">Other solution areas.</h2>
          <div className="mt-7 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {otherCapabilities.map((item) => (
              <Link
                key={item.slug}
                href={`/what-we-do/${item.slug}/`}
                className="group flex flex-col justify-between gap-6 bg-paper p-5 transition-colors hover:bg-teal-50"
              >
                <span className="text-[0.86rem] font-medium text-ink group-hover:text-teal-800">{item.title}</span>
                <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-ink-mute">
                  View
                  <CircleCheck aria-hidden="true" className="h-3 w-3 text-teal-600/60" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={`Talk about ${capability.title.toLowerCase()}`}
        title="Start with the pressure, not the product."
        body="Tell us what is not working. We will help you decide whether this is the right place to begin — and what the first step should be."
        secondary={{ label: "How we work", href: "/how-we-do-it/" }}
      />
    </>
  );
}
