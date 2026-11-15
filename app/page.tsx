import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import { CapabilityCard, IndustryCard, PostCard } from "@/components/cards/Cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { MethodSection } from "@/components/sections/MethodSection";
import { PartnerMarquee } from "@/components/sections/PartnerMarquee";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FoundationStack } from "@/components/visuals/FoundationStack";
import { capabilities } from "@/data/capabilities";
import { orgFacts, proofPoints, site } from "@/data/company";
import { engagementModels } from "@/data/engagement";
import { industries } from "@/data/industries";
import { posts } from "@/data/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Inline Systems | Infrastructure that powers what's next",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const principles = [
  {
    title: "Engineer-led, not catalogue-led",
    body: "Recommendations come from the engineers who design and operate the environment. Platform decisions follow workload, risk and cost rather than a preferred vendor or a quota.",
  },
  {
    title: "Built around your constraint",
    body: "Regulation, uptime, budget or a skills gap — the constraint defines the design. We sequence the work so the business can absorb it without stopping.",
  },
  {
    title: "Accountable after handover",
    body: "The team that designs an environment can also deploy it and run it. Accountability does not stop at go-live, and 24x7 operations are part of the same engagement.",
  },
];

const challenges = [
  {
    index: "01",
    title: "AI at scale",
    body: "Most AI programs don't fail because of the technology. They fail because the data wasn't ready, the infrastructure couldn't scale, or the strategy never became a funded plan.",
    href: "/what-we-do/ai-and-data/ai-and-data-strategy/",
    link: "Build the foundation for AI",
  },
  {
    index: "02",
    title: "Cyber-resilience",
    body: "Attackers now move at machine speed. Additive tooling and more headcount don't produce resilience; designed-in security, 24x7 coverage, and tested recovery do.",
    href: "/what-we-do/cybersecurity/",
    link: "Explore cybersecurity",
  },
  {
    index: "03",
    title: "IT modernization",
    body: "Legacy systems powering operations also hold them back. Inline Systems helps unwind technical debt at a pace the business can absorb — without starting over.",
    href: "/what-we-do/applications/application-modernization/",
    link: "Map a modernization path",
  },
];

