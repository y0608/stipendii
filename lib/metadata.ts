import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

export function createMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  absoluteTitle = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  /** Use `title` as is, without " | Стипендии". */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = !title
    ? `${SITE_NAME} за ученици и студенти: всички на едно място`
    : absoluteTitle
      ? title
      : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "bg_BG",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    alternates: {
      canonical: url,
      types: { "application/rss+xml": `${SITE_URL}/rss.xml` },
    },
  };
}
