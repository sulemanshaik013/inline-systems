"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { insightTopics, posts } from "@/data/insights";

const isTopic = (value: string): value is (typeof insightTopics)[number] =>
  insightTopics.includes(value as (typeof insightTopics)[number]);

export function InsightsExplorer() {
  const [topic, setTopic] = useState<string>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("topic");
    if (fromUrl && fromUrl !== "All" && isTopic(fromUrl)) setTopic(fromUrl);
  }, []);

  useEffect(() => {
    const next = topic === "All" ? "/insights/" : `/insights/?topic=${encodeURIComponent(topic)}`;
    window.history.replaceState(null, "", next);
  }, [topic]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return posts.filter((post) => {
      const inTopic = topic === "All" || post.topic === topic;
      if (!inTopic) return false;
      if (!term) return true;
      return [post.title, post.dek, post.summary, post.topic, post.author]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [topic, query]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          {insightTopics.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                aria-pressed={active}
                className={`rounded-full border px-3 py-1.5 text-[0.76rem] font-medium transition-colors ${
                  active
                    ? "border-teal-800 bg-teal-800 text-white"
                    : "border-line-strong bg-paper text-ink-soft hover:border-teal-700 hover:text-teal-800"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="insight-search" className="sr-only">
            Search articles
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute"
          />
          <input
            id="insight-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles"
            className="field pl-9 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-ink-mute transition-colors hover:bg-sand hover:text-ink"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <p aria-live="polite" className="mt-4 text-[0.78rem] text-ink-mute">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        {topic !== "All" ? ` in ${topic}` : ""}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 border-t border-line">
          {filtered.map((post) => (
            <article key={post.slug} className="border-b border-line">
              <Link href={`/insights/${post.slug}/`} className="group grid gap-3 py-6 transition-colors sm:grid-cols-12 sm:gap-6">
                <div className="sm:col-span-3 lg:col-span-2">
                  <span className="tag tag-teal">{post.topic}</span>
                  <time dateTime={post.dateISO} className="mt-2 block text-[0.72rem] text-ink-mute">
                    {post.date}
                  </time>
                  <span className="mt-0.5 block text-[0.72rem] text-ink-mute">{post.readTime}</span>
                </div>
                <div className="sm:col-span-8 lg:col-span-9">
                  <h3 className="font-heading text-[1.3rem] leading-snug text-ink transition-colors group-hover:text-teal-800 sm:text-[1.5rem]">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 max-w-3xl text-[0.9rem] leading-relaxed text-ink-soft">{post.dek}</p>
                  <p className="mt-2 text-[0.74rem] text-ink-mute">{post.author}</p>
                </div>
                <div className="hidden justify-end sm:col-span-1 sm:flex">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 text-ink-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700"
                  />
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-4 border-t border-line py-14 text-center">
          <p className="font-heading text-[1.35rem] text-ink">No articles match that search.</p>
          <p className="mx-auto mt-2 max-w-md text-[0.9rem] text-ink-soft">
            Try a broader term, or clear the filters to see the full library.
          </p>
          <button
            type="button"
            onClick={() => {
              setTopic("All");
              setQuery("");
            }}
            className="btn btn-secondary mt-5"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
