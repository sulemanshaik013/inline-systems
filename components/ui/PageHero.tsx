import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  index?: string;
  tone?: "default" | "paper";
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  aside,
  footer,
  index,
  tone = "default",
}: PageHeroProps) {
  return (
    <section className={`relative overflow-hidden border-b border-line ${tone === "paper" ? "bg-paper" : ""}`}>
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(20,86,79,0.10),transparent_68%)]"
      />
      <div className="container-page relative pb-14 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
        {breadcrumbs && (
          <div className="rise mb-7">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
            <p className="eyebrow rise">{eyebrow}</p>
            <h1 className="display rise mt-5 text-ink" style={{ ["--rise-delay" as string]: "60ms" }}>
              {title}
            </h1>
            <div
              className="lead rise mt-6 max-w-2xl"
              style={{ ["--rise-delay" as string]: "120ms" }}
            >
              {description}
            </div>
            {actions && (
              <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ ["--rise-delay" as string]: "180ms" }}>
                {actions}
              </div>
            )}
          </div>
          {aside && (
            <div className="rise lg:col-span-5" style={{ ["--rise-delay" as string]: "220ms" }}>
              {aside}
            </div>
          )}
        </div>
        {index && (
          <p aria-hidden="true" className="pointer-events-none absolute right-6 top-6 hidden font-heading text-[7rem] leading-none text-ink/[0.045] lg:block">
            {index}
          </p>
        )}
        {footer && <div className="mt-12 border-t border-line pt-8 lg:mt-16">{footer}</div>}
      </div>
    </section>
  );
}
