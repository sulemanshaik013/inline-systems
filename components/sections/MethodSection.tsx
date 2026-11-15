import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowLink } from "@/components/ui/ArrowLink";

const steps = [
  { title: "Assess", body: "A thorough review of the current state, mapped to desired outcomes and future strategy." },
  { title: "Design", body: "Expert design focused on the resilience and security of architecture and processes." },
  { title: "Deploy", body: "Built, tested, and deployed by certified experts working alongside your IT team." },
  { title: "Operate", body: "Transition to managed services for ongoing 24x7x365 operational support." },
];

export function MethodSection({ showAction = true }: { showAction?: boolean }) {
  return (
    <section className="section" id="methodology">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our methodology"
          title="One method. Every engagement."
          description="No matter the solution or how we work together, every engagement starts with your needs — and ends with someone accountable for the outcome."
          action={showAction ? <ButtonLink href="/how-we-do-it/" variant="secondary">How we work</ButtonLink> : undefined}
        />

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="relative border-t border-line-strong pt-6">
              <span aria-hidden="true" className="absolute -top-[3px] left-0 h-1.5 w-1.5 rounded-full bg-teal-700" />
              <span className="font-heading text-[0.8rem] tabular-nums text-teal-700">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="h3 mt-2 text-ink">{step.title}</h3>
              <p className="mt-2 max-w-[16rem] text-[0.88rem] leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-[0.88rem] text-ink-soft">
          <span className="font-medium text-ink">Three ways to engage:</span>
          <ArrowLink href="/how-we-do-it/consulting-professional-services/">Consulting &amp; Professional Services</ArrowLink>
          <ArrowLink href="/how-we-do-it/managed-services/">Managed Services</ArrowLink>
          <ArrowLink href="/how-we-do-it/technology-procurement/">Technology Procurement</ArrowLink>
        </div>
      </div>
    </section>
  );
}
