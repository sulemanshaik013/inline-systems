import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CircleCheck, Compass, Layers3, ShieldCheck } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { capabilities } from "@/data/capabilities";
import { orgFacts } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "What we do",
  description:
    "Six connected solution areas — AI and data, applications, cloud, cybersecurity, digital workplace, and network infrastructure — delivered by one accountable partner.",
  path: "/what-we-do/",
});

const principles = [
  {
    title: "One plan, not six",
    body: "The work is sequenced across disciplines, so a cloud migration accounts for security, a data program accounts for applications, and nothing lands as an isolated project.",
  },
  {
    title: "Start where the pressure is",
    body: "You do not have to buy the whole portfolio. Most relationships begin with one assessment or one managed service, then expand as the foundation proves itself.",
  },
  {
    title: "Accountability after go-live",
    body: "The teams that design and build the environment can operate it. That keeps institutional knowledge with the work instead of handing it off at the end.",
  },
];

const faqs = [
  {
    question: "Where do most engagements start?",
    answer:
      "Usually with the pressure that is most visible: a stalled AI program, a cloud bill that no longer makes sense, a security review, or an application the business has outgrown. An assessment establishes the facts before any platform decision is made.",
  },
  {
    question: "Do we have to work with Inline Systems across every solution area?",
    answer:
      "No. Each capability and each solution is designed to stand alone. Many clients engage one team for a defined outcome and expand only where the work proves useful.",
  },
  {
    question: "How does Inline Systems avoid recommending its own preferred platform?",
    answer:
      "Recommendations follow workload, risk, and business requirements. Inline Systems maintains partnerships across AWS, Microsoft, HPE, Cisco, Palo Alto Networks, and others, and the assessment is deliberately platform-agnostic.",
  },
  {
    question: "Can Inline Systems support an environment another provider built?",
    answer:
      "Yes. Inline Systems onboards existing environments, documents what is undocumented, stabilizes operations, and then modernizes in phases - without requiring a rebuild first.",
  },
];

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title={
          <>
            Six disciplines. <em className="italic text-teal-800">One foundation.</em>
          </>
        }
        description="Strategy, engineering, and operations across the technology estate — connected by one method, one accountability model, and one long-term relationship."
        breadcrumbs={[{ label: "What we do" }]}
        actions={
          <>
            <ButtonLink href="/contact/">Talk to an expert</ButtonLink>
            <ButtonLink href="/how-we-do-it/" variant="secondary">
              How we work
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                Portfolio index
              </span>
              <span className="tag tag-teal">6 areas</span>
            </div>
            <ol className="divide-y divide-line">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                return (
                  <li key={capability.slug}>
                    <Link
                      href={`/what-we-do/${capability.slug}/`}
                      className="index-row group flex items-center gap-3 px-5 py-3.5"
                    >
                      <span className="font-heading text-[0.7rem] tabular-nums text-ink-mute">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-700" strokeWidth={1.6} />
                      <span className="flex-1 text-[0.88rem] font-medium text-ink">{capability.title}</span>
                      <span className="text-[0.7rem] text-ink-mute">{capability.solutions.length}</span>
                      <ArrowUpRight aria-hidden="true" className="index-arrow h-3.5 w-3.5 text-ink-mute" />
                    </Link>
                  </li>
                );
              })}
            </ol>
            <div className="border-t border-line bg-sand/50 px-5 py-3">
              <p className="text-[0.74rem] leading-snug text-ink-soft">
                24 solutions, delivered through one accountable team.
              </p>
            </div>
          </div>
        }
        footer={
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {orgFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd className="font-heading text-[1.5rem] leading-none text-teal-900">{fact.value}</dd>
                <dd className="mt-1.5 text-[0.74rem] leading-snug text-ink-mute">{fact.label}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">The whole portfolio</p>
            <h2 className="h2 mt-4">Technology is connected. Delivery should be too.</h2>
          </div>
          <div className="lg:col-span-7">
            <div className="prose-editorial max-w-2xl">
              <p className="text-[1.05rem]">
                Most technology problems do not arrive neatly inside one discipline. An AI ambition runs into data
                quality, which runs into legacy applications, which runs into an infrastructure refresh and a security
                review. Treating each as a separate project is how organizations end up with six roadmaps that
                contradict each other.
              </p>
              <p className="text-[1.05rem]">
                Inline Systems works across the whole estate, with senior engineers who understand how the layers interact. The
                result is a sequence of work that compounds — where each step makes the next one cheaper, safer, or
                faster.
              </p>
            </div>

            <div className="mt-8 border-t border-line">
              {principles.map((principle, index) => (
                <div key={principle.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-5">
                  <span className="font-heading text-[0.78rem] tabular-nums text-teal-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="h4 text-ink">{principle.title}</h3>
                    <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">{principle.body}</p>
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
            eyebrow="Solution areas"
            title="Explore the portfolio."
            description="Each area stands on its own and connects to the others. Open any discipline to see the solutions, the approach, and the outcomes it is built to produce."
          />

          <div className="mt-10 border-t border-line-strong lg:mt-14">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <article
                  key={capability.slug}
                  className="group grid gap-6 border-b border-line py-8 lg:grid-cols-12 lg:gap-10 lg:py-10"
                >
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-[0.78rem] tabular-nums text-teal-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon aria-hidden="true" className="h-5 w-5 text-teal-700" strokeWidth={1.5} />
                    </div>
                    <h3 className="h2 mt-4 text-[1.8rem] sm:text-[2.1rem]">
                      <Link href={`/what-we-do/${capability.slug}/`} className="transition-colors hover:text-teal-800">
                        {capability.title}
                      </Link>
                    </h3>
                    <p className="mt-2 font-heading text-[1.02rem] italic text-ink-soft">{capability.tagline}</p>
                    <ArrowLink href={`/what-we-do/${capability.slug}/`} className="mt-5 text-[0.85rem]">
                      View {capability.short}
                    </ArrowLink>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="max-w-2xl text-[0.95rem] leading-relaxed text-ink-soft">{capability.summary}</p>
                    <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                      {capability.solutions.map((solution) => (
                        <li key={solution.slug}>
                          <Link
                            href={`/what-we-do/${capability.slug}/${solution.slug}/`}
                            className="group/link flex items-start gap-2 border-t border-line py-2.5 text-[0.88rem] text-ink-soft transition-colors hover:text-teal-800"
                          >
                            <CircleCheck
                              aria-hidden="true"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600/70"
                              strokeWidth={1.8}
                            />
                            <span>{solution.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="surface-ink relative overflow-hidden">
        <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-page relative section">
          <div className="max-w-2xl">
            <p className="eyebrow">How the pieces connect</p>
            <h2 className="h2 mt-4 text-white">A foundation is a system, not a stack.</h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-white/62">
              The portfolio is organized around what each layer has to do — then engineered so the layers reinforce one
              another instead of competing for budget.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Compass,
                title: "Set the direction",
                body: "Strategy, assessment, and architecture that decide where investment goes and in what order.",
                links: ["AI & Data Strategy", "Cloud Strategy", "Digital Workplace Strategy"],
              },
              {
                icon: Layers3,
                title: "Build the platform",
                body: "Infrastructure, data, applications, and connectivity engineered as one environment.",
                links: ["AI Infrastructure", "Data Engineering", "Infrastructure Modernization"],
              },
              {
                icon: ShieldCheck,
                title: "Protect the whole",
                body: "Security designed into the environment, with detection, response, and recovery around it.",
                links: ["Security Strategy", "Managed Detection", "Incident Recovery"],
              },
              {
                icon: CircleCheck,
                title: "Operate and improve",
                body: "24x7 management, patching, cost governance, and lifecycle work that keeps the foundation current.",
                links: ["Managed Cloud", "Managed Services", "Network as a Service"],
              },
            ].map((layer) => {
              const Icon = layer.icon;
              return (
                <div key={layer.title} className="bg-teal-950 p-6">
                  <Icon aria-hidden="true" className="h-5 w-5 text-teal-200" strokeWidth={1.5} />
                  <h3 className="h3 mt-5 text-white">{layer.title}</h3>
                  <p className="mt-2.5 text-[0.86rem] leading-relaxed text-white/58">{layer.body}</p>
                  <ul className="mt-4 space-y-1.5">
                    {layer.links.map((link) => (
                      <li key={link} className="text-[0.76rem] text-white/45">
                        {link}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">Common questions</p>
            <h2 className="h2 mt-4">Before we start.</h2>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
              The questions that come up most often when organizations are deciding where to begin.
            </p>
            <ArrowLink href="/contact/" className="mt-6">
              Ask us something else
            </ArrowLink>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure where to start?"
        body="Tell us what is under pressure. We will help you frame the first move before anyone proposes a platform."
        secondary={{ label: "Explore industries", href: "/industries/" }}
      />
    </>
  );
}
