import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CircleCheck, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/sections/CtaBand";
import { PostCard } from "@/components/cards/Cards";
import { getPost, posts } from "@/data/insights";
import { site } from "@/data/company";
import { articleMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return articleMetadata({
    title: post.title,
    description: post.dek,
    path: `/insights/${post.slug}/`,
    date: post.dateISO,
  });
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((item) => item.slug !== post.slug && item.topic === post.topic).slice(0, 3);
  const fallbackRelated = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const suggestions = related.length > 0 ? related : fallbackRelated;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.dek,
    datePublished: post.dateISO,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/insights/${post.slug}/`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        <header className="relative overflow-hidden border-b border-line">
          <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
          <div className="container-narrow relative pb-12 pt-10 lg:pb-16 lg:pt-14">
            <Breadcrumbs items={[{ label: "Insights", href: "/insights/" }, { label: post.topic }]} />
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.72rem] uppercase tracking-[0.1em] text-ink-mute">
              <span className="text-teal-800">{post.topic}</span>
              <span aria-hidden="true" className="h-2.5 w-px bg-line-strong" />
              <time dateTime={post.dateISO}>{post.date}</time>
              <span aria-hidden="true" className="h-2.5 w-px bg-line-strong" />
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="h-3 w-3" />
                {post.readTime}
              </span>
            </div>
            <h1 className="display mt-4 text-[2.6rem] leading-[1.04] text-ink sm:text-[3.4rem] lg:text-[4rem]">
              {post.title}
            </h1>
            <p className="lead mt-5 max-w-2xl">{post.dek}</p>
            <p className="mt-6 text-[0.82rem] text-ink-mute">{post.author}</p>
          </div>
        </header>

        <div className="container-narrow py-12 lg:py-16">
          <aside className="rounded-lg border border-teal-100 bg-teal-50/60 p-5 sm:p-6" aria-label="Key takeaways">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-teal-800">
              Key takeaways
            </p>
            <ul className="mt-4 space-y-2.5">
              {post.takeaways.map((takeaway) => (
                <li key={takeaway} className="flex items-start gap-2.5">
                  <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" strokeWidth={1.8} />
                  <span className="text-[0.9rem] leading-relaxed text-ink-soft">{takeaway}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="prose-editorial mt-10 max-w-none">
            {post.sections ? (
              post.sections.map((section) => (
                <section key={section.heading} className="mt-10 first:mt-0">
                  <h2 className="h2 text-[1.7rem] sm:text-[2rem]">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-[1rem] leading-[1.8] text-ink-soft">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-4 space-y-2">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-[0.95rem] text-ink-soft">
                          <CircleCheck aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-teal-600/80" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))
            ) : (
              <>
                <p className="text-[1.02rem] leading-[1.8] text-ink-soft">{post.summary}</p>
                <p className="mt-4 text-[1.02rem] leading-[1.8] text-ink-soft">
                  For detail specific to your environment, the team is available to discuss the practical implications
                  and the options that fit.
                </p>
              </>
            )}
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-lg border border-line bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
                Published by
              </p>
              <p className="mt-1 text-[0.85rem] text-ink-soft">{site.name}</p>
            </div>
            <ButtonLink href="/contact/" variant="secondary">
              Ask about this topic
            </ButtonLink>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <Link href="/insights/" className="link-arrow text-[0.85rem]">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All insights
            </Link>
            <p className="text-[0.8rem] text-ink-mute">
              Written by <span className="text-ink-soft">{post.author}</span>
            </p>
          </div>
        </div>
      </article>

      <section className="surface-alt border-y border-line">
        <div className="container-page section">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Keep reading</p>
              <h2 className="h2 mt-4 text-[1.8rem]">Related insights.</h2>
            </div>
            <ButtonLink href="/insights/" variant="secondary">
              All articles
            </ButtonLink>
          </div>
          <div className={`mt-10 grid gap-8 ${suggestions.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {suggestions.map((item, index) => (
              <PostCard
                key={item.slug}
                title={item.title}
                dek={item.dek}
                date={item.date}
                topic={item.topic}
                readTime={item.readTime}
                href={`/insights/${item.slug}/`}
                featured={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="From reading to doing"
        title="Bring the question to the team."
        body="If an article raised something specific to your environment, ask us about it directly."
        secondary={{ label: "Explore what we do", href: "/what-we-do/" }}
      />
    </>
  );
}
