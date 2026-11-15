import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { IndustryCard } from "@/components/cards/Cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "Technology foundations for financial services, government, healthcare, higher education, manufacturing, and retail — built around sector-specific constraints.",
  path: "/industries/",
});

const commonalities = [
  {
    title: "Regulation shapes the architecture",
    body: "Where data residency, audit evidence, or patient safety constrain the design, the compliance requirement becomes an input to the architecture — not a review at the end.",
  },
  {
    title: "The estate is rarely clean",
    body: "Mergers, decades of systems, and distributed sites leave a complex estate behind. Modernization has to work with what exists, in phases the business can absorb.",
  },
  {
    title: "The team is already at capacity",
    body: "Sector IT teams are asked to innovate and operate at the same time. Managed and co-managed models exist to carry the operational weight without surrendering control.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Built for the sectors where <em className="italic text-teal-800">technology stakes are highest.</em>
          </>
        }
        description="Different industries carry different constraints. Our teams are organized around the ones that matter most to yours — and the outcomes your regulators, patients, students, citizens, and customers measure."
        breadcrumbs={[{ label: "Industries" }]}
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
                Sector index
              </span>
              <span className="tag tag-teal">6 sectors</span>
            </div>
            <ol className="divide-y divide-line">
              {industries.map((industry, index) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}/`}
                    className="index-row group flex items-center gap-3 px-5 py-3.5"
                  >
                    <span className="font-heading text-[0.7rem] tabular-nums text-ink-mute">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[0.88rem] font-medium text-ink">{industry.title}</span>
                    <ArrowUpRight aria-hidden="true" className="index-arrow h-3.5 w-3.5 text-ink-mute" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        }
        footer={
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <p className="font-heading text-[1.5rem] leading-none text-teal-900">6</p>
              <p className="mt-1.5 text-[0.74rem] text-ink-mute">sectors with sector-specific delivery</p>
            </div>
            <div>
              <p className="font-heading text-[1.5rem] leading-none text-teal-900">24x7</p>
              <p className="mt-1.5 text-[0.74rem] text-ink-mute">operations coverage</p>
            </div>
            <div>
              <p className="font-heading text-[1.5rem] leading-none text-teal-900">6</p>
              <p className="mt-1.5 text-[0.74rem] text-ink-mute">solution areas behind each sector</p>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Why sector matters</p>
            <h2 className="h2 mt-4">The technology is similar. The constraints are not.</h2>
          </div>
          <div className="lg:col-span-7">
            <div className="prose-editorial max-w-2xl">
              <p className="text-[1.05rem]">
                A cloud migration in a hospital is not the same project as a cloud migration in a retailer. The
                workloads may look alike on a diagram, but the change windows, the audit evidence, the downtime
                tolerance, and the consequences of failure are completely different.
              </p>
              <p className="text-[1.05rem]">
                Inline Systems organizes delivery around those differences. The same engineering bench that builds a campus
                network understands why a clinical environment cannot take a mid-day cutover, and why a public-sector
                procurement needs a different commercial shape.
              </p>
            </div>

            <div className="mt-8 border-t border-line">
              {commonalities.map((item, index) => (
                <div key={item.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-5">
                  <span className="font-heading text-[0.78rem] tabular-nums text-teal-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="h4 text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading
            eyebrow="Sectors"
            title="Where we work."
            description="Six sectors with dedicated expertise, reference architectures, and delivery experience — not a generic industry page with the logo changed."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <IndustryCard
                key={industry.slug}
                index={index}
                title={industry.title}
                eyebrow={industry.eyebrow}
                summary={industry.summary}
                href={`/industries/${industry.slug}/`}
                icon={industry.icon}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page section-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="eyebrow">Not listed?</p>
              <h2 className="h2 mt-4 text-[1.8rem]">The constraints matter more than the label.</h2>
              <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-ink-soft">
                If your sector is not listed, the conversation starts the same way: what has to stay running, what has
                to change, and what the regulators or customers will hold you to.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.85rem] text-ink-soft">
                {["Energy and utilities", "Logistics", "Professional services", "Non-profit"].map((sector) => (
                  <li key={sector} className="inline-flex items-center gap-1.5">
                    <CircleCheck aria-hidden="true" className="h-3.5 w-3.5 text-teal-600/70" />
                    {sector}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <ButtonLink href="/contact/" variant="secondary">
                Talk about your sector
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Every sector has a first move."
        body="Tell us what your organization cannot afford to get wrong. We will help you find the place to start."
        secondary={{ label: "See what we do", href: "/what-we-do/" }}
      />
    </>
  );
}
