import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { offices, site } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a conversation with Inline Systems about cloud, data center, networking, cybersecurity, digital workplace, managed services, or procurement.",
  path: "/contact/",
});

const nextSteps = [
  {
    title: "We read the note",
    body: "A solution consultant reviews what you shared and identifies the right practice to bring into the conversation.",
  },
  {
    title: "We reply directly",
    body: "You hear back from a person with context on the problem — not an automated sequence or a generic brochure.",
  },
  {
    title: "We start with the constraint",
    body: "The first conversation is about what has to change, what has to keep running, and what the outcome needs to be.",
  },
];

export default function ContactPage() {
  const hq = offices[0];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Start a <em className="italic text-teal-800">conversation.</em>
          </>
        }
        description="Tell us what is under pressure — a stalled initiative, a security concern, a platform decision, or a foundation that no longer keeps up. We will help you frame the first move."
        breadcrumbs={[{ label: "Contact" }]}
        actions={
          <>
            <ButtonLink href="#contact-form">Send an inquiry</ButtonLink>
            <ButtonLink href="/locations/" variant="secondary">
              Locations
            </ButtonLink>
          </>
        }
        aside={
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-3">
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                {site.name}
              </span>
              <span className="tag tag-teal">{site.foundedLabel}</span>
            </div>
            <div className="p-5">
              <div className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <div>
                  <p className="text-[0.8rem] font-medium text-ink">{hq.role}</p>
                  <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-soft">{hq.address}</p>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-2.5 border-t border-line pt-4">
                <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <div>
                  <p className="text-[0.8rem] font-medium text-ink">Email</p>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="mt-1 inline-flex items-center gap-1 text-[0.82rem] text-teal-800 hover:text-teal-950"
                  >
                    {site.contact.email}
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-2.5 border-t border-line pt-4">
                <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <div>
                  <p className="text-[0.8rem] font-medium text-ink">Phone</p>
                  <a
                    href={site.contact.phoneHref}
                    className="mt-1 inline-flex items-center gap-1 text-[0.82rem] text-teal-800 hover:text-teal-950"
                  >
                    {site.contact.phone}
                  </a>
                </div>
              </div>
            </div>
            <div className="border-t border-line bg-sand/50 px-5 py-3">
              <p className="text-[0.72rem] leading-snug text-ink-mute">
                Head office in Bengaluru, with 24x7 NOC and remote operations covering client environments.
              </p>
            </div>
          </div>
        }
      />

      <section className="section" id="contact-form">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow">Send an inquiry</p>
            <h2 className="h2 mt-4">Tell us what you are working on.</h2>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
              The more specific the context, the more useful the first conversation will be. Nothing here is required
              beyond your contact details and a short description.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-lg border border-line bg-sand/50 p-6">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                What happens next
              </p>
              <ol className="mt-4 space-y-5">
                {nextSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="font-heading text-[0.75rem] tabular-nums text-teal-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-medium text-ink">{step.title}</p>
                      <p className="mt-1 text-[0.84rem] leading-relaxed text-ink-soft">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-4 rounded-lg border border-line bg-paper p-6">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                Looking for something specific?
              </p>
              <ul className="mt-3 space-y-2">
                {[
                  { label: "Explore the solution portfolio", href: "/what-we-do/" },
                  { label: "See how engagements work", href: "/how-we-do-it/" },
                  { label: "Read insights", href: "/insights/" },
                  { label: "Technology partners", href: "/partners/" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between gap-3 border-b border-line py-2.5 text-[0.86rem] text-ink-soft transition-colors hover:text-teal-800"
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-ink-mute transition-colors group-hover:text-teal-700" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page section-sm">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Head office</p>
              <h2 className="h2 mt-4 text-[1.8rem]">Bengaluru, Karnataka.</h2>
            </div>
            <ButtonLink href="/locations/" variant="secondary">
              Locations and delivery
            </ButtonLink>
          </div>
          <div className="mt-7 rounded-lg border border-line bg-paper p-5">
            <p className="text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-teal-700">{hq.role}</p>
            <p className="mt-2 font-heading text-[1.1rem] text-ink">{hq.city}</p>
            <p className="mt-1 max-w-xl text-[0.82rem] leading-relaxed text-ink-soft">{hq.address}</p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Prefer to explore first?"
        title="The portfolio is a good place to start."
        body="See the six disciplines, the solutions inside them, and the outcomes each is built to produce."
        primary={{ label: "Explore what we do", href: "/what-we-do/" }}
        secondary={{ label: "How we work", href: "/how-we-do-it/" }}
      />
    </>
  );
}