export default function HomePage() {
  const featuredPosts = posts.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(20,86,79,0.09),transparent_66%)]"
        />
        <div className="container-page relative pb-14 pt-12 sm:pt-16 lg:pb-20 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow rise">Enterprise infrastructure · Since 2020</p>
              <h1 className="display rise mt-5 max-w-[46rem] text-ink" style={{ ["--rise-delay" as string]: "60ms" }}>
                Infrastructure that powers <em className="italic text-teal-800">what&apos;s next.</em>
              </h1>
              <p className="lead rise mt-6 max-w-xl" style={{ ["--rise-delay" as string]: "130ms" }}>
                Inline Systems designs, integrates and manages the infrastructure your business runs on — across cloud,
                data center, networking, cybersecurity and digital workplace.
              </p>
              <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ ["--rise-delay" as string]: "190ms" }}>
                <ButtonLink href="/contact/">Start a conversation</ButtonLink>
                <ButtonLink href="/what-we-do/" variant="secondary">
                  Explore what we do
                </ButtonLink>
              </div>

              <dl className="rise mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6" style={{ ["--rise-delay" as string]: "240ms" }}>
                {proofPoints.slice(0, 3).map((fact) => (
                  <div key={fact.label}>
                    <dt className="sr-only">{fact.label}</dt>
                    <dd className="font-heading text-[1.35rem] leading-none text-teal-900">{fact.value}</dd>
                    <dd className="mt-1.5 text-[0.7rem] leading-tight text-ink-mute">{fact.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rise lg:col-span-5" style={{ ["--rise-delay" as string]: "300ms" }}>
              <FoundationStack />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-sand/60">
        <div className="container-page grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
          {orgFacts.map((fact, index) => (
            <div key={fact.label} className={`px-1 py-6 sm:px-6 ${index > 1 ? "border-t border-line sm:border-t-0" : ""}`}>
              <p className="font-heading text-[1.55rem] leading-none text-teal-900">{fact.value}</p>
              <p className="mt-2 text-[0.75rem] leading-snug text-ink-soft">{fact.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">What makes the difference</p>
            <h2 className="h2 mt-4">Engineering depth. One accountable team.</h2>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
              We meet you where you are. We ask questions before we propose solutions. And we stay accountable long after
              the engagement ends.
            </p>
            <ArrowLink href="/about/" className="mt-6">
              About Inline Systems
            </ArrowLink>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {principles.map((principle, index) => (
                <div key={principle.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-7">
                  <span className="font-heading text-[0.8rem] tabular-nums text-teal-700">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="h3 text-ink">{principle.title}</h3>
                    <p className="mt-2.5 max-w-2xl text-[0.92rem] leading-relaxed text-ink-soft">{principle.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-alt border-y border-line">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we do"
            title="The building blocks of a stronger foundation."
            description="Six connected solution areas, delivered through one accountable partner — from the strategy that sequences the work to the team that operates it."
            action={<ButtonLink href="/what-we-do/" variant="secondary">Explore the portfolio</ButtonLink>}
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {capabilities.map((capability, index) => (
              <CapabilityCard
                key={capability.slug}
                index={index}
                title={capability.title}
                summary={capability.summary}
                href={`/what-we-do/${capability.slug}/`}
                icon={capability.icon}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="surface-ink relative overflow-hidden">
        <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-page relative section">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Strategic challenges</p>
              <h2 className="h2 mt-4 text-white">Turn pressure into progress.</h2>
              <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-white/62">
                Most engagements start with one of three pressures. Each one is solvable — but only if the foundation is
                addressed first.
              </p>
              <div className="mt-9 border-t border-white/15 pt-7">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-teal-200/80">
                  One delivery team
                </p>
                <p className="mt-3 max-w-sm text-[0.92rem] leading-relaxed text-white/62">
                  Six solution areas, 24 solutions, and 24x7 operations under one accountable team — so the design, the
                  deployment and the run state do not fragment across vendors.
                </p>
                <ArrowLink href="/how-we-do-it/" className="mt-5">
                  How we do it
                </ArrowLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              {challenges.map((challenge) => (
                <a
                  key={challenge.title}
                  href={challenge.href}
                  className="group block border-t border-white/15 py-7 transition-colors first:border-t-0 first:pt-0 last:pb-0"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <span className="font-heading text-[0.75rem] tabular-nums text-teal-200/70">{challenge.index}</span>
                      <h3 className="h3 mt-2 text-white">{challenge.title}</h3>
                      <p className="mt-3 max-w-lg text-[0.92rem] leading-relaxed text-white/60">{challenge.body}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-teal-200">
                        {challenge.link}
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 h-5 w-5 shrink-0 text-white/30 transition-all group-hover:text-white"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MethodSection />

      <section className="border-y border-line bg-sand/60">
        <div className="container-page section">
          <SectionHeading
            eyebrow="How we engage"
            title="Three ways to work with us."
            description="Start where the pressure is. Move to a broader model when it makes sense. Every engagement runs on the same method and the same accountability."
            action={<ButtonLink href="/how-we-do-it/" variant="secondary">Compare models</ButtonLink>}
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
            {engagementModels.map((model) => (
              <a key={model.slug} href={`/how-we-do-it/${model.slug}/`} className="card group flex flex-col p-6">
                <h3 className="h3 text-ink">{model.title}</h3>
                <p className="mt-2 text-[0.8rem] font-medium text-teal-800">{model.tagline}</p>
                <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-ink-soft">{model.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-teal-800">
                  Explore the model
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-2.5 border-t border-line pt-6">
            <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            <p className="max-w-3xl text-[0.85rem] leading-relaxed text-ink-soft">
              Consulting, managed services and procurement can stand alone or combine. Coverage is scoped by technology,
              site or time window, so you keep ownership of what matters most.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Industries"
            title="Built for the sectors where technology stakes are highest."
            description="Different industries carry different constraints. Our teams are organized around the ones that matter most to yours."
            action={<ButtonLink href="/industries/" variant="secondary">All industries</ButtonLink>}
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

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Insights"
            title="Straight talk from a trusted partner."
            description="Clear thinking on AI, security, cloud, infrastructure, and the decisions that determine whether technology delivers."
            action={<ButtonLink href="/insights/" variant="secondary">All articles</ButtonLink>}
          />
          <div className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-14">
            {featuredPosts.map((post) => (
              <PostCard
                key={post.slug}
                title={post.title}
                dek={post.dek}
                date={post.date}
                topic={post.topic}
                readTime={post.readTime}
                href={`/insights/${post.slug}/`}
                featured={post.slug === featuredPosts[0].slug}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page section-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Technology ecosystem</p>
              <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
                29 platform and infrastructure partners across seven categories — with multi-vendor certified engineering
                behind every recommendation.
              </p>
            </div>
            <ArrowLink href="/partners/">View our partners</ArrowLink>
          </div>
          <div className="mt-8 border-y border-line py-6">
            <PartnerMarquee />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
