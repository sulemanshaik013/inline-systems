import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { PartnerMarquee } from "@/components/sections/PartnerMarquee";
import { partnerCategories, partnerStats } from "@/data/partners";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Partners",
  description:
    "29 platform and infrastructure partners across seven categories — with multi-vendor certified engineering behind every recommendation.",
  path: "/partners/",
});

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title={
          <>
            The ecosystem, with <em className="italic text-teal-800">someone in your corner.</em>
          </>
        }
        description="Twenty-nine platform and infrastructure partners across seven categories. The point is not the size of the list. It is the judgment applied to it."
        breadcrumbs={[{ label: "Partners" }]}
        actions={
          <>
            <ButtonLink href="/contact/">Talk to an expert</ButtonLink>
            <ButtonLink href="/partners/channel-partners/" variant="secondary">
              Channel partners
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                By the numbers
              </span>
            </div>
            <dl className="divide-y divide-line">
              {partnerStats.map((stat) => (
                <div key={stat.label} className="flex items-baseline justify-between gap-5 px-5 py-4">
                  <dt className="max-w-[13rem] text-[0.8rem] leading-snug text-ink-soft">{stat.label}</dt>
                  <dd className="shrink-0 font-heading text-[1.25rem] leading-none text-teal-900">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <section className="border-b border-line">
        <div className="container-page py-8">
          <PartnerMarquee />
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Why the ecosystem matters</p>
            <h2 className="h2 mt-4">Vendor-agnostic is a practice, not a slogan.</h2>
          </div>
          <div className="lg:col-span-7">
            <div className="prose-editorial max-w-2xl">
              <p className="text-[1.05rem]">
                The right platform depends on the workload, the existing estate, the regulatory constraints, and the
                skills the team can sustain. A partner list only helps if it is used to find that answer rather than to
                narrow it in advance.
              </p>
              <p className="text-[1.05rem]">
                Inline Systems maintains engineering relationships across compute, storage, virtualization, cloud,
                networking, security, data protection, and data center facilities. Those relationships are how we
                validate that a recommendation can actually be deployed, supported, and escalated — not a reason to
                recommend one vendor over another.
              </p>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                "Platform decisions follow requirements",
                "Certified engineers, not just reseller status",
                "One accountable team across the stack",
              ].map((item) => (
                <p key={item} className="flex items-start gap-2 text-[0.82rem] leading-snug text-ink-soft">
                  <CircleCheck aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading
            eyebrow="Technology partners"
            title="The platforms we build on."
            description="Relationships across compute, storage, virtualization, cloud, networking, security, data protection, and data center facilities."
          />

          <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2">
            {partnerCategories.map((category) => (
              <div key={category.name} className="card p-6">
                <div className="flex items-center justify-between gap-3 border-b border-line-strong pb-3">
                  <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-teal-800">
                    {category.name}
                  </h3>
                  <span className="text-[0.7rem] text-ink-mute">{category.partners.length}</span>
                </div>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-ink-soft">{category.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.partners.map((partner) => (
                    <li
                      key={partner.name}
                      className="rounded border border-line bg-paper px-2.5 py-1 text-[0.78rem] text-ink-soft"
                    >
                      {partner.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-ink">
        <div className="container-page section">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-8">
              <p className="eyebrow">Channel partners</p>
              <h2 className="h2 mt-4 text-white">Extend what you can deliver.</h2>
              <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-white/62">
                If you advise or serve clients and need deeper engineering capacity behind an opportunity, the Inline
                Systems channel program gives you access to the solution set and delivery team without building all of
                it yourself.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/partners/channel-partners/"
                className="inline-flex items-center gap-2 rounded border border-white/25 px-5 py-3 text-[0.88rem] font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
              >
                Explore the program
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2 className="h2 mt-4 text-[1.8rem]">Where the ecosystem shows up.</h2>
            </div>
            <ArrowLink href="/what-we-do/">The portfolio</ArrowLink>
          </div>
          <div className="mt-7 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            <Link href="/what-we-do/cloud/" className="group bg-paper p-6 transition-colors hover:bg-teal-50">
              <span className="flex items-center justify-between gap-3 text-[1.05rem] font-medium text-ink group-hover:text-teal-800">
                Cloud, built on AWS, Microsoft Azure, Google Cloud, and IBM Cloud
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-ink-mute" />
              </span>
            </Link>
            <Link href="/what-we-do/cybersecurity/" className="group bg-paper p-6 transition-colors hover:bg-teal-50">
              <span className="flex items-center justify-between gap-3 text-[1.05rem] font-medium text-ink group-hover:text-teal-800">
                Security, built on Fortinet, Palo Alto Networks, Check Point, and Zscaler
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-ink-mute" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a second opinion on a platform decision?"
        body="Bring the requirement and the shortlist. We will tell you what fits, what does not, and what the deployment will actually take."
        secondary={{ label: "Channel partners", href: "/partners/channel-partners/" }}
      />
    </>
  );
}
