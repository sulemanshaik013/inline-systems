import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CircleCheck, Quote } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { getIndustry, industries } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  return pageMetadata({
    title: industry.title,
    description: industry.summary,
    path: `/industries/${industry.slug}/`,
  });
}

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const Icon = industry.icon;
  const others = industries.filter((item) => item.slug !== industry.slug);

  return (
    <>
      <PageHero
        eyebrow={industry.title}
        title={industry.headline}
        description={
          <>
            <p className="text-[1.05rem] text-ink">{industry.tagline}</p>
            <p className="mt-3">{industry.summary}</p>
          </>
        }
        breadcrumbs={[{ label: "Industries", href: "/industries/" }, { label: industry.title }]}
        actions={
          <>
            <ButtonLink href="/contact/">Talk to an expert</ButtonLink>
            <ButtonLink href="/what-we-do/" variant="secondary">
              Solution portfolio
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                Sector focus
              </span>
              <Icon aria-hidden="true" className="h-4 w-4 text-teal-700" strokeWidth={1.6} />
            </div>
            <p className="border-b border-line px-5 py-3 text-[0.76rem] leading-snug text-ink-mute">
              {industry.eyebrow}
            </p>
            <ul className="divide-y divide-line">
              {industry.priorities.map((priority) => (
                <li key={priority.title} className="px-5 py-3">
                  <p className="text-[0.84rem] font-medium text-ink">{priority.title}</p>
                </li>
              ))}
            </ul>
          </div>
        }
        footer={
          industry.stats && (
            <dl className="grid gap-8 sm:grid-cols-3">
              {industry.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="stat-value text-[2rem] text-teal-900">{stat.value}</dd>
                  <dd className="mt-2 max-w-[16rem] text-[0.82rem] leading-snug text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          )
        }
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">The context</p>
            <h2 className="h2 mt-4">What the sector is up against.</h2>
            <div className="prose-editorial mt-6 max-w-2xl">
              {industry.intro.map((paragraph) => (
                <p key={paragraph} className="text-[1.02rem]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border-l-2 border-teal-700 bg-sand/60 py-6 pl-6 pr-5">
              <Quote aria-hidden="true" className="h-4 w-4 text-teal-700" strokeWidth={1.8} />
              <p className="mt-3 font-heading text-[1.25rem] leading-snug text-ink">
                The constraint is the brief, not an obstacle to it.
              </p>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">
                Change windows, compliance evidence, uptime tolerance, and staff capacity shape every design decision
                in this sector.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading
            eyebrow="What matters"
            title="Four priorities we design around."
            description={`The requirements that show up in almost every ${industry.title.toLowerCase()} engagement.`}
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:mt-14">
            {industry.priorities.map((priority) => (
              <div key={priority.title} className="bg-paper p-6 sm:p-7">
                <CircleCheck aria-hidden="true" className="h-4 w-4 text-teal-700" strokeWidth={1.8} />
                <h3 className="h3 mt-3 text-ink">{priority.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{priority.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Where we help"
            title="The capabilities this sector calls on."
            description="Each links to the full discipline, including solutions, approach, and typical outcomes."
            action={<ButtonLink href="/what-we-do/" variant="secondary">Full portfolio</ButtonLink>}
          />

          <div className="mt-10 border-t border-line-strong">
            {industry.focus.map((focus, index) => (
              <Link
                key={focus.title}
                href={`/what-we-do/${focus.capability}/`}
                className="group grid gap-2 border-b border-line py-5 transition-colors hover:bg-teal-50/40 sm:grid-cols-[2.5rem_1fr_2rem] sm:items-start sm:gap-5 sm:px-3 lg:py-6"
              >
                <span className="font-heading text-[0.78rem] tabular-nums text-teal-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="h3 text-ink transition-colors group-hover:text-teal-800">{focus.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-[0.9rem] leading-relaxed text-ink-soft">{focus.body}</p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-4 w-4 shrink-0 text-ink-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700 sm:block"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Other sectors</p>
              <h2 className="h2 mt-4 text-[1.8rem]">Explore another industry.</h2>
            </div>
            <ArrowLink href="/industries/">All industries</ArrowLink>
          </div>
          <div className="mt-7 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/industries/${item.slug}/`}
                className="group flex flex-col justify-between gap-6 bg-paper p-5 transition-colors hover:bg-teal-50"
              >
                <span className="text-[0.88rem] font-medium text-ink group-hover:text-teal-800">{item.title}</span>
                <span className="text-[0.7rem] uppercase tracking-[0.08em] text-ink-mute">{item.eyebrow}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={`Talk about ${industry.title.toLowerCase()}`}
        title="Bring the constraints. We'll bring the plan."
        body="Tell us what has to stay running, what has to change, and who will hold you to it. That is where the work starts."
        secondary={{ label: "Explore what we do", href: "/what-we-do/" }}
      />
    </>
  );
}
