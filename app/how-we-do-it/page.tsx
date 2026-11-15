import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck, Handshake, Layers, Settings2 } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stat } from "@/components/ui/Stat";
import { CtaBand } from "@/components/sections/CtaBand";
import { MethodSection } from "@/components/sections/MethodSection";
import { engagementComparison, engagementModels } from "@/data/engagement";
import { proofPoints } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How we do it",
  description:
    "Consulting and professional services, managed services, and technology procurement — three engagement models with one method and one accountability standard.",
  path: "/how-we-do-it/",
});

const modelIcons = [Layers, Settings2, Handshake];

const faqs = [
  {
    question: "Can we combine engagement models?",
    answer:
      "Yes, and most clients do. A common pattern is consulting to design the environment, a project to deploy it, and managed services to operate it — with procurement sitting underneath all three.",
  },
  {
    question: "How is the work priced?",
    answer:
      "Advisory engagements are typically fixed-fee and time-bound. Delivery work is scoped by milestones. Managed services are priced as a recurring subscription against the coverage selected. Procurement is quoted per order.",
  },
  {
    question: "How is the service commitment defined?",
    answer:
      "Service levels, escalation paths, and remedies are written into the agreement and reviewed with your team. Coverage can be scoped by technology, site, or time window.",
  },
  {
    question: "Who owns the relationship?",
    answer:
      "A named account lead owns the commercial relationship, and a service delivery manager owns operational performance where managed services are involved. Escalation paths go directly to the delivery leadership, not a general queue.",
  },
  {
    question: "Can we start small?",
    answer:
      "Yes. A single assessment, a defined project, a scoped procurement order, or one managed domain are all valid starting points. Scope can expand as the work proves itself.",
  },
];

export default function HowWeDoItPage() {
  return (
    <>
      <PageHero
        eyebrow="How we do it"
        title={
          <>
            Three ways to engage. <em className="italic text-teal-800">No wrong place to start.</em>
          </>
        }
        description="The same engineering depth and accountability, delivered through the commercial model that fits how your organization actually buys and operates technology."
        breadcrumbs={[{ label: "How we do it" }]}
        actions={
          <>
            <ButtonLink href="/contact/">Talk to an expert</ButtonLink>
            <ButtonLink href="#methodology" variant="secondary">
              Our methodology
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                Where to start
              </span>
            </div>
            <ul className="divide-y divide-line">
              {[
                { pressure: "An initiative keeps slipping", model: "Consulting & Professional Services", href: "/how-we-do-it/consulting-professional-services/" },
                { pressure: "The team is stretched too thin", model: "Managed Services", href: "/how-we-do-it/managed-services/" },
                { pressure: "A refresh or renewal is due", model: "Technology Procurement", href: "/how-we-do-it/technology-procurement/" },
              ].map((row) => (
                <li key={row.model}>
                  <Link href={row.href} className="group block px-5 py-4">
                    <p className="text-[0.74rem] uppercase tracking-[0.08em] text-ink-mute">{row.pressure}</p>
                    <p className="mt-1.5 flex items-center justify-between gap-3 text-[0.88rem] font-medium text-ink group-hover:text-teal-800">
                      {row.model}
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ink-mute transition-transform group-hover:translate-x-0.5" />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        }
        footer={
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {proofPoints.map((point) => (
              <div key={point.label}>
                <dt className="sr-only">{point.label}</dt>
                <dd className="font-heading text-[1.5rem] leading-none text-teal-900">{point.value}</dd>
                <dd className="mt-1.5 text-[0.74rem] leading-snug text-ink-mute">{point.label}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Engagement models"
            title="Choose the shape of the relationship."
            description="Some organizations need a team to design and deliver. Some need one to run what exists. Many need both, plus someone in their corner on the purchase."
          />

          <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
            {engagementModels.map((model, index) => {
              const Icon = modelIcons[index];
              return (
                <Link
                  key={model.slug}
                  href={`/how-we-do-it/${model.slug}/`}
                  className="card card-hover group flex flex-col p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded border border-teal-100 bg-teal-50 text-teal-700">
                      <Icon aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} />
                    </span>
                    <span className="font-heading text-[0.78rem] tabular-nums text-ink-mute">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="h3 mt-5 text-ink">{model.title}</h3>
                  <p className="mt-1.5 font-heading text-[0.95rem] italic text-teal-800">{model.tagline}</p>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-ink-soft">{model.summary}</p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-line pt-4">
                    {model.modes.map((mode) => (
                      <li key={mode.title} className="flex items-start gap-2 text-[0.8rem] leading-snug text-ink-soft">
                        <CircleCheck aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0 text-teal-600/70" />
                        {mode.title}
                      </li>
                    ))}
                  </ul>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-teal-800">
                    Explore the model
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <MethodSection showAction={false} />

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading
            eyebrow="Buying technology"
            title="What changes when someone is in your corner."
            description="Procurement is not only about price. It is about what happens after the purchase order closes."
          />

          <div className="mt-10 overflow-hidden rounded-lg border border-line bg-paper lg:mt-14">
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

          <div className="mt-6">
            <ArrowLink href="/how-we-do-it/technology-procurement/">How procurement works</ArrowLink>
          </div>
        </div>
      </section>

      <section className="surface-ink">
        <div className="container-page section">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="eyebrow">From the team</p>
              <h2 className="h2 mt-4 text-white">Accountability is a person, not a portal.</h2>
              <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-white/62">
                Managed services work when someone owns the outcome. Every engagement includes a named service delivery
                lead, clear escalation paths, and a regular review of what the data says.
              </p>
              <div className="mt-8">
                <Stat value="24x7" label="monitoring and response coverage" source="Inline Systems" tone="dark" />
              </div>
            </div>
            <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-12">
              <ul className="space-y-5">
                {[
                  "A named service delivery lead owns operational performance.",
                  "Escalation paths go to delivery leadership, not a general queue.",
                  "Runbooks, documentation, and review cycles are part of the service.",
                  "Co-management keeps ownership where you want it.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-white/70">
                    <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-200" strokeWidth={1.8} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">Common questions</p>
            <h2 className="h2 mt-4">Working with Inline Systems.</h2>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
              How engagements are scoped, priced, governed, and escalated.
            </p>
            <ArrowLink href="/contact/" className="mt-6">
              Ask a direct question
            </ArrowLink>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Pick the model. We'll bring the team."
        body="Tell us how you want to work and what needs to change. We will recommend the engagement that gets there with the least friction."
        secondary={{ label: "See what we do", href: "/what-we-do/" }}
      />
    </>
  );
}
