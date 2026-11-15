import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/data/company";

type CtaBandProps = {
  eyebrow?: string;
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function CtaBand({
  eyebrow = "Start a conversation",
  title = "Let's build together.",
  body = "Every strong foundation starts with a conversation. Tell us where you are, and we'll help you figure out what to build next.",
  primary = { label: "Talk to an expert", href: "/contact/" },
  secondary = { label: "Explore what we do", href: "/what-we-do/" },
}: CtaBandProps) {
  return (
    <section className="surface-ink relative overflow-hidden">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(194,161,101,0.16),transparent_65%)]"
      />
      <div className="container-page relative py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="display-sm mt-5 max-w-2xl text-white">{title}</h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-white/65">{body}</p>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink href={primary.href} variant="primary">
                {primary.label}
              </ButtonLink>
              <ButtonLink href={secondary.href} variant="secondary">
                {secondary.label}
              </ButtonLink>
            </div>
            <p className="mt-6 text-[0.78rem] leading-relaxed text-white/45 lg:text-right">
              Prefer email?{" "}
              <Link
                href={`mailto:${site.contact.email}`}
                className="text-white/70 underline decoration-white/25 underline-offset-4 hover:text-white"
              >
                {site.contact.email}
              </Link>
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[0.78rem] text-white/45 lg:justify-end">
              <ArrowRight aria-hidden="true" className="h-3 w-3" />
              Response from a solution consultant, not a sales sequence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
