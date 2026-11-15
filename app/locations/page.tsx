import type { Metadata } from "next";
import { Globe, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { offices, site } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Locations",
  description:
    "Inline Systems is headquartered in Bengaluru, Karnataka, with 24x7 NOC and remote operations covering client environments.",
  path: "/locations/",
});

const deliveryModel = [
  {
    title: "Bengaluru head office",
    body: "Solution consulting, engineering, procurement and service delivery are coordinated from the head office in Bengaluru.",
  },
  {
    title: "24x7 NOC and remote operations",
    body: "Monitoring, response and remote infrastructure management run around the clock, with documented escalation paths.",
  },
  {
    title: "Onsite where it matters",
    body: "Engineers deploy to client sites for staging, installation, migration and incident work when remote handling is not enough.",
  },
];

export default function LocationsPage() {
  const hq = offices[0];

  return (
    <>
      <PageHero
        eyebrow="Locations"
        title={
          <>
            One head office. <em className="italic text-teal-800">One delivery team.</em>
          </>
        }
        description="Inline Systems is headquartered in Bengaluru, Karnataka. Delivery is coordinated from there, with remote operations covering client environments wherever they run."
        breadcrumbs={[{ label: "Locations" }]}
        actions={
          <>
            <ButtonLink href="/contact/">Contact us</ButtonLink>
            <ButtonLink href="/about/" variant="secondary">
              About Inline Systems
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                Head office
              </span>
              <MapPin aria-hidden="true" className="h-4 w-4 text-teal-700" />
            </div>
            <div className="p-5">
              <p className="font-heading text-[1.3rem] text-ink">Bengaluru, Karnataka</p>
              <p className="mt-1 text-[0.8rem] text-ink-mute">India</p>
              <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-soft">{hq.address}</p>
            </div>
            <div className="border-t border-line bg-sand/50 px-5 py-3">
              <p className="text-[0.72rem] leading-snug text-ink-mute">
                {site.foundedLabel} · 6 solution areas · 24x7 operations coverage
              </p>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Office"
            title="Where we are."
            description="A single head office coordinates engineering, procurement and service delivery."
          />

          <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
            {offices.map((office) => (
              <div key={office.city} className="card p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-teal-700">
                      {office.role}
                    </p>
                    <h3 className="h3 mt-2 text-ink">{office.city}</h3>
                  </div>
                  <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-ink-mute" />
                </div>
                <p className="mt-1 text-[0.78rem] text-ink-mute">{office.country}</p>
                <p className="mt-4 border-t border-line pt-3 text-[0.82rem] leading-relaxed text-ink-soft">
                  {office.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading
            eyebrow="Delivery model"
            title="How the work reaches your environment."
            description="Head office, remote operations and onsite engineering operate as one team with shared documentation and escalation paths."
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
            {deliveryModel.map((item) => (
              <div key={item.title} className="bg-paper p-6">
                <Globe aria-hidden="true" className="h-4 w-4 text-teal-700" strokeWidth={1.6} />
                <h3 className="h3 mt-3 text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Service coverage</p>
            <h2 className="h2 mt-4">Coverage that does not depend on business hours.</h2>
          </div>
          <div className="lg:col-span-7">
            <div className="prose-editorial max-w-2xl">
              <p className="text-[1.02rem]">
                The NOC and remote operations team monitors and manages client environments around the clock. The same
                delivery leads, runbooks, and escalation paths apply regardless of when the work is performed.
              </p>
              <p className="text-[1.02rem]">
                Coverage is scoped by technology, site or time window — backstop coverage, co-management or full
                management. Ownership, documentation and accountability stay in one place.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ButtonLink href="/how-we-do-it/managed-services/" variant="secondary">
                Managed services
              </ButtonLink>
              <ButtonLink href="/careers/" variant="ghost">
                Careers
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a team behind your environment?"
        body="Tell us where you operate and what the environment requires. We will connect you with the right delivery team."
        secondary={{ label: "About Inline Systems", href: "/about/" }}
      />
    </>
  );
}
