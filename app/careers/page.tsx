import type { Metadata } from "next";
import { Compass, GraduationCap, HeartHandshake, Users } from "lucide-react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { careersStats, careerFamilies, site, values } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description:
    "Work on the enterprise infrastructure organizations depend on, with senior peers, real ownership, and room to grow.",
  path: "/careers/",
});

const pillars = [
  {
    icon: Compass,
    title: "Work that matters",
    body: "The environments Inline Systems supports keep hospitals running, payments moving, campuses connected, and public services available. The work has consequences.",
  },
  {
    icon: Users,
    title: "Senior peers",
    body: "Engineers work alongside architects and specialists with deep experience across data center, cloud, security, networking, and digital workplace.",
  },
  {
    icon: GraduationCap,
    title: "Room to grow",
    body: "Certification is part of the job. The business expects people to keep learning across the platforms clients actually run.",
  },
  {
    icon: HeartHandshake,
    title: "Ownership that is real",
    body: "Engineers stay close to the environments they support, from design through deployment and operations.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Do <em className="italic text-teal-800">consequential</em> work.
          </>
        }
        description="Inline Systems builds and operates the infrastructure organizations depend on. That takes people who want the problem to be real, the stakes to matter, and the work to hold up in production."
        breadcrumbs={[{ label: "Careers" }]}
        actions={
          <>
            <ButtonLink href={`mailto:${site.contact.email}?subject=Careers%20at%20Inline%20Systems`}>
              Send your CV
            </ButtonLink>
            <ButtonLink href="/about/" variant="secondary">
              About Inline Systems
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                Working here
              </span>
            </div>
            <dl className="divide-y divide-line">
              {careersStats.map((stat) => (
                <div key={stat.label} className="flex items-baseline justify-between gap-5 px-5 py-4">
                  <dt className="text-[0.8rem] text-ink-soft">{stat.label}</dt>
                  <dd className="font-heading text-[1.3rem] leading-none text-teal-900">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-line bg-sand/50 px-5 py-4">
              <p className="text-[0.72rem] leading-snug text-ink-mute">
                Head office in Bengaluru, with delivery teams working across client environments.
              </p>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Why Inline Systems</p>
            <h2 className="h2 mt-4">The work is the point.</h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
              This is not a place to watch technology from a distance. Engineers, architects, and consultants are close
              to the environments they support, with the ownership that comes with it.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="bg-paper p-6">
                    <Icon aria-hidden="true" className="h-5 w-5 text-teal-700" strokeWidth={1.5} />
                    <h3 className="h3 mt-4 text-ink">{pillar.title}</h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">{pillar.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <SectionHeading
            eyebrow="Career families"
            title="Where people work."
            description="Roles span engineering and delivery, managed services and the NOC, and the corporate functions that connect client requirements to delivery."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {careerFamilies.map((family, index) => (
              <div key={family.title} className="card p-6">
                <span className="font-heading text-[0.8rem] tabular-nums text-teal-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="h3 mt-3 text-ink">{family.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{family.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow">How we work</p>
            <h2 className="h2 mt-4">Values that show up in the job.</h2>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
              The company values are not framed as perks. They describe the behavior expected when a client environment
              is under pressure.
            </p>
            <div className="mt-7 border-t border-line">
              {values.slice(0, 4).map((value) => (
                <div key={value.title} className="border-b border-line py-4">
                  <h3 className="h4 text-ink">{value.title}</h3>
                  <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink-soft">{value.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-line bg-teal-50/60 p-6">
              <p className="font-heading text-[1.2rem] text-ink">Ready to introduce yourself?</p>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-soft">
                Send your CV and a short note about the kind of engineering you want to do. If nothing fits today, we
                will keep your details for when it does.
              </p>
              <ButtonLink
                href={`mailto:${site.contact.email}?subject=Careers%20at%20Inline%20Systems`}
                className="mt-4"
                variant="secondary"
                arrow={false}
              >
                {site.contact.email}
              </ButtonLink>
            </div>

            <div className="mt-6 rounded-lg border border-line bg-paper p-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                Not looking for a job?
              </p>
              <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-soft">
                If you are evaluating a technology partner rather than a career, start with the work and the engagement
                models.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <ArrowLink href="/what-we-do/" className="text-[0.82rem]">
                  What we do
                </ArrowLink>
                <ArrowLink href="/how-we-do-it/" className="text-[0.82rem]">
                  How we do it
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Start a conversation"
        title="Tell us where you are."
        body="Whether you are exploring a role or a partner, the next step is the same."
        primary={{ label: "Contact us", href: "/contact/" }}
        secondary={{ label: "About Inline Systems", href: "/about/" }}
      />
    </>
  );
}
