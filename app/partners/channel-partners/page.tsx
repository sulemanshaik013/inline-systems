import type { Metadata } from "next";
import { ArrowRight, CircleCheck, Handshake, Layers, Settings2, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { channelBenefits, partnerCta } from "@/data/partners";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Channel partners",
  description:
    "Extend your solution set with Inline Systems engineering and delivery capacity behind your client relationships.",
  path: "/partners/channel-partners/",
});

const audiences = [
  {
    icon: Users,
    title: "Managed service providers",
    body: "Add depth in cloud, security, networking, or AI without building every practice yourself.",
  },
  {
    icon: Layers,
    title: "Solution providers and VARs",
    body: "Pair procurement and licensing with certified implementation and post-sale support.",
  },
  {
    icon: Handshake,
    title: "Advisors and consultants",
    body: "Bring an accountable delivery team behind the recommendation, from assessment through operations.",
  },
];

const steps = [
  {
    title: "A conversation about the opportunity",
    body: "We start with the client requirement, the commercial shape, and where the delivery risk sits.",
  },
  {
    title: "Align on the model",
    body: "Referral, subcontract, or joint delivery — structured so the client relationship stays clear and the accountability is explicit.",
  },
  {
    title: "Enable the team",
    body: "Access to solution architects, certification depth, and the engineering bench behind the work.",
  },
  {
    title: "Deliver together",
    body: "One delivery lead, shared milestones, and a clean handoff or ongoing managed service at the end.",
  },
];

export default function ChannelPartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners / Channel"
        title={
          <>
            Extend what you can <em className="italic text-teal-800">deliver.</em>
          </>
        }
        description="Your client relationship, backed by a broader solution set, certified engineering, and a delivery team that stays accountable through implementation and operations."
        breadcrumbs={[{ label: "Partners", href: "/partners/" }, { label: "Channel partners" }]}
        actions={
          <>
            <ButtonLink href="/contact/">Start a conversation</ButtonLink>
            <ButtonLink href="/partners/" variant="secondary">
              Technology partners
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                What you gain
              </span>
            </div>
            <ul className="divide-y divide-line">
              {channelBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 px-5 py-4">
                  <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" strokeWidth={1.8} />
                  <span className="text-[0.86rem] leading-snug text-ink-soft">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">The idea</p>
            <h2 className="h2 mt-4">More capability, without more headcount.</h2>
          </div>
          <div className="lg:col-span-7">
            <div className="prose-editorial max-w-2xl">
              <p className="text-[1.05rem]">
                Most channel relationships are transactional: a deal is registered, a quote is issued, and the
                relationship resets at the next opportunity. That works until the client needs something the product
                cannot do on its own.
              </p>
              <p className="text-[1.05rem]">
                Inline Systems brings the engineering bench and the managed service capacity behind the relationship.
                You keep the client. We make sure the delivery holds up — and that someone is accountable when it does
                not.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading eyebrow="Who we work with" title="Built for the people clients already trust." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {audiences.map((audience) => {
              const Icon = audience.icon;
              return (
                <div key={audience.title} className="card p-6">
                  <span className="grid h-10 w-10 place-items-center rounded border border-teal-100 bg-teal-50 text-teal-700">
                    <Icon aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} />
                  </span>
                  <h3 className="h3 mt-5 text-ink">{audience.title}</h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">{audience.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="A clean model, from first conversation to delivery."
            description="The commercial structure is agreed before the work starts, so the client sees one accountable team rather than a subcontracting chain."
          />
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-line-strong pt-6">
                <span className="font-heading text-[0.8rem] tabular-nums text-teal-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="h3 mt-2 text-ink">{step.title}</h3>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="surface-ink">
        <div className="container-page section">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow">The short version</p>
              <h2 className="h2 mt-4 text-white">{partnerCta.title}</h2>
              <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-white/62">{partnerCta.body}</p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <ButtonLink href={partnerCta.href}>{partnerCta.label}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2 className="h2 mt-4 text-[1.8rem]">The partner ecosystem.</h2>
            </div>
            <ButtonLink href="/partners/" variant="secondary" arrow={false}>
              All partners
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="mt-7 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            <div className="bg-paper p-6">
              <Settings2 aria-hidden="true" className="h-5 w-5 text-teal-700" strokeWidth={1.5} />
              <h3 className="h3 mt-3 text-ink">Technology procurement</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                Sourcing, licensing, and delivery backed by 29 platform and infrastructure partners.
              </p>
              <ButtonLink href="/how-we-do-it/technology-procurement/" variant="ghost" className="mt-3">
                Procurement model
              </ButtonLink>
            </div>
            <div className="bg-paper p-6">
              <CircleCheck aria-hidden="true" className="h-5 w-5 text-teal-700" strokeWidth={1.5} />
              <h3 className="h3 mt-3 text-ink">Managed services</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                24x7 operations behind the environments you sell, implement, or advise on.
              </p>
              <ButtonLink href="/how-we-do-it/managed-services/" variant="ghost" className="mt-3">
                Managed services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Channel partnerships"
        title="Let's talk about the opportunity."
        body="Tell us the client requirement and the shape of the deal. We will tell you quickly whether we can help and how the model would work."
        primary={{ label: partnerCta.label, href: partnerCta.href }}
        secondary={{ label: "All partners", href: "/partners/" }}
      />
    </>
  );
}
