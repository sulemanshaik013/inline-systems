import type { Metadata } from "next";
import { site } from "@/data/company";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, absoluteTitle = false }: PageMetaInput): Metadata {
  const url = `${site.url}${path}`;
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}

export function articleMetadata({ title, description, path, date }: PageMetaInput & { date: string }): Metadata {
  return {
    ...pageMetadata({ title, description, path }),
    openGraph: {
      title,
      description,
      url: `${site.url}${path}`,
      siteName: site.name,
      type: "article",
      publishedTime: date,
      locale: "en_IN",
    },
  };
}
