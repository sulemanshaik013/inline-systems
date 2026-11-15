import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Globe, Handshake, Users } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { offices, orgFacts, proofPoints, values } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Inline Systems",
  description:
    "Founded in 2020 in Bengaluru, Inline Systems designs, integrates and manages enterprise infrastructure across cloud, data center, networking, cybersecurity and managed IT services.",
  path: "/about/",
});

const organization = [
  {
    icon: Users,
    title: "One team, end to end",
    body: "Solution consulting, engineering, deployment and managed operations sit inside the same organization, so accountability does not end at handoff.",
  },
  {
    icon: Handshake,
    title: "A multi-vendor ecosystem",
    body: "Twenty-nine platform and infrastructure partners across seven categories give the engineering teams options when designing around a requirement.",
  },
  {
    icon: Globe,
    title: "Bengaluru head office",
    body: "Delivery is led from Bengaluru, with 24x7 NOC and remote infrastructure management covering client environments around the clock.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title={
          <>
            Infrastructure, <em className="italic text-teal-800">engineered end to end.</em>
          </>
        }
        description="Inline Systems designs, integrates and manages the infrastructure organizations depend on — with the engineering depth to build it and the operations team to keep it running."
        breadcrumbs={[{ label: "About" }]}
        actions={
          <>
            <ButtonLink href="/contact/">Start a conversation</ButtonLink>
            <ButtonLink href="/what-we-do/" variant="secondary">
              Explore what we do
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                Inline Systems at a glance
              </span>
            </div>
            <dl className="divide-y divide-line">
              {orgFacts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-5 px-5 py-4">
                  <dt className="text-[0.8rem] text-ink-soft">{fact.label}</dt>
                  <dd className="font-heading text-[1.25rem] leading-none text-teal-900">{fact.value}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-5 px-5 py-4">
                <dt className="text-[0.8rem] text-ink-soft">Head office</dt>
                <dd className="font-heading text-[1.05rem] leading-none text-teal-900">Bengaluru</dd>
              </div>
            </dl>
          </div>
        }
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Our story</p>
            <h2 className="h2 mt-4">Built from Bengaluru for the environments that cannot stop.</h2>
          </div>
          <div className="lg:col-span-7">
            <div className="prose-editorial max-w-2xl">
              <p className="text-[1.05rem]">
                Inline Systems was founded in 2020 in Bengaluru as an infrastructure specialist. The focus was
                deliberate: design, integrate and operate the systems that carry business-critical workloads, rather than
                spread across every category of technology services.
              </p>
              <p className="text-[1.05rem]">
                That focus grew into six solution areas and 24 solutions — data center, networking, cloud, cybersecurity,
                digital workplace, and the advisory and managed services that connect them. The same engineering bench
                that designs an environment also deploys it and runs it.
              </p>
              <p className="text-[1.05rem]">
                The ambition is straightforward: be the partner organizations call when the infrastructure has to work —
                and keep earning that call long after the first engagement ends.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading
            eyebrow="What we believe"
            title="Six commitments that shape the work."
            description="Values are only useful if they change behavior. These are the ones the teams are measured against."
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="bg-paper p-6">
                <h3 className="h3 text-ink">{value.title}</h3>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink-soft">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="How we're organized"
            title="Built to deliver, not to hand off."
            description="The structure is deliberately joined up: the people who design an environment can also deploy and operate it."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {organization.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card p-6">
                  <span className="grid h-10 w-10 place-items-center rounded border border-teal-100 bg-teal-50 text-teal-700">
                    <Icon aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} />
                  </span>
                  <h3 className="h3 mt-5 text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="surface-ink relative overflow-hidden">
        <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-page relative section">
          <div className="max-w-2xl">
            <p className="eyebrow">By the numbers</p>
            <h2 className="h2 mt-4 text-white">The evidence behind the relationship.</h2>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-white/62">
              Scale matters only when it translates into delivery. These are the measures Inline Systems tracks.
            </p>
          </div>
          <dl className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {proofPoints.map((point) => (
              <div key={point.label} className="border-t border-white/15 pt-5">
                <dt className="sr-only">{point.label}</dt>
                <dd className="stat-value text-[2.5rem] text-white">{point.value}</dd>
                <dd className="mt-2 text-[0.9rem] text-white/80">{point.label}</dd>
                <dd className="mt-1.5 text-[0.76rem] leading-snug text-white/45">{point.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Where we work"
            title="One head office. One delivery team."
            description="Delivery is coordinated from Bengaluru, with remote operations covering client environments wherever they run."
            action={<ButtonLink href="/locations/" variant="secondary">Locations and delivery</ButtonLink>}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offices.map((office) => (
              <Link
                key={office.city}
                href="/locations/"
                className="card card-hover group flex flex-col p-5"
              >
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-teal-700">
                  {office.role}
                </p>
                <p className="mt-3 font-heading text-[1.15rem] text-ink group-hover:text-teal-800">{office.city}</p>
                <p className="mt-1 text-[0.75rem] text-ink-mute">{office.country}</p>
                <ArrowUpRight aria-hidden="true" className="mt-auto h-4 w-4 pt-3 text-ink-mute" />
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <ArrowLink href="/careers/">Work with us</ArrowLink>
            <ArrowLink href="/partners/">Our technology partners</ArrowLink>
          </div>
        </div>
      </section>

      <CtaBand
        title="The next step starts with one conversation."
        body="Tell us what your organization depends on — and where it is under pressure."
        secondary={{ label: "Explore what we do", href: "/what-we-do/" }}
      />
    </>
  );
}
